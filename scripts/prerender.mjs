// Coloca o HTML da pagina dentro do index.html do build, para o texto chegar
// pronto a buscadores e a quem abre em rede lenta. O React depois so hidrata.
import { readFile, rm, writeFile } from 'node:fs/promises'

const { renderizar } = await import(new URL('../dist-ssr/entry-server.js', import.meta.url).href)
const destino = new URL('../dist/index.html', import.meta.url)
const html = await readFile(destino, 'utf8')
const marca = '<div id="root"></div>'
if (!html.includes(marca)) throw new Error(`prerender: "${marca}" nao encontrado em dist/index.html`)
await writeFile(destino, html.replace(marca, () => `<div id="root">${renderizar()}</div>`))
await rm(new URL('../dist-ssr', import.meta.url), { recursive: true, force: true })
