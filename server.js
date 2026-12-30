// Runs the finished site: serves the files in dist and handles the contact form.
// Build first with `npm run build`, then run `npm start`.
import { createServer } from 'node:http'
import { createReadStream, existsSync } from 'node:fs'
import { readFile, stat } from 'node:fs/promises'
import { extname, join, sep } from 'node:path'
import { fileURLToPath } from 'node:url'
import { createContactHandler } from './server/contact.js'

const root = fileURLToPath(new URL('.', import.meta.url))
const dist = join(root, 'dist')
if (existsSync(join(root, '.env'))) process.loadEnvFile(join(root, '.env'))

const types = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.json': 'application/json', '.txt': 'text/plain; charset=utf-8', '.xml': 'application/xml',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp',
  '.avif': 'image/avif', '.ico': 'image/x-icon', '.ttf': 'font/ttf', '.woff2': 'font/woff2',
  '.mp4': 'video/mp4', '.webm': 'video/webm', '.pdf': 'application/pdf',
}
const handleContact = createContactHandler()

async function serveFile(req, res) {
  if (req.method !== 'GET' && req.method !== 'HEAD') return res.writeHead(405).end()
  let path
  try {
    path = decodeURIComponent(req.url.split('?')[0])
  } catch {
    path = '/400.html'
  }
  let file = join(dist, path)
  let info = file.startsWith(dist + sep) && !/[\\/]\./.test(path) && !path.includes('\0') ? await stat(file).catch(() => null) : null
  // Anything that isn't a real file is a page of the Vue app.
  if (!info?.isFile()) {
    file = join(dist, 'index.html')
    info = await stat(file)
  }
  const headers = {
    'Content-Type': types[extname(file).toLowerCase()] || 'application/octet-stream',
    'Cache-Control': path.startsWith('/assets/') ? 'public, max-age=31536000, immutable' : 'no-cache',
    'X-Content-Type-Options': 'nosniff',
    'Accept-Ranges': 'bytes',
  }
  // Safari only plays video from servers that support byte ranges.
  let start = 0
  let end = info.size - 1
  let status = 200
  const range = /^bytes=(\d*)-(\d*)$/.exec(req.headers.range || '')
  if (range && (range[1] || range[2])) {
    if (range[1]) {
      start = Number(range[1])
      if (range[2]) end = Math.min(end, Number(range[2]))
    } else {
      start = Math.max(0, info.size - Number(range[2]))
    }
    if (start > end) return res.writeHead(416, { 'Content-Range': `bytes */${info.size}` }).end()
    status = 206
    headers['Content-Range'] = `bytes ${start}-${end}/${info.size}`
  }
  headers['Content-Length'] = Math.max(0, end - start + 1)
  res.writeHead(status, headers)
  if (req.method === 'HEAD' || !info.size) return res.end()
  createReadStream(file, { start, end }).on('error', () => res.destroy()).pipe(res)
}

createServer(async (req, res) => {
  try {
    if (req.url.split('?')[0] === '/api/contact') await handleContact(req, res)
    else await serveFile(req, res)
  } catch (error) {
    console.error(error)
    if (res.headersSent) return res.destroy()
    const page = await readFile(join(dist, '500.html')).catch(() => 'Server error')
    res.writeHead(500, { 'Content-Type': 'text/html; charset=utf-8' }).end(page)
  }
}).listen(process.env.PORT || 3000, function () {
  console.log('Site running on port ' + this.address().port)
})
