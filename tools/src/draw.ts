// `pnpm draw <spec file>`: the same as the vectors_draw MCP tool, for use without the server. The format is at the top of
// lib/spec.ts. The image lands in .cache/draw/sheet.png
// (the pictures for reviewers in the batch's own folder under .cache/draw/).
import { readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { Bench } from './lib/bench.ts'
import { draw } from './lib/draw.ts'
import { root } from './paths.ts'

const source = process.argv[2]
if (!source) throw new Error('usage: pnpm draw <spec file>')
const server = process.env['AUTOSVG_DRAW_URL']
if (server) {
  const path = resolve(process.env['INIT_CWD'] ?? '.', source)
  // this run's own picture, beside its spec: parallel runs never overwrite each other's
  const response = await fetch(server, {
    method: 'POST',
    headers: { 'x-sheet': `${path}.png` },
    body: readFileSync(path, 'utf8'),
  })
  console.log(await response.text())
  process.exit(response.ok ? 0 : 1)
}
let started: Promise<Bench> | undefined
const bench = (): Promise<Bench> => {
  started ??= Bench.start()
  return started
}
try {
  const { text, image } = await draw(readFileSync(resolve(process.env['INIT_CWD'] ?? '.', source), 'utf8'), bench)
  console.log(text)
  if (image) {
    const out = fileURLToPath(new URL('.cache/draw/sheet.png', root))
    writeFileSync(out, image)
    console.log(`wrote ${out}`)
  }
} finally {
  if (started) await (await started).close()
}
process.exit(0)
