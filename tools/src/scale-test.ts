// Builds the app against a synthetic set and measures it in headless Chrome, desktop and phone.
//
//   pnpm scale [count=100000]
//
// The set is real drawings under made-up names in .cache/scale/ (kept for the next run). Fails when a budget is broken.
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { listVectorFiles } from '@autosvg/vectors/disk'
import { build, preview } from 'vite'
import { launchChrome } from './lib/cdp.ts'
import { root } from './paths.ts'

const BUDGET = { firstIconsMs: 5000, domNodes: 4000, glyphs: 600, jumpMs: 3000, searchMs: 500 }

const count = Number(process.argv[2] ?? 100_000)
const base = fileURLToPath(new URL(`.cache/scale/${count}/`, root))
const app = fileURLToPath(new URL('apps/studio/', root))

if (!existsSync(`${base}done`)) {
  rmSync(base, { recursive: true, force: true })
  const real = listVectorFiles()
  const made = new Set<string>()
  for (let i = 0; i < count; i++) {
    const from = real[i % real.length]
    if (!from) break
    const dir = `${base}svg/${from.category}`
    if (!made.has(dir)) mkdirSync(dir, { recursive: true })
    made.add(dir)
    writeFileSync(`${dir}/${from.name}-x${i.toString(36)}.svg`, readFileSync(from.path))
  }
  writeFileSync(`${base}done`, '')
}

process.env['AUTOSVG_VECTORS_DIR'] = `${base}svg`
let started = Date.now()
const outDir = `${base}dist`
await build({ root: app, logLevel: 'error', build: { outDir, emptyOutDir: true, chunkSizeWarningLimit: 100_000 } })
console.log(`${count} vectors, build ${((Date.now() - started) / 1000).toFixed(1)} s`)
const server = await preview({ root: app, logLevel: 'error', build: { outDir }, preview: { port: 4399 } })
const url = server.resolvedUrls?.local[0] ?? 'http://localhost:4399/'

const DRAWN = `[...document.querySelectorAll('main li autosvg')].some(e => { const r = e.getBoundingClientRect(); return r.top >= 0 && r.bottom <= innerHeight && e.firstElementChild })`
const broken: string[] = []
const chrome = await launchChrome()
try {
  const page = chrome.page
  for (const [label, width, height, mobile] of [
    ['desktop', 1280, 800, false],
    ['phone', 375, 812, true],
  ] as const) {
    await page.send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile })
    started = Date.now()
    await page.navigate(url)
    await page.waitFor(DRAWN)
    const firstIconsMs = Date.now() - started
    const size = await page.evaluate<{ domNodes: number; glyphs: number; bytes: number; wide: number }>(
      `({ domNodes: document.getElementsByTagName('*').length, glyphs: document.querySelectorAll('autosvg').length, bytes: performance.getEntriesByType('resource').reduce((n, r) => n + r.decodedBodySize, 0), wide: document.documentElement.scrollWidth })`,
    )
    started = Date.now()
    await page.evaluate(`scrollTo(0, document.documentElement.scrollHeight / 2)`)
    await new Promise((r) => setTimeout(r, 50))
    await page.waitFor(DRAWN)
    const jumpMs = Date.now() - started
    // the viewport only: page.screenshot() captures the whole document, millions of pixels tall here
    const { data } = await page.send<{ data: string }>('Page.captureScreenshot', { format: 'png' })
    const shot = Buffer.from(data, 'base64')
    writeFileSync(`${base}${label}.png`, shot)
    await page.evaluate(`scrollTo(0, 0)`)
    started = Date.now()
    await page.evaluate(
      `(() => { const i = document.querySelector('input[type=search]'); Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(i, 'bell-x1'); i.dispatchEvent(new Event('input', { bubbles: true })) })()`,
    )
    await page.waitFor(`document.querySelector('main li autosvg')?.getAttribute('name')?.startsWith('bell-x1')`)
    const searchMs = Date.now() - started
    const row = { firstIconsMs, ...size, jumpMs, searchMs }
    console.log(label, JSON.stringify(row))
    for (const [key, limit] of Object.entries(BUDGET))
      if ((row[key as keyof typeof row] ?? 0) > limit) broken.push(`${label}: ${key} over ${limit}`)
    if (size.wide > width) broken.push(`${label}: scrolls sideways (${size.wide}px)`)
  }
} finally {
  await chrome.stop()
  await server.close()
}
if (broken.length) console.error(broken.join('\n'))
process.exit(broken.length ? 1 : 0)
