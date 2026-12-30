// Drawing a vector as SVG markup: no DOM, so Node scripts (the static export) and the browser share it.
// <autosvg> (glyph.ts) is the element that calls this from the page's CSS variables.
//
// At the set's own radius and curve a vector is its saved file, so only that file has to be loaded. At other values it is
// redrawn from its recipe, which the browser fetches on demand: ensureVectors() loads whatever a set of names needs.
import {
  bakeState,
  DEFAULT_STYLE,
  POSES,
  poseRootAttrs,
  RECIPES,
  registerBatch,
  type Style,
  withPose,
} from '@autosvg/core'
import {
  getVector,
  hasVector,
  loadRecipeModules,
  loadVectors,
  onVectorChange,
  vectorAliases,
  vectorStates,
} from '@autosvg/vectors'

const SVG_NS = 'http://www.w3.org/2000/svg'
/** Most drawn geometries kept; a CSS transition passes through many values, and a long scroll through many vectors. */
const CACHE_LIMIT = 4000

const inner = (svg: string): string =>
  svg
    .replace(/^<svg\b[^>]*>/, '')
    .replace(/<\/svg>\s*$/, '')
    .trim()

/** What the saved file's root says about its motion and states. */
const rootData = (svg: string): string =>
  svg
    .slice(0, svg.indexOf('>'))
    .match(/\sdata-(?:motion|states)="[^"]*"/g)
    ?.join('') ?? ''

/** Drawn geometry per vector and radius/curve setting. */
const cache = new Map<string, { shapes: string; root: string }>()
onVectorChange(() => cache.clear()) // a saved or added vector is drawn from its new file

/** What a name means: a vector (`state` 0) or a vector in one of its states. */
export interface Resolved {
  base: string
  /** the stop number of --autosvg-state; 0 for the vector itself */
  state: number
}

/**
 * A name can be a vector, or a vector in one of its states: `mic-off` is `mic` in its off state, `unlock` is `lock` in
 * its open state. The set ships one vector for all of them. Returns { base, state } (state is the stop number, 0 for the
 * vector itself) or null if there is no such vector.
 */
export function resolve(name: string): Resolved | null {
  if (hasVector(name) || Object.hasOwn(RECIPES, name)) return { base: name, state: 0 }
  return aliasTable().get(name) ?? null
}

let aliases: Map<string, Resolved> | undefined
function aliasTable(): Map<string, Resolved> {
  if (aliases) return aliases
  const table = new Map<string, Resolved>()
  // the browser gets every alias with the set's index; Node reads them from the pose table
  for (const [alias, [base, state]] of vectorAliases()) table.set(alias, { base, state })
  for (const [base, spec] of Object.entries(POSES)) {
    const states = spec.states ?? []
    for (const [i, state] of states.entries()) table.set(`${base}-${state}`, { base, state: i + 1 })
    for (const [alias, state] of Object.entries(spec.aliases ?? {}))
      table.set(alias, { base, state: states.indexOf(state) + 1 }) // 'normal' is not a state, so it gives 0
  }
  aliases = table
  return table
}

/** Every name that means a vector in one of its states, e.g. ['bell-off', 'eye-off', 'lock-open', 'unlock', ...]. */
export const stateNames = (): string[] => [...aliasTable().keys()].sort()

/** A vector's states, in stop order: from its pose if that is loaded, else from the set's index. */
export const statesFor = (base: string): readonly string[] => POSES[base]?.states ?? vectorStates(base)

/** Radius and curve as the set was drawn: the saved file is the drawing, no recipe needed. */
const asSaved = (p: Pick<Style, 'radius' | 'curve'>): boolean =>
  p.radius === DEFAULT_STYLE.radius && p.curve === DEFAULT_STYLE.curve

/** What has been fetched already, so a name with nothing to fetch is not asked for again and again. */
const drawingsAsked = new Set<string>()
const recipesAsked = new Set<string>()

