// The contact form's receiver on Netlify. The site itself can be hosted anywhere.
import { createContactService } from '../../server/contact.js'
import { serviceBySlug } from '../../src/data/services.js'

const sites = ['https://floridaconstructionventure.com', 'https://www.floridaconstructionventure.com']

// Saves the request in Netlify Forms, which emails it to the business inbox.
// Netlify learns the form's fields from the hidden form in index.html.
// To send with Nodemailer instead, pass sendWithNodemailer from server/contact.js below.
async function saveInNetlifyForms(data) {
  const response = await fetch(process.env.URL + '/', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      'form-name': 'contact',
      subject: 'Service request from ' + data.name,
      ...data,
      service: serviceBySlug(data.service)?.title || 'Help choosing a service',
    }),
    // A followed redirect would load a page and look like success without saving anything.
    redirect: 'manual',
    signal: AbortSignal.timeout(8_000),
  })
  // Netlify answers 404 while form detection is off.
  if (response.status !== 200) throw new Error('Netlify Forms answered ' + response.status + '. Is form detection on?')
}

const contact = createContactService(saveInNetlifyForms)

export default async (req, context) => {
  const headers = { 'Cache-Control': 'no-store', Vary: 'Origin' }
  const origin = req.headers.get('origin')
  // Browsers only let the listed sites use this address from another domain.
  if (sites.includes(origin)) {
    headers['Access-Control-Allow-Origin'] = origin
    headers['Access-Control-Allow-Headers'] = 'Content-Type'
    headers['Access-Control-Allow-Methods'] = 'POST'
  }
  if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers })
  const { status, body } = await contact({
    method: req.method,
    contentType: req.headers.get('content-type'),
    text: await req.text(),
    visitor: context.ip,
  })
  return Response.json(body, { status, headers })
}

export const config = { path: '/api/contact' }
