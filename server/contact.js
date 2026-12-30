// Checks a contact form request and passes it on, by default as an email sent with Nodemailer.
// Used by netlify/functions/contact.mjs on the live site, by vite.config.js while
// developing, and by server.js on hosting that runs Node.
import nodemailer from 'nodemailer'
import { company } from '../src/data/site.js'
import { serviceBySlug } from '../src/data/services.js'

const MAX_BODY = 20_000
const WINDOW = 60 * 60 * 1000
const MAX_PER_VISITOR = 5
const MAX_TOTAL = 60
const limits = { name: 100, email: 200, phone: 40, zip: 10, service: 100, property: 20, message: 5000 }

export function validate(body) {
  const data = {}
  for (const [key, max] of Object.entries(limits)) {
    const value = typeof body?.[key] === 'string' ? body[key].trim() : ''
    if (value.length > max) return { error: 'One of the fields is too long.' }
    // Only the message may span several lines.
    data[key] = key === 'message' ? value : value.replace(/[\r\n]+/g, ' ')
  }
  if (!data.name || !data.phone || !data.message) return { error: 'Please fill in your name, phone number, and message.' }
  if (!/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(data.email)) return { error: 'Please enter a valid email address.' }
  if (!/^\d{5}(-\d{4})?$/.test(data.zip)) return { error: 'Please enter a valid US ZIP code.' }
  return { data }
}

export function buildMail(data, env) {
  return {
    from: { name: company.name + ' website', address: env.SMTP_USER },
    to: env.CONTACT_TO || company.email,
    // Pressing Reply in the inbox answers the customer.
    replyTo: { name: data.name, address: data.email },
    subject: 'Service request from ' + data.name,
    text: [
      'New service request from the website',
      '',
      'Name: ' + data.name,
      'Phone: ' + data.phone,
      'Email: ' + data.email,
      'ZIP code: ' + data.zip,
      'Property: ' + (data.property || 'Not given'),
      'Service: ' + (serviceBySlug(data.service)?.title || 'Help choosing a service'),
      '',
      data.message,
    ].join('\n'),
  }
}

function createTransport(env) {
  const port = Number(env.SMTP_PORT || 465)
  return nodemailer.createTransport({
    host: env.SMTP_HOST,
    port,
    secure: port === 465,
    // Never send the mailbox password over an unencrypted connection.
    requireTLS: port !== 465 && env.SMTP_HOST !== '127.0.0.1',
    auth: { user: env.SMTP_USER, pass: env.SMTP_PASS },
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 20_000,
  })
}

// Emails a request through the business mailbox.
export async function sendWithNodemailer(data, env = process.env) {
  if (!env.SMTP_HOST || !env.SMTP_USER || !env.SMTP_PASS) {
    throw Object.assign(new Error('SMTP_HOST, SMTP_USER or SMTP_PASS is missing. See .env.example.'), { code: 'NOT_SET_UP' })
  }
  await createTransport(env).sendMail(buildMail(data, env))
}

// Takes one request in plain form, so any kind of server can use it.
// `deliver` passes a checked request on, and throws if that didn't work.
export function createContactService(deliver = sendWithNodemailer) {
  let recent = []
  return async function contact({ method, contentType, text, visitor }) {
    if (method !== 'POST') return { status: 405, body: { error: 'Method not allowed.' } }
    if (!contentType?.startsWith('application/json')) return { status: 415, body: { error: 'Unsupported request.' } }
    if (Buffer.byteLength(text) > MAX_BODY) return { status: 413, body: { error: 'The request could not be read.' } }

    let body
    try {
      body = JSON.parse(text)
    } catch {
      return { status: 400, body: { error: 'The request could not be read.' } }
    }
    // Hidden field that people never see. Bots fill it in, so pretend it worked.
    if (body?.website) return { status: 200, body: { ok: true } }

    const { data, error } = validate(body)
    if (error) return { status: 400, body: { error } }

    const now = Date.now()
    recent = recent.filter(entry => now - entry.time < WINDOW)
    if (recent.length >= MAX_TOTAL || recent.filter(entry => entry.visitor === visitor).length >= MAX_PER_VISITOR) {
      return { status: 429, body: { error: 'Too many requests were sent. Please try again later.' } }
    }
    recent.push({ visitor, time: now })

    try {
      await deliver(data)
      return { status: 200, body: { ok: true } }
    } catch (error) {
      console.error('Contact form: sending failed.', error.code || '', error.message)
      if (error.code === 'NOT_SET_UP') return { status: 503, body: { error: 'Online requests are not available right now.' } }
      return { status: 502, body: { error: 'Your request could not be sent.' } }
    }
  }
}

// The same service for a plain Node server.
export function createContactHandler(env = process.env) {
  const contact = createContactService(data => sendWithNodemailer(data, env))
  return async function handleContact(req, res) {
    const chunks = []
    let size = 0
    for await (const chunk of req) {
      size += chunk.length
      // One chunk over the limit is enough for the service to refuse it.
      if (size - chunk.length <= MAX_BODY) chunks.push(chunk)
    }
    const { status, body } = await contact({
      method: req.method,
      contentType: req.headers['content-type'],
      text: Buffer.concat(chunks).toString('utf8'),
      // Behind a hosting proxy, the last forwarded address is the one the proxy itself saw.
      visitor: req.headers['x-forwarded-for']?.split(',').pop().trim() || req.socket.remoteAddress,
    })
    res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' })
    res.end(JSON.stringify(body))
  }
}