/** Is there something to fetch before `base` can be drawn properly at these settings? */
export function needsLoading(base: string, params: Pick<Style, 'radius' | 'curve'> = DEFAULT_STYLE): boolean {
  if (!hasVector(base)) return false
  if (getVector(base) === undefined && !drawingsAsked.has(base)) return true
  return !asSaved(params) && !Object.hasOwn(RECIPES, base) && !recipesAsked.has(base)
}

/** Load the drawings of these names (state names too), and their recipes when the settings need them. */
export async function ensureVectors(
  names: readonly string[],
  params: Pick<Style, 'radius' | 'curve'> = DEFAULT_STYLE,
): Promise<void> {
  const bases = [...new Set(names.flatMap((n) => resolve(n)?.base ?? []))]
  await loadVectors(bases)
  for (const b of bases) drawingsAsked.add(b)
  if (asSaved(params)) return
  const unknown = bases.filter((b) => !Object.hasOwn(RECIPES, b) && !recipesAsked.has(b))
  if (!unknown.length) return
  for (const module of await loadRecipeModules(unknown)) registerBatch(module)
  for (const b of unknown) recipesAsked.add(b)
}

/**
 * SVG for a vector at the given settings. The vector must be loaded (see {@link ensureVectors}).
 *  inline: false  root carries the default look and the page's CSS variables restyle it (what <autosvg> uses)
 *  inline: true   stroke, cap and join are written into the root, so the file stands alone (lint, measure, export)
 */
export function renderIcon(
  name: string,
  params: Partial<Style> = {},
  { inline = false }: { inline?: boolean } = {},
): string {
  const p = { ...DEFAULT_STYLE, ...params }
  const found = resolve(name)
  if (!found) throw new Error(`Unknown vector "${name}"`)
  const { base, state } = found
  const saved = getVector(base)
  // the saved file when it is the wanted shape, or when there is no recipe to draw another one from
  const recipe = asSaved(p) && saved ? undefined : RECIPES[base]
  const key = [base, p.radius, p.curve, recipe ? 'r' : 'f'].join('|')
  let drawn = cache.get(key)
  if (drawn === undefined) {
    if (recipe) {
      // pose data travels in the SVG itself (see poses.css)
      drawn = {
        shapes: withPose(base, recipe({ r: p.radius, c: p.curve }).join('\n'), p.radius),
        root: poseRootAttrs(base),
      }
    } else {
      if (!saved) throw new Error(`Vector "${base}" is not loaded: await ensureVectors([name]) first`)
      const posed = !asSaved(p) && POSES[base]
      drawn = {
        shapes: posed ? withPose(base, inner(saved.svg), p.radius) : inner(saved.svg),
        root: rootData(saved.svg),
      }
    }
    if (cache.size > CACHE_LIMIT) cache.clear()
    cache.set(key, drawn)
  }
  const { shapes, root } = drawn
  // a standalone drawing of `mic-off` has the state baked in; <autosvg> keeps it live instead (see the state attribute)
  if (state && inline) {
    const look = `stroke-width="${p.stroke}" stroke-linecap="${p.cap}" stroke-linejoin="${p.join}"`
    return `<svg xmlns="${SVG_NS}" viewBox="0 0 24 24" fill="none" stroke="currentColor" ${look}>\n${bakeState(shapes, state)}\n</svg>`
  }
  const look = inline
    ? `stroke-width="${p.stroke}" stroke-linecap="${p.cap}" stroke-linejoin="${p.join}"`
    : `class="vector" stroke-width="${DEFAULT_STYLE.stroke}" stroke-linecap="${DEFAULT_STYLE.cap}" stroke-linejoin="${DEFAULT_STYLE.join}"`
  return `<svg xmlns="${SVG_NS}" viewBox="0 0 24 24" fill="none" stroke="currentColor" ${look}${root}>\n${shapes}\n</svg>`
}

/** Forget cached geometry (call after a vector file or recipe changes). */
export const clearVectorCache = (): void => cache.clear()
