// Vite plugin: serves the set to the browser entry (../index.ts) as `virtual:autosvg/set`.
//
//   index    every name by category, state names, aliases, search words. No drawings.
//   pack/<n> the drawings of PACK_SIZE vectors that sit together in library order, as one lazy chunk.
//   recipes/<n>  the batch modules behind those vectors, only fetched to draw at another radius or curve.
//
// Nothing is generated into the repository: dev and build both read the svg folder.
import { statSync } from 'node:fs'
import type { Plugin, ViteDevServer } from 'vite'
import { listVectorFiles, readVector, statesInSvg, svgDir, type VectorFile } from '../disk.ts'

export const PACK_SIZE = 256

/** What the plugin cannot read from the SVG files; the app's config supplies it (the vectors package knows no recipes). */
export interface SetDescription {
  /** recipe batch files that the browser loads on demand, with the vectors each one draws */
  batches: readonly { path: string; names: readonly string[] }[]
  aliases: Record<string, readonly [string, number]>
  tags: Record<string, string>
}

export interface VectorSetOptions {
  describe?: () => Promise<SetDescription>
  /** another svg folder (the scale test builds against a synthetic one) */
  dir?: string
}

const SET = 'virtual:autosvg/set'
const INDEX = 'virtual:autosvg/index'
const PACK = 'virtual:autosvg/pack/'
const RECIPES = 'virtual:autosvg/recipes/'

/** A literal the browser parses quickly however big it is: JSON.parse of a string beats a huge object literal. */
const literal = (value: unknown): string => `JSON.parse(${JSON.stringify(JSON.stringify(value))})`

export function vectorSet(options: VectorSetOptions = {}): Plugin {
  const dir = (options.dir ?? svgDir()).replace(/\/$/, '')
  const drawings = new Map<string, { at: number; svg: string }>()
  let files: VectorFile[] | undefined
  let description: Promise<SetDescription> | undefined

  const list = (): VectorFile[] => {
    files ??= listVectorFiles(dir)
    return files
  }
  /** A file's text, read again only if it was written since. */
  const drawing = (path: string): string => {
    const at = statSync(path).mtimeMs
    let known = drawings.get(path)
    if (known?.at !== at) {
      known = { at, svg: readVector(path) }
      drawings.set(path, known)
    }
    return known.svg
  }
  const describe = (): Promise<SetDescription> => {
    description ??= options.describe?.() ?? Promise.resolve({ batches: [], aliases: {}, tags: {} })
    return description
  }
  const members = (at: number): VectorFile[] => list().slice(at * PACK_SIZE, (at + 1) * PACK_SIZE)

  async function indexModule(): Promise<string> {
    const { aliases, tags } = await describe()
    const categories: [string, string[]][] = []
    const states: Record<string, string[]> = {}
    for (const file of list()) {
      let group = categories.at(-1)
      if (group?.[0] !== file.category) {
        group = [file.category, []]
        categories.push(group)
      }
      group[1].push(file.name)
      const own = statesInSvg(drawing(file.path))
      if (own.length) states[file.name] = own
    }
    return `const data = ${literal({ categories, states, aliases, tags })}
const entries = []
for (const [category, names] of data.categories) for (const name of names) entries.push({ name, category })
export default { entries, states: data.states, aliases: data.aliases, tags: data.tags }
`
  }

  function setModule(): string {
    // whoever invalidates this module (the watcher below, the test bench) wants the folders read again
    files = undefined
    description = undefined
    const packs = Math.ceil(list().length / PACK_SIZE)
    const loaders = (prefix: string): string =>
      Array.from({ length: packs }, (_, i) => `() => import('${prefix}${i}')`).join(',\n  ')
    return `const packs = [
  ${loaders(PACK)}
]
const recipes = [
  ${loaders(RECIPES)}
]
const at = new Map()
export async function index() {
  const set = (await import('${INDEX}')).default
  for (let i = 0; i < set.entries.length; i++) at.set(set.entries[i].name, Math.floor(i / ${PACK_SIZE}))
  return set
}
export const packOf = (name) => at.get(name)
export const loadPack = async (i) => (await packs[i]()).default
export const loadRecipePack = async (i) => (await recipes[i]()).default
`
  }

  async function recipeModule(at: number): Promise<string> {
    const { batches } = await describe()
    const wanted = new Set(members(at).map((f) => f.name))
    const needed = batches.filter((b) => b.names.some((n) => wanted.has(n)))
    return `${needed.map((b, i) => `import * as b${i} from ${JSON.stringify(b.path)}`).join('\n')}
export default [${needed.map((_, i) => `b${i}`).join(', ')}]
`
  }

  function refresh(server: ViteDevServer): void {
    files = undefined
    description = undefined
    for (const [id, module] of server.environments.client.moduleGraph.idToModuleMap) {
      if (id.startsWith('\0virtual:autosvg/')) server.environments.client.moduleGraph.invalidateModule(module)
    }
    server.ws.send({ type: 'full-reload' })
  }

  return {
    name: 'autosvg-vector-set',
    resolveId(id) {
      return id.startsWith('virtual:autosvg/') ? `\0${id}` : undefined
    },
    async load(id) {
      if (!id.startsWith('\0virtual:autosvg/')) return
      const name = id.slice(1)
      if (name === SET) return setModule()
      if (name === INDEX) return indexModule()
      if (name.startsWith(PACK)) {
        const at = Number(name.slice(PACK.length))
        return `export default ${literal(Object.fromEntries(members(at).map((f) => [f.name, drawing(f.path)])))}\n`
      }
      if (name.startsWith(RECIPES)) return recipeModule(Number(name.slice(RECIPES.length)))
      return undefined
    },
    configureServer(server) {
      server.watcher.add(dir)
      let timer: ReturnType<typeof setTimeout> | undefined
      const changed = (path: string): void => {
        if (!path.startsWith(`${dir}/`) || !path.endsWith('.svg')) return
        clearTimeout(timer)
        timer = setTimeout(() => refresh(server), 150)
      }
      server.watcher.on('add', changed).on('change', changed).on('unlink', changed)
    },
  }
}
