import { mkdir, readFile, writeFile, access } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const projectRoot = path.resolve(__dirname, '..')

const clientDistDir = path.resolve(projectRoot, 'dist/client')

async function resolveServerEntryPath() {
  const candidates = [
    path.resolve(projectRoot, 'dist/server/entry-server.js'),
    path.resolve(projectRoot, 'dist/server/entry-server.mjs'),
  ]

  for (const candidate of candidates) {
    try {
      await access(candidate)
      return candidate
    } catch {
      // Try the next candidate.
    }
  }

  throw new Error('Could not find dist/server/entry-server.js or dist/server/entry-server.mjs')
}

const escapeAttr = (value) =>
  value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

// Replace one tag's attribute value; fail the build if the tag is missing so
// metadata can never silently fall back to the homepage's values.
function setTag(html, pattern, replacement, label) {
  if (!pattern.test(html)) {
    throw new Error(`prerender: could not find ${label} in index.html`)
  }
  return html.replace(pattern, replacement)
}

function applyMeta(template, meta, url, { noindex = false } = {}) {
  const title = escapeAttr(meta.title)
  const description = escapeAttr(meta.description)
  let html = template
  html = setTag(html, /<title>[^<]*<\/title>/, `<title>${title}</title>`, '<title>')
  html = setTag(html, /<meta name="title" content="[^"]*"\s*\/>/, `<meta name="title" content="${title}" />`, 'meta title')
  html = setTag(html, /<meta name="description" content="[^"]*"\s*\/>/, `<meta name="description" content="${description}" />`, 'meta description')
  html = setTag(html, /<meta property="og:url" content="[^"]*"\s*\/>/, `<meta property="og:url" content="${url}" />`, 'og:url')
  html = setTag(html, /<meta property="og:title" content="[^"]*"\s*\/>/, `<meta property="og:title" content="${title}" />`, 'og:title')
  html = setTag(html, /<meta property="og:description" content="[^"]*"\s*\/>/, `<meta property="og:description" content="${description}" />`, 'og:description')
  html = setTag(html, /<meta property="twitter:url" content="[^"]*"\s*\/>/, `<meta property="twitter:url" content="${url}" />`, 'twitter:url')
  html = setTag(html, /<meta property="twitter:title" content="[^"]*"\s*\/>/, `<meta property="twitter:title" content="${title}" />`, 'twitter:title')
  html = setTag(html, /<meta property="twitter:description" content="[^"]*"\s*\/>/, `<meta property="twitter:description" content="${description}" />`, 'twitter:description')
  html = setTag(html, /<link rel="canonical" href="[^"]*"\s*\/>/, `<link rel="canonical" href="${url}" />`, 'canonical')
  if (noindex) {
    html = setTag(html, /<meta name="robots" content="[^"]*"\s*\/>/, '<meta name="robots" content="noindex" />', 'meta robots')
  }
  return html
}

const templatePath = path.resolve(clientDistDir, 'index.html')
const template = await readFile(templatePath, 'utf-8')
const serverEntryPath = await resolveServerEntryPath()
const { render, routeMeta, getRouteMeta, SITE_URL } = await import(pathToFileURL(serverEntryPath).href)

const routes = Object.keys(routeMeta)

for (const route of routes) {
  const appHtml = render(route)
  const meta = getRouteMeta(route)
  const url = route === '/' ? `${SITE_URL}/` : `${SITE_URL}${route}`
  const html = applyMeta(template, meta, url).replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`)

  const outputPath =
    route === '/'
      ? path.resolve(clientDistDir, 'index.html')
      : path.resolve(clientDistDir, route.slice(1), 'index.html')

  await mkdir(path.dirname(outputPath), { recursive: true })
  await writeFile(outputPath, html)
}

// 404 page: rendered from an unmatched path so the client hydrates the same
// <NotFound /> route for any unknown URL. Served with a 404 status (vercel.json).
const notFoundUrl = '/__not-found__'
const notFoundMeta = getRouteMeta(notFoundUrl)
const notFoundHtml = applyMeta(template, notFoundMeta, `${SITE_URL}/`, { noindex: true })
  .replace(/\s*<link rel="canonical" href="[^"]*"\s*\/>/, '')
  .replace('<div id="root"></div>', `<div id="root">${render(notFoundUrl)}</div>`)
await writeFile(path.resolve(clientDistDir, '404.html'), notFoundHtml)

console.log(`Prerendered ${routes.length} routes and 404.html into dist/client`)
