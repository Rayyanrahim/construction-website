// Receives the contact form (POST /api/contact) and emails it with Nodemailer.
// Used by server.js on the live site and by vite.config.js while developing.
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

async function readJson(req) {
  const chunks = []
  let size = 0
  for await (const chunk of req) {
    size += chunk.length
    if (size > MAX_BODY) throw Object.assign(new Error('Too large'), { status: 413 })
    chunks.push(chunk)
  }
  return JSON.parse(Buffer.concat(chunks).toString('utf8'))
}

export function createContactHandler(env = process.env) {
  let recent = []
  return async function handleContact(req, res) {
    const reply = (status, body) => {
      res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' })
      res.end(JSON.stringify(body))
    }
    if (req.method !== 'POST') return reply(405, { error: 'Method not allowed.' })
    if (!req.headers['content-type']?.startsWith('application/json')) return reply(415, { error: 'Unsupported request.' })

    let body
    try {
      body = await readJson(req)
    } catch (error) {
      return reply(error.status || 400, { error: 'The request could not be read.' })
    }
    // Hidden field that people never see. Bots fill it in, so pretend it worked.
    if (body?.website) return reply(200, { ok: true })

    const { data, error } = validate(body)
    if (error) return reply(400, { error })

    if (!env.SMTP_HOST || !env.SMTP_USER || !env.SMTP_PASS) {
      console.error('Contact form: SMTP_HOST, SMTP_USER or SMTP_PASS is missing. See .env.example.')
      return reply(503, { error: 'Online requests are not available right now.' })
    }

    // Behind a hosting proxy, the last forwarded address is the one the proxy itself saw.
    const visitor = req.headers['x-forwarded-for']?.split(',').pop().trim() || req.socket.remoteAddress
    const now = Date.now()
    recent = recent.filter(entry => now - entry.time < WINDOW)
    if (recent.length >= MAX_TOTAL || recent.filter(entry => entry.visitor === visitor).length >= MAX_PER_VISITOR) {
      return reply(429, { error: 'Too many requests were sent. Please try again later.' })
    }
    recent.push({ visitor, time: now })

    try {
      await createTransport(env).sendMail(buildMail(data, env))
      reply(200, { ok: true })
    } catch (error) {
      console.error('Contact form: email failed.', error.code || '', error.message)
      reply(502, { error: 'Your request could not be sent.' })
    }
  }
}
