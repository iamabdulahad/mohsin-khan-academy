// Runs after the normal build. Writes a finished HTML file for every page, so search engines,
// WhatsApp previews and slow phones get the text straight away.
import { mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { pathToFileURL } from 'node:url'

const OUT = 'dist'
const SERVER = 'dist-server'
const { pages, render, unfinished, url } = await import(pathToFileURL(join(process.cwd(), SERVER, 'entry-server.js')))

const template = readFileSync(join(OUT, 'index.html'), 'utf8')
const font = readdirSync(join(OUT, 'assets')).find((file) => /^mona-sans-latin-wght-normal.*\.woff2$/.test(file))
if (!font) throw new Error('Main font not found in the build')
const fontLink = `<link rel="preload" href="/assets/${font}" as="font" type="font/woff2" crossorigin />`

function write(path, file) {
  const html = render(path)
  // React puts the head tags (title, meta, link) in front of the page itself
  const head = html.match(/^(?:<title>.*?<\/title>|<meta [^>]*>|<link [^>]*>)+/s)?.[0]
  if (!head?.includes('<title>')) throw new Error(`No title found for ${path}`)
  const page = template
    .replace('</head>', () => `  ${fontLink}\n    ${head}\n  </head>`)
    .replace('<div id="root"></div>', () => `<div id="root">${html.slice(head.length)}</div>`)
  const target = join(OUT, file)
  mkdirSync(dirname(target), { recursive: true })
  writeFileSync(target, page)
  return page
}

const listed = pages.filter((path) => !write(path, join(path, 'index.html')).includes('content="noindex"'))
write('/404', '404.html')

if (url) {
  writeFileSync(join(OUT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${listed.map((path) => `  <url><loc>${url}${path}</loc></url>`).join('\n')}\n</urlset>\n`)
}
writeFileSync(join(OUT, 'robots.txt'), `User-agent: *\nAllow: /\n${url ? `\nSitemap: ${url}/sitemap.xml\n` : ''}`)
rmSync(SERVER, { recursive: true, force: true })

console.log(`\n${pages.length} pages and a 404 page are ready in ${OUT}/`)
if (unfinished.length) console.log(`\nStill to fill in before launch:\n${unfinished.map((item) => `  - ${item}`).join('\n')}`)
