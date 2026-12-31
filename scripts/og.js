// Crée une page par produit avec ses métadonnées de partage
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import products from '../src/data/products.js'
import site from '../src/config/siteConfig.js'

const html = readFileSync('dist/index.html', 'utf8')
if (!site.url) console.warn('siteConfig.url est vide : pas d’aperçu de partage')
else for (const p of products) {
  const tags = Object.entries({ title: p.name + ' — HUS', description: p.description.fr, url: `${site.url}/produit/${p.slug}/`, image: site.url + p.image })
    .map(([k, v]) => `<meta property="og:${k}" content="${v.replaceAll('&', '&amp;').replaceAll('"', '&quot;')}">`).join('')
  mkdirSync(`dist/produit/${p.slug}`, { recursive: true })
  writeFileSync(`dist/produit/${p.slug}/index.html`, html.replace('</head>', tags + '</head>'))
}
