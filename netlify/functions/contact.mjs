// The contact form's mail sender on Netlify. The site itself can be hosted anywhere.
import { createContactService } from '../../server/contact.js'

const sites = ['https://floridaconstructionventure.com', 'https://www.floridaconstructionventure.com']
const contact = createContactService()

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
