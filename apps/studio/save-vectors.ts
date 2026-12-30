import { mkdirSync, writeFileSync } from 'node:fs'
import type { IncomingMessage, ServerResponse } from 'node:http'
import { categoryById, nameProblems } from '@autosvg/vectors'
import { listVectorFiles, svgDir } from '@autosvg/vectors/disk'
import type { Plugin } from 'vite'

/** What the canvas sends: the vector's name and its drawing. */
interface SaveRequest {
  name: string
  category: string
  svg: string
}

function reply(res: ServerResponse, code: number, body: { ok: boolean; name?: string; error?: string }): void {
  res.statusCode = code
  res.setHeader('content-type', 'application/json')
  res.end(JSON.stringify(body))
}

/** The one request body this endpoint accepts, or a thrown error that says what is wrong with it. */
function parseRequest(body: string): SaveRequest {
  const { name, category, svg } = JSON.parse(body) as Partial<SaveRequest>
  if (typeof name !== 'string') throw new Error('name is missing')
  const [problem] = nameProblems(name)
  if (problem) throw new Error(`"${name}" ${problem}`)
  if (typeof category !== 'string' || !categoryById(category)) throw new Error(`unknown category "${category}"`)
  if (typeof svg !== 'string' || !svg.trim().startsWith('<svg') || /<script|\son\w+=/i.test(svg)) {
    throw new Error('not a plain SVG')
  }
  return { name, category, svg }
}

function handle(req: IncomingMessage, res: ServerResponse): void {
  if (req.method !== 'POST') {
    reply(res, 405, { ok: false, error: 'POST only' })
    return
  }
  // the dev server can be reached from the local network (to look at it on a phone); only this machine may write files
  if (!/^(::1|127\.0\.0\.1|::ffff:127\.0\.0\.1)$/.test(req.socket.remoteAddress ?? '')) {
    reply(res, 403, { ok: false, error: 'saving is only allowed from this machine' })
    return
  }
  const origin = req.headers.origin
  if (origin && new URL(origin).host !== req.headers.host) {
    reply(res, 403, { ok: false, error: 'cross-origin' })
    return
  }
  let body = ''
  req.on('data', (chunk: Buffer) => {
    body += chunk
    if (body.length > 100_000) req.destroy()
  })
  req.on('end', () => {
    try {
      const { name, category, svg } = parseRequest(body)
      // an existing vector stays where it is: moving it to another category is a file move, not a save
      let path = listVectorFiles().find((f) => f.name === name)?.path
      if (path === undefined) {
        mkdirSync(`${svgDir()}${category}`, { recursive: true })
        path = `${svgDir()}${category}/${name}.svg`
      }
      writeFileSync(path, `${svg.trim()}\n`)
      reply(res, 200, { ok: true, name })
    } catch (e) {
      reply(res, 400, { ok: false, error: e instanceof Error ? e.message : String(e) })
    }
  })
}

/**
 * Dev-server only: lets the canvas save a vector straight to packages/vectors/svg/<category>/<name>.svg.
 * Local use: same-origin requests only, kebab-case names only, SVG only.
 */
export function saveVectors(): Plugin {
  return {
    name: 'save-vectors',
    configureServer(server) {
      server.middlewares.use('/__save-vector', handle)
    },
  }
}
