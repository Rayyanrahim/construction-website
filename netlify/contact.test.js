import test from 'node:test'
import assert from 'node:assert/strict'
import { fakeSmtp, listen } from '../server/fake-smtp.js'

const { smtp, mails } = fakeSmtp()
Object.assign(process.env, { SMTP_HOST: '127.0.0.1', SMTP_PORT: String(await listen(smtp)), SMTP_USER: 'info@floridaconstructionventure.com', SMTP_PASS: 'test-only', CONTACT_TO: '' })
const { default: handler } = await import('./functions/contact.mjs')
test.after(() => smtp.close())

const call = (method, origin, body) => handler(new Request('https://example.netlify.app/api/contact', {
  method, headers: { Origin: origin, 'Content-Type': 'application/json' }, body: body && JSON.stringify(body),
}), { ip: '203.0.113.5' })
const site = 'https://floridaconstructionventure.com'

test('emails a request sent from the live site', async () => {
  const response = await call('POST', site, { name: 'Test Customer', email: 'customer@example.com', phone: '(000) 000-0000', zip: '33101', message: 'AC stopped.' })
  assert.equal(response.status, 200)
  assert.deepEqual(await response.json(), { ok: true })
  assert.equal(response.headers.get('access-control-allow-origin'), site)
  assert.equal(mails.length, 1)
  assert.match(mails[0].to, /<info@floridaconstructionventure\.com>/)
})

test('lets only our own sites call it from a browser', async () => {
  assert.equal((await call('OPTIONS', site)).headers.get('access-control-allow-origin'), site)
  assert.equal((await call('OPTIONS', 'https://example.com')).headers.get('access-control-allow-origin'), null)
  assert.equal((await call('POST', site, { name: '' })).status, 400)
})
