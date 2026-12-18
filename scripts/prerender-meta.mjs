// After `vite build`: write one HTML file per page with its own title, description,
// canonical URL, hreflang links and social tags, plus robots.txt and sitemap.xml. The app itself is unchanged.
// Pages under /au are the Australian site (en-AU); everything else is the India site (en-IN).
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname } from 'node:path'

const seo = JSON.parse(readFileSync('src/seo.json', 'utf8'))
const base = readFileSync('dist/index.html', 'utf8')
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

const isAu = (path) => path === '/au' || path.startsWith('/au/')
const bare = (path) => path.replace(/^\/au(?=\/|$)/, '') || '/'
const auOf = (b) => (b === '/' ? '/au' : '/au' + b)
const url = (path) => seo.site + path

/** India and Australia versions of the same page, when both exist */
function alternates(path) {
  const b = bare(path)
  const links = []
  if (seo.pages[b]) links.push(['en-IN', url(b)], ['x-default', url(b)])
  if (seo.pages[auOf(b)]) links.push(['en-AU', url(auOf(b))])
  return links
}

for (const [path, page] of Object.entries(seo.pages)) {
  const lang = isAu(path) ? 'en-AU' : 'en-IN'
  const tags = [
    `<title>${esc(page.title)}</title>`,
    `<meta name="description" content="${esc(page.description)}" />`,
    `<link rel="canonical" href="${url(path)}" />`,
    ...alternates(path).map(([hl, href]) => `<link rel="alternate" hreflang="${hl}" href="${href}" />`),
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="Raabta" />`,
    `<meta property="og:locale" content="${lang.replace('-', '_')}" />`,
    `<meta property="og:title" content="${esc(page.title)}" />`,
    `<meta property="og:description" content="${esc(page.description)}" />`,
    `<meta property="og:url" content="${url(path)}" />`,
    `<meta property="og:image" content="${seo.site}${seo.image}" />`,
    `<meta name="twitter:card" content="summary" />`,
  ].join('\n    ')
  const html = base
    .replace(/<html lang="[^"]*">/, `<html lang="${lang}">`)
    .replace(/<title>[\s\S]*?<\/title>/, '')
    .replace(/<meta\s+name="description"[\s\S]*?\/>/, '')
    .replace('</head>', `    ${tags}\n  </head>`)
  const file = path === '/' ? 'dist/index.html' : `dist${path}.html`
  mkdirSync(dirname(file), { recursive: true })
  writeFileSync(file, html)
}

writeFileSync('dist/robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${seo.site}/sitemap.xml\n`)
const today = new Date().toISOString().slice(0, 10)
writeFileSync(
  'dist/sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n` +
    Object.keys(seo.pages)
      .map(
        (p) =>
          `  <url><loc>${url(p)}</loc><lastmod>${today}</lastmod>` +
          alternates(p).map(([hl, href]) => `<xhtml:link rel="alternate" hreflang="${hl}" href="${href}"/>`).join('') +
          `</url>`,
      )
      .join('\n') +
    `\n</urlset>\n`,
)
console.log('prerendered meta for', Object.keys(seo.pages).length, 'pages + robots.txt + sitemap.xml')
