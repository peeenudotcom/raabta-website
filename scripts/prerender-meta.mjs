// After `vite build`: write one HTML file per page with its own title, description,
// canonical URL and social tags, plus robots.txt and sitemap.xml. The app itself is unchanged.
import { readFileSync, writeFileSync } from 'node:fs'

const seo = JSON.parse(readFileSync('src/seo.json', 'utf8'))
const base = readFileSync('dist/index.html', 'utf8')
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

for (const [path, page] of Object.entries(seo.pages)) {
  const url = seo.site + path
  const tags = [
    `<title>${esc(page.title)}</title>`,
    `<meta name="description" content="${esc(page.description)}" />`,
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="Raabta" />`,
    `<meta property="og:title" content="${esc(page.title)}" />`,
    `<meta property="og:description" content="${esc(page.description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${seo.site}${seo.image}" />`,
    `<meta name="twitter:card" content="summary" />`,
  ].join('\n    ')
  const html = base
    .replace(/<title>[\s\S]*?<\/title>/, '')
    .replace(/<meta\s+name="description"[\s\S]*?\/>/, '')
    .replace('</head>', `    ${tags}\n  </head>`)
  writeFileSync(path === '/' ? 'dist/index.html' : `dist${path}.html`, html)
}

writeFileSync('dist/robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${seo.site}/sitemap.xml\n`)
const today = new Date().toISOString().slice(0, 10)
writeFileSync(
  'dist/sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    Object.keys(seo.pages)
      .map((p) => `  <url><loc>${seo.site}${p}</loc><lastmod>${today}</lastmod></url>`)
      .join('\n') +
    `\n</urlset>\n`,
)
console.log('prerendered meta for', Object.keys(seo.pages).length, 'pages + robots.txt + sitemap.xml')
