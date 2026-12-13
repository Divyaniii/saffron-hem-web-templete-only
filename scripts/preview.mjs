// Packs the production build into one HTML file that opens by double-click.
import { readFileSync, writeFileSync, readdirSync } from 'node:fs'

const assets = 'dist/assets'
const read = (ext) => readFileSync(`${assets}/${readdirSync(assets).find((f) => f.endsWith(ext))}`, 'utf8')
const css = read('.css').replace(/url\(\.\/([^)]+\.woff2?)\)/g, (_, f) =>
  `url(data:font/${f.split('.').pop()};base64,${readFileSync(`${assets}/${f}`).toString('base64')})`)
const js = read('.js').replace(/<\/script/gi, '<\\/script')

const html = readFileSync('dist/index.html', 'utf8')
  .replace(/<script type="module"[^>]*><\/script>/, '')
  .replace(/<link rel="stylesheet"[^>]*>/, () => `<style>${css}</style>`)
  .replace('</body>', () => `<script type="module">${js}</script></body>`)

writeFileSync('saffron-hem-preview.html', html)
