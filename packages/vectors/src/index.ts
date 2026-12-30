/// <reference path="./virtual.d.ts" />
// The browser entry. The page knows every name from the start (a small index) and fetches drawings in packs when it
// needs them, so the set can hold 100,000 vectors. The index and the packs are built by the Vite plugin (./vite).
import { index, loadPack, loadRecipePack, packOf } from 'virtual:autosvg/set'
import { createRegistry, type VectorSource } from './registry.ts'

export * from './categories.ts'
export * from './industries.ts'
export * from './name.ts'
export type { VectorEntry, VectorSource } from './registry.ts'

const packed = new Map<number, Promise<readonly VectorSource[]>>()

function pack(at: number): Promise<readonly VectorSource[]> {
  let loading = packed.get(at)
  if (!loading) {
    loading = loadPack(at).then((drawings) => Object.entries(drawings).map(([name, svg]) => ({ name, svg })))
    loading.catch(() => packed.delete(at)) // a fetch that failed is tried again next time
    packed.set(at, loading)
  }
  return loading
}

const packsFor = (names: readonly string[]): number[] => [...new Set(names.flatMap((n) => packOf(n) ?? []))]

const registry = createRegistry(await index(), async (names) => (await Promise.all(packsFor(names).map(pack))).flat())

export const vectorNames = (): readonly string[] => registry.names
export const hasVector = registry.has
export const vectorPosition = registry.positionOf
export const vectorCategory = registry.categoryOf
export const vectorStates = registry.statesOf
export const vectorTags = registry.tagsOf
export const vectorAliases = registry.aliases
export const getVector = registry.get
export const loadVectors = registry.load
/** Add a vector, or replace its drawing (the studio does this after saving a file). */
export const registerVector = registry.register
/** Be told when {@link registerVector} changes the set. Returns the way to stop. */
export const onVectorChange = registry.onChange

/** The recipe and pose modules behind these vectors, for drawing them at another radius or curve. */
export async function loadRecipeModules(names: readonly string[]): Promise<readonly object[]> {
  return (await Promise.all(packsFor(names).map(loadRecipePack))).flat()
}
