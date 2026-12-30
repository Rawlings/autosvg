// The Node entry (scripts and tests): the same set as the browser one, read from the svg folders. Names are listed up
// front; a file is read the first time its drawing is asked for.
import { listVectorFiles, readVector, statesInSvg } from './disk.ts'
import { createRegistry, type VectorSource } from './registry.ts'

export * from './categories.ts'
export * from './industries.ts'
export * from './name.ts'
export type { VectorEntry, VectorSource } from './registry.ts'

const files = listVectorFiles()
const paths = new Map(files.map((f) => [f.name, f.path]))
const source = (name: string): VectorSource | undefined => {
  const path = paths.get(name)
  return path === undefined ? undefined : { name, svg: readVector(path) }
}

const registry = createRegistry({ entries: files, states: {}, aliases: {}, tags: {} }, async (names) =>
  names.flatMap((name) => source(name) ?? []),
)

const read = new Map<string, VectorSource>()

export const vectorNames = (): readonly string[] => registry.names
export const hasVector = registry.has
export const vectorPosition = registry.positionOf
export const vectorCategory = registry.categoryOf
export const vectorTags = registry.tagsOf
export const registerVector = registry.register
export const onVectorChange = registry.onChange
export const loadVectors = registry.load
/** Every name that means a vector in one of its states. Node reads the pose table for this; here only the files' own. */
export const vectorAliases = registry.aliases
export const vectorStates = (name: string): readonly string[] => {
  const svg = getVector(name)?.svg
  return svg ? statesInSvg(svg) : []
}

/** Node registers every batch up front (core does that), so there is nothing to fetch. */
export const loadRecipeModules = async (_names: readonly string[]): Promise<readonly object[]> => []

export function getVector(name: string): VectorSource | undefined {
  const known = registry.get(name) ?? read.get(name)
  if (known) return known
  const found = source(name)
  if (found) read.set(name, found)
  return found
}
