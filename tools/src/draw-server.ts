// `node src/draw-server.ts <port>`: one warm Chrome and dev server that many `pnpm draw` runs share, one at a time.
// Point them at it with AUTOSVG_DRAW_URL=http://127.0.0.1:<port>. Far cheaper than a browser per run.
import { writeFileSync } from 'node:fs'
import { createServer } from 'node:http'
import { Bench } from './lib/bench.ts'
import { draw } from './lib/draw.ts'

let starting: Promise<Bench> | undefined
const bench = async (): Promise<Bench> => {
  const current = await starting?.catch(() => undefined)
  if (current?.alive) return current
  await current?.close().catch(() => undefined)
  starting = Bench.start()
  return starting
}

let queue: Promise<unknown> = Promise.resolve()

createServer((request, response) => {
  let spec = ''
  request.on('data', (chunk) => {
    spec += chunk
  })
  request.on('end', () => {
    const sheet = request.headers['x-sheet']
    queue = queue.then(async () => {
      try {
        const { text, image } = await draw(spec, bench)
        if (image && typeof sheet === 'string') writeFileSync(sheet, image)
        response.end(image && typeof sheet === 'string' ? `${text}\nwrote ${sheet}` : text)
      } catch (error) {
        // a page that stopped answering is replaced before the next run
        await starting?.then((b) => b.close()).catch(() => undefined)
        starting = undefined
        response.statusCode = 500
        response.end(error instanceof Error ? error.message : String(error))
      }
    })
  })
}).listen(Number(process.argv[2] ?? 4711), '127.0.0.1')
