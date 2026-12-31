// Builds deploy/hostinger-php, the complete site for normal PHP hosting such as Hostinger:
// the built pages plus the PHP contact form. Run it with `npm run package:php`.
// No password goes into it: the mailbox settings live in a .env file on the hosting,
// one folder above the site.
import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { build } from 'vite'
import { company } from '../src/data/site.js'
import { services } from '../src/data/services.js'
import { limits, zipPattern } from '../src/data/contactRules.js'

const path = name => fileURLToPath(new URL('../' + name, import.meta.url))
const library = path('php/vendor/phpmailer/phpmailer')
if (!existsSync(library)) throw new Error('PHPMailer is missing. Run `composer install` in the php folder first.')

const out = path('deploy/hostinger-php')
// Here the form talks to the PHP file on the same site, whatever .env.production says.
process.env.VITE_CONTACT_URL = '/api/contact'
await build({ root: path('.'), logLevel: 'warn', build: { outDir: out, emptyOutDir: true } })

cpSync(path('php/api'), out + '/api', { recursive: true })
mkdirSync(out + '/api/phpmailer')
for (const file of ['Exception.php', 'PHPMailer.php', 'SMTP.php']) cpSync(`${library}/src/${file}`, `${out}/api/phpmailer/${file}`)
cpSync(library + '/LICENSE', out + '/api/phpmailer/LICENSE')

// What contact.php needs from src/data, so the two never drift apart.
const quote = text => "'" + String(text).replace(/[\\']/g, '\\$&') + "'"
const rows = entries => entries.map(([key, value]) => `        ${quote(key)} => ${typeof value === 'number' ? value : quote(value)},\n`).join('')
writeFileSync(out + '/api/site.php', `<?php
// Written by scripts/package-php.js from the files in src/data. Change those, not this copy.
return [
    'name' => ${quote(company.name)},
    'email' => ${quote(company.email)},
    'zip' => ${quote('/' + zipPattern.source + '/D')},
    'limits' => [
${rows(Object.entries(limits))}    ],
    'services' => [
${rows(services.map(({ slug, title }) => [slug, title]))}    ],
];
`)
console.log('Ready: ' + out)
