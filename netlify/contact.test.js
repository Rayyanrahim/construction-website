import test from 'node:test'
import assert from 'node:assert/strict'
import http from 'node:http'
import { readFileSync } from 'node:fs'
import { listen } from '../server/fake-smtp.js'

// Stands in for Netlify Forms on this computer.
const saved = []
let answer = 200
const forms = http.createServer(async (req, res) => {
  let text = ''
  for await (const chunk of req) text += chunk
  saved.push(Object.fromEntries(new URLSearchParams(text)))
  res.writeHead(answer, { Location: '/' }).end()
})
process.env.URL = 'http://127.0.0.1:' + await listen(forms)
const { default: handler } = await import('./functions/contact.mjs')
test.after(() => forms.close())

const call = (method, origin, body) => handler(new Request('https://example.netlify.app/api/contact', {
  method, headers: { Origin: origin, 'Content-Type': 'application/json' }, body: body && JSON.stringify(body),
}), { ip: '203.0.113.5' })
const site = 'https://floridaconstructionventure.com'
const request = { name: 'Test & Customer', email: 'customer@example.com', phone: '(000) 000-0000', zip: '33101', service: 'ac-repair', property: 'Home', message: 'AC stopped.\nPlease call.' }

test('saves a request sent from the live site', async () => {
  const response = await call('POST', site, request)
  assert.equal(response.status, 200)
  assert.deepEqual(await response.json(), { ok: true })
  assert.equal(response.headers.get('access-control-allow-origin'), site)
  assert.equal(saved.length, 1)
  assert.equal(saved[0]['form-name'], 'contact')
  assert.equal(saved[0].subject, 'Service request from Test & Customer')
  assert.equal(saved[0].email, request.email)
  assert.equal(saved[0].message.replaceAll('\r', ''), request.message)
  assert.notEqual(saved[0].service, 'ac-repair')
})

test('the hidden form in index.html declares every field that is sent', () => {
  const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8')
  assert.match(html, /<form name="contact"[^>]*data-netlify="true"/)
  for (const field of Object.keys(saved[0]).filter(key => key !== 'form-name')) assert.ok(html.includes(`name="${field}"`), field)
})

test('reports failure when Netlify does not save the request', async () => {
  for (answer of [404, 302]) assert.equal((await call('POST', site, request)).status, 502)
})

test('lets only our own sites call it from a browser', async () => {
  assert.equal((await call('OPTIONS', site)).headers.get('access-control-allow-origin'), site)
  assert.equal((await call('OPTIONS', 'https://example.com')).headers.get('access-control-allow-origin'), null)
  assert.equal((await call('POST', site, { name: '' })).status, 400)
})
