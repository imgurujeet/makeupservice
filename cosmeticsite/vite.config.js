import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { PAGES } from './src/data/pages.js'

const escapeHtml = (text) =>
  text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

/**
 * Writes one HTML file per page, so direct links work on any static host and
 * search engines get each page's own title. Also writes 404.html and sitemap.xml.
 * The site address comes from the canonical link in index.html.
 */
function pageFiles() {
  let outDir
  return {
    name: 'page-files',
    apply: 'build',
    configResolved(config) {
      outDir = config.build.outDir
    },
    writeBundle() {
      const base = readFileSync(join(outDir, 'index.html'), 'utf8')
      const site = base.match(/rel="canonical" href="(.+?)\/?"/)[1]

      for (const { path, title, description } of PAGES) {
        const html = base
          .replace(/<title>[^]*?<\/title>/, () => `<title>${escapeHtml(title)}</title>`)
          .replace(/((?:name|property)="(?:og:|twitter:)?title"\s+content=")[^"]*/g, (_, start) => start + escapeHtml(title))
          .replace(/((?:name|property)="(?:og:|twitter:)?description"\s+content=")[^"]*/g, (_, start) => start + escapeHtml(description))
          .replace(/(rel="canonical" href=")[^"]*/, (_, start) => start + site + path)
          .replace(/(property="og:url" content=")[^"]*/, (_, start) => start + site + path)
        mkdirSync(join(outDir, path), { recursive: true })
        writeFileSync(join(outDir, path, 'index.html'), html)
      }

      writeFileSync(
        join(outDir, '404.html'),
        base.replace('content="index, follow"', 'content="noindex"').replace(/\s*<link rel="canonical"[^>]*>/, '')
      )
      const urls = PAGES.map(({ path }) => `  <url><loc>${site}${path}</loc></url>`).join('\n')
      writeFileSync(
        join(outDir, 'sitemap.xml'),
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
      )
      writeFileSync(join(outDir, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${site}/sitemap.xml\n`)
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  devtools: false,
  plugins: [react(), pageFiles()],
  // Loaded on demand; listing it stops a full reload the first time it is used in dev
  optimizeDeps: { include: ['lottie-react'] },
})
