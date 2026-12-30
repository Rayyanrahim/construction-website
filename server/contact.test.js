import test from 'node:test'
import assert from 'node:assert/strict'
import { createServer } from 'node:http'
import { createContactHandler } from './contact.js'
import { fakeSmtp, listen } from './fake-smtp.js'

const request = {
  name: 'Test Customer', email: 'customer@example.com', phone: '(000) 000-0000', zip: '33101',
  service: 'ac-repair', property: 'Home', message: 'AC stopped.\nSince today.',
}

async function setup(t, { rejectLogin = false, env = {} } = {}) {
  const { smtp, mails } = fakeSmtp({ rejectLogin })
  const smtpPort = await listen(smtp)
  const web = createServer(createContactHandler({
    SMTP_HOST: '127.0.0.1', SMTP_PORT: String(smtpPort), SMTP_USER: 'info@floridaconstructionventure.com', SMTP_PASS: 'test-only', ...env,
  }))
  const url = 'http://127.0.0.1:' + await listen(web)
  t.after(() => { smtp.close(); web.close(); web.closeAllConnections() })
  const post = body => fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: typeof body === 'string' ? body : JSON.stringify(body) })
  return { mails, post, url }
}

test('emails the request to the business inbox, replying to the customer', async t => {
  const { mails, post } = await setup(t)
  assert.equal((await post(request)).status, 200)
  assert.equal(mails.length, 1)
  assert.match(mails[0].from, /<info@floridaconstructionventure\.com>/)
  assert.match(mails[0].to, /<info@floridaconstructionventure\.com>/)
  assert.match(mails[0].body, /^Reply-To: Test Customer <customer@example\.com>$/m)
  assert.match(mails[0].body, /Phone: \(000\) 000-0000/)
  assert.match(mails[0].body, /AC stopped\.\nSince today\./)
})

test('rejects bad input without sending', async t => {
  const { mails, post, url } = await setup(t)
  for (const change of [{ name: ' ' }, { email: 'nope' }, { email: 'a@b.com,c@d.com' }, { zip: '12' }, { message: '' }, { message: 'x'.repeat(5001) }, { phone: 5 }]) {
    assert.equal((await post({ ...request, ...change })).status, 400, JSON.stringify(change).slice(0, 60))
  }
  assert.equal((await post('not json')).status, 400)
  assert.equal((await post('null')).status, 400)
  assert.equal((await post({ ...request, message: 'x'.repeat(30_000) })).status, 413)
  assert.equal((await fetch(url)).status, 405)
  assert.equal(mails.length, 0)
})

test('line breaks in the name cannot add email headers', async t => {
  const { mails, post } = await setup(t)
  assert.equal((await post({ ...request, name: 'Eve\r\nBcc: other@example.com' })).status, 200)
  assert.doesNotMatch(mails[0].body, /^Bcc:/m)
  assert.doesNotMatch(mails[0].to, /other@example\.com/)
})

test('ignores bots that fill the hidden field', async t => {
  const { mails, post } = await setup(t)
  assert.equal((await post({ ...request, website: 'spam' })).status, 200)
  assert.equal(mails.length, 0)
})

test('limits repeated requests from one visitor', async t => {
  const { mails, post } = await setup(t)
  for (let i = 0; i < 5; i++) assert.equal((await post(request)).status, 200)
  assert.equal((await post(request)).status, 429)
  assert.equal(mails.length, 5)
})

test('reports failure when the mailbox refuses or is not set up', async t => {
  t.mock.method(console, 'error', () => {})
  const refused = await setup(t, { rejectLogin: true })
  assert.equal((await refused.post(request)).status, 502)
  const missing = await setup(t, { env: { SMTP_PASS: '' } })
  assert.equal((await missing.post(request)).status, 503)
})
