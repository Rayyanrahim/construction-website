// Runs the packaged PHP form against a mail server on this computer.
// Needs PHP, and `npm run package:php` first. Set PHP_BIN to test another PHP version.
import test from 'node:test'
import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import { cpSync, existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { createServer } from 'node:net'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { fakeSmtp, listen } from '../server/fake-smtp.js'

const site = fileURLToPath(new URL('../deploy/hostinger-php', import.meta.url))
const request = {
  name: 'Test Customer', email: 'customer@example.com', phone: '(000) 000-0000', zip: '33101',
  service: 'ac-repair', property: 'Home', message: 'AC stopped.\nSince today.',
}

// Lays the files out as on the hosting: the site in public_html, the settings one folder above it.
// `settings` gets the mail server's port and returns the text of the .env file, or null for no file.
async function setup(t, { rejectLogin = false, settings = port => `SMTP_HOST=127.0.0.1\nSMTP_PORT=${port}\nSMTP_USER=info@floridaconstructionventure.com\nSMTP_PASS=test-only\n` } = {}) {
  const { smtp, mails } = fakeSmtp({ rejectLogin })
  const smtpPort = await listen(smtp)
  const dir = mkdtempSync(join(tmpdir(), 'contact-php-'))
  cpSync(site + '/api', dir + '/public_html/api', { recursive: true })
  mkdirSync(dir + '/tmp')
  const text = settings(smtpPort)
  if (text !== null) writeFileSync(dir + '/.env', text)
  const probe = createServer()
  const port = await listen(probe)
  await new Promise(resolve => probe.close(resolve))
  const php = spawn(process.env.PHP_BIN || 'php', ['-d', 'sys_temp_dir=' + dir + '/tmp', '-S', '127.0.0.1:' + port, '-t', dir + '/public_html'], { stdio: 'ignore' })
  t.after(async () => {
    const closed = new Promise(resolve => php.once('exit', resolve))
    php.kill()
    await closed
    smtp.close()
    rmSync(dir, { recursive: true, force: true, maxRetries: 5 })
  })
  const url = `http://127.0.0.1:${port}/api/contact.php`
  for (let i = 0; ; i++) {
    try { await fetch(url); break } catch (error) { if (i > 50) throw error; await new Promise(r => setTimeout(r, 100)) }
  }
  const post = body => fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: typeof body === 'string' ? body : JSON.stringify(body) })
  return { mails, post, url }
}

test('emails the request to the business inbox, replying to the customer', async t => {
  const { mails, post } = await setup(t)
  const response = await post(request)
  assert.equal(response.status, 200)
  assert.deepEqual(await response.json(), { ok: true })
  assert.equal(mails.length, 1)
  assert.match(mails[0].from, /<info@floridaconstructionventure\.com>/)
  assert.match(mails[0].to, /<info@floridaconstructionventure\.com>/)
  assert.match(mails[0].body, /^Reply-To: Test Customer <customer@example\.com>$/m)
  assert.match(mails[0].body, /Phone: \(000\) 000-0000/)
  assert.match(mails[0].body, /Service: (?!Help choosing)\S/)
  assert.match(mails[0].body, /AC stopped\.\nSince today\./)
})

test('reads the .env file however it was typed', async t => {
  // Comments, quotes, Windows line endings and the invisible mark some editors add at the start.
  const settings = port => '\uFEFF# Mailbox\r\nSMTP_HOST = 127.0.0.1\r\nSMTP_PORT=' + port + '\r\n\r\nSMTP_USER=\'info@floridaconstructionventure.com\'\r\nSMTP_PASS="te#st only"\r\nCONTACT_TO="office@example.com"\r\n'
  const { mails, post } = await setup(t, { settings })
  assert.equal((await post(request)).status, 200)
  assert.match(mails[0].from, /<info@floridaconstructionventure\.com>/)
  assert.match(mails[0].to, /<office@example\.com>/)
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

test('ignores bots, and limits repeated requests from one visitor', async t => {
  const { mails, post } = await setup(t)
  assert.equal((await post({ ...request, website: 'spam' })).status, 200)
  assert.equal(mails.length, 0)
  for (let i = 0; i < 5; i++) assert.equal((await post(request)).status, 200)
  assert.equal((await post(request)).status, 429)
  assert.equal(mails.length, 5)
})

test('reports failure when the mailbox refuses or is not set up', async t => {
  const refused = await setup(t, { rejectLogin: true })
  assert.equal((await refused.post(request)).status, 502)
  const noPassword = await setup(t, { settings: port => `SMTP_HOST=127.0.0.1\nSMTP_PORT=${port}\nSMTP_USER=info@floridaconstructionventure.com\nSMTP_PASS=""\n` })
  assert.equal((await noPassword.post(request)).status, 503)
  const noFile = await setup(t, { settings: () => null })
  assert.equal((await noFile.post(request)).status, 503)
})

test('the package holds no settings and sends the form to its own PHP file', () => {
  assert.equal(existsSync(site + '/.env'), false)
  assert.equal(existsSync(site + '/api/.env'), false)
  const script = readdirSync(site + '/assets').find(name => name.endsWith('.js'))
  const code = readFileSync(join(site, 'assets', script), 'utf8')
  assert.match(code, /"\/api\/contact"/)
  assert.doesNotMatch(code, /netlify/)
  assert.match(readFileSync(site + '/.htaccess', 'utf8'), /RewriteRule \^api\/contact\/\?\$ api\/contact\.php/)
})
