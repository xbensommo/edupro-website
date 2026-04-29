/** @file scripts/generate-sitemap.js */
import fs from 'fs'
import path from 'path'
import { services } from './src/data/serviceData.js'

const BASE_URL = 'https://www.eduprolic.com'
const OUTPUT_FILE = path.join(process.cwd(), 'public', 'sitemap.xml')
const TODAY = new Date().toISOString().split('T')[0]

/**
 * Static public routes from src/router/routes/publicRoutes.js
 */
const staticRoutes = [
  '/',
  '/booking',
  '/products',
  '/our-legacy',
  '/vacancies',
  '/reviews',
  '/services',
  '/privacy-policy',
]

/**
 * Dynamic service detail routes
 */
const serviceRoutes = Object.keys(services ?? {}).map(
  (slug) => `/services/${slug}`,
)

/**
 * Final unique route list
 */
const allRoutes = [...new Set([...staticRoutes, ...serviceRoutes])]

/**
 * Optional page-level sitemap settings
 */
function getRouteMeta(route) {
  if (route === '/') {
    return {
      changefreq: 'weekly',
      priority: '1.0',
    }
  }

  if (route.startsWith('/services/')) {
    return {
      changefreq: 'weekly',
      priority: '0.9',
    }
  }

  if (route === '/services') {
    return {
      changefreq: 'weekly',
      priority: '0.9',
    }
  }

  if (route === '/products') {
    return {
      changefreq: 'weekly',
      priority: '0.8',
    }
  }

  if (route === '/vacancies' || route === '/reviews' || route === '/booking') {
    return {
      changefreq: 'weekly',
      priority: '0.8',
    }
  }

  return {
    changefreq: 'monthly',
    priority: '0.7',
  }
}

function escapeXml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
}

function generateSitemapXml(routes) {
  const urls = routes
    .map((route) => {
      const { changefreq, priority } = getRouteMeta(route)
      const loc = `${BASE_URL}${route === '/' ? '' : route}`

      return `  <url>
    <loc>${escapeXml(loc)}</loc>
    <lastmod>${TODAY}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`
    })
    .join('\n')

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`
}

function ensureOutputDirectory(filePath) {
  const dir = path.dirname(filePath)
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true })
  }
}

function generateSitemap() {
  const xml = generateSitemapXml(allRoutes)

  ensureOutputDirectory(OUTPUT_FILE)
  fs.writeFileSync(OUTPUT_FILE, xml, 'utf8')

  console.log(`✅ Sitemap created successfully: ${OUTPUT_FILE}`)
  console.log(`📄 Total URLs: ${allRoutes.length}`)
}

generateSitemap()