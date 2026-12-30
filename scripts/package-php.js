// Builds deploy/hostinger-php, the site for normal PHP hosting:
// the files in dist plus the PHP contact form. Run it with `npm run package:php`.
import { cpSync, existsSync, mkdirSync, rmSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { services } from '../src/data/services.js'

const path = name => fileURLToPath(new URL('../' + name, import.meta.url))
const library = path('php/vendor/phpmailer/phpmailer')
if (!existsSync(library)) throw new Error('PHPMailer is missing. Run `composer install` in the php folder first.')

const out = path('deploy/hostinger-php')
rmSync(out, { recursive: true, force: true })
cpSync(path('dist'), out, { recursive: true })
cpSync(path('php/api'), out + '/api', { recursive: true })
mkdirSync(out + '/api/phpmailer')
for (const file of ['Exception.php', 'PHPMailer.php', 'SMTP.php']) cpSync(`${library}/src/${file}`, `${out}/api/phpmailer/${file}`)
cpSync(library + '/LICENSE', out + '/api/phpmailer/LICENSE')

const quote = text => "'" + text.replace(/[\\']/g, '\\$&') + "'"
writeFileSync(out + '/api/services.php', '<?php\nreturn [\n' + services.map(({ slug, title }) => `    ${quote(slug)} => ${quote(title)},\n`).join('') + '];\n')
console.log('Ready: ' + out)
