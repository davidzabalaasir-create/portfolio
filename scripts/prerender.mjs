// Se ejecuta tras `vite build`: escribe el contenido en el HTML para que la página
// se vea sin esperar a JavaScript y cada idioma tenga su propia URL indexable.
//   dist/index.html     → español
//   dist/en/index.html  → inglés
import { mkdir, readFile, writeFile } from 'node:fs/promises'

process.env.NODE_ENV = 'production'

const { createElement } = await import('react')
const { renderToString } = await import('react-dom/server')
const { createServer } = await import('vite')

const URL_ES = 'https://davidzabalaasir-create.github.io/portfolio/'
const vite = await createServer({ mode: 'production', appType: 'custom', server: { middlewareMode: true, ws: false }, logLevel: 'error' })

try {
  const { App } = await vite.ssrLoadModule('/src/main.tsx')
  const { content } = await vite.ssrLoadModule('/src/content.ts')
  const template = await readFile('dist/index.html', 'utf8')

  // Falla si un texto del <head> ya no coincide con content.ts, en vez de publicar metadatos a medias
  const replace = (html, from, to) => {
    if (!html.includes(from)) throw new Error(`prerender: no se encuentra en index.html: ${from}`)
    return html.replaceAll(from, to)
  }
  const withBody = (html, lang) =>
    replace(html, '<div id="root"></div>', `<div id="root">${renderToString(createElement(App, { lang }))}</div>`)

  const { es, en } = content
  let english = template
  for (const [from, to] of [
    ['<html lang="es">', '<html lang="en">'],
    [es.meta.title, en.meta.title],
    [es.meta.description, en.meta.description],
    ['"jobTitle": "Técnico de sistemas y redes"', '"jobTitle": "Systems and network technician"'],
    [`<link rel="canonical" href="${URL_ES}" />`, `<link rel="canonical" href="${URL_ES}en/" />`],
    [`<meta property="og:url" content="${URL_ES}" />`, `<meta property="og:url" content="${URL_ES}en/" />`],
    ['<meta property="og:locale" content="es_ES" />', '<meta property="og:locale" content="en_GB" />'],
    ['<meta property="og:locale:alternate" content="en_GB" />', '<meta property="og:locale:alternate" content="es_ES" />'],
  ]) {
    english = replace(english, from, to)
  }

  await writeFile('dist/index.html', withBody(template, 'es'))
  await mkdir('dist/en', { recursive: true })
  await writeFile('dist/en/index.html', withBody(english, 'en'))
  console.log('✓ prerender: dist/index.html (es) y dist/en/index.html (en)')
} finally {
  await vite.close()
}
