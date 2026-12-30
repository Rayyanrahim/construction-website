import net from 'node:net'

// Minimal mail server on this computer, for the tests. Nothing leaves the machine.
export function fakeSmtp({ rejectLogin = false } = {}) {
  const mails = []
  const smtp = net.createServer(socket => {
    let buffer = ''
    let mail = null
    let login = false
    const say = line => socket.write(line + '\r\n')
    socket.on('error', () => {})
    say('220 test')
    socket.on('data', chunk => {
      buffer += chunk
      let end
      while ((end = buffer.indexOf('\r\n')) !== -1) {
        const line = buffer.slice(0, end)
        buffer = buffer.slice(end + 2)
        if (mail?.reading) {
          if (line === '.') { mail.reading = false; mails.push(mail); mail = null; say('250 saved') }
          else mail.body += line + '\n'
        } else if (/^EHLO/i.test(line)) say('250-test\r\n250 AUTH PLAIN')
        // Some mail clients send the login on its own line, Nodemailer on the same one.
        else if (/^AUTH PLAIN$/i.test(line)) { login = true; say('334 ') }
        else if (login || /^AUTH/i.test(line)) { login = false; say(rejectLogin ? '535 wrong password' : '235 ok') }
        else if (/^MAIL FROM/i.test(line)) { mail = { from: line, to: '', body: '' }; say('250 ok') }
        else if (/^RCPT TO/i.test(line)) { mail.to += line; say('250 ok') }
        else if (/^DATA/i.test(line)) { mail.reading = true; say('354 go') }
        else if (/^QUIT/i.test(line)) { say('221 bye'); socket.end() }
        else say('250 ok')
      }
    })
  })
  return { smtp, mails }
}

export const listen = server => new Promise(resolve => server.listen(0, '127.0.0.1', () => resolve(server.address().port)))
