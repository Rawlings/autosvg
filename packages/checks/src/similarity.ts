import { DEFAULT_STYLE } from '@autosvg/core'
import { ensureVectors, renderIcon } from '@autosvg/runtime'
import { hasVector, vectorCategory, vectorNames } from '@autosvg/vectors'
import { PX, rasterise } from './measure/raster.ts'

/** An existing vector that looks like another one, and by how much they differ (0 = identical, 1 = nothing in common). */
export interface Neighbour {
  name: string
  diff: number
}

/** A vector's ink, as a mask, and the same ink grown by `GROW` pixels: how far a stroke may sit from its twin and still be "the same". */
interface Mask {
  ink: Uint8Array
  grown: Uint8Array
  count: number
}

/** Pixels (4 per vector unit): 2 is half a unit. Larger and every thin outline matches every other. */
const GROW = 2

const masks = new Map<string, Mask>()

/** The mask grown in a square by `r` pixels (two passes, one per axis). */
function grow(ink: Uint8Array, r: number): Uint8Array {
  const across = new Uint8Array(PX * PX)
  const out = new Uint8Array(PX * PX)
  for (let y = 0; y < PX; y++) {
    for (let x = 0; x < PX; x++) {
      for (let d = -r; d <= r; d++) {
        const xx = x + d
        if (xx >= 0 && xx < PX && ink[y * PX + xx]) {
          across[y * PX + x] = 1
          break
        }
      }
    }
  }
  for (let y = 0; y < PX; y++) {
    for (let x = 0; x < PX; x++) {
      for (let d = -r; d <= r; d++) {
        const yy = y + d
        if (yy >= 0 && yy < PX && across[yy * PX + x]) {
          out[y * PX + x] = 1
          break
        }
      }
    }
  }
  return out
}

async function maskOf(name: string): Promise<Mask> {
  const svg = renderIcon(name, DEFAULT_STYLE, { inline: true })
  const known = masks.get(svg)
  if (known) return known
  const data = await rasterise(svg, PX)
  const ink = new Uint8Array(PX * PX)
  let count = 0
  for (let i = 0; i < ink.length; i++) {
    if ((data[i * 4 + 3] ?? 0) > 127) {
      ink[i] = 1
      count++
    }
  }
  const mask = { ink, grown: grow(ink, GROW), count }
  if (masks.size > 5000) masks.clear() // 18 KB each
  masks.set(svg, mask)
  return mask
}

/** How much of `a`'s ink lies within a stroke's width of `b`'s ink, and the other way round, as 1 - the mean. 0 means the same drawing. */
function difference(a: Mask, b: Mask): number {
  let aNearB = 0
  let bNearA = 0
  for (let i = 0; i < a.ink.length; i++) {
    if (a.ink[i] && b.grown[i]) aNearB++
    if (b.ink[i] && a.grown[i]) bNearA++
  }
  if (!a.count || !b.count) return 1
  return 1 - (aNearB / a.count + bNearA / b.count) / 2
}

/** Up to this many vectors every one is compared with every one; past it only the likely twins. */
const EVERYONE = 1500

/** Who `name` could be a second copy of: the whole set while it is small, else its category and the names that share a word. */
function candidates(name: string): string[] {
  const all = vectorNames()
  if (all.length <= EVERYONE) return all.filter((other) => other !== name)
  const category = vectorCategory(name)
  const words = new Set(name.split('-'))
  const sharing = all.filter((o) => o !== name && o.split('-').some((w) => words.has(w)))
  const beside = all.filter((o) => o !== name && vectorCategory(o) === category)
  // the names that share a word come first; a very large category is sampled evenly to fill the rest
  const room = Math.max(0, EVERYONE - sharing.length)
  const step = Math.max(1, beside.length / Math.max(1, room))
  const spread = beside.filter((_, i) => Math.floor(i % step) === 0).slice(0, room)
  return [...new Set([...sharing.slice(0, EVERYONE), ...spread])]
}

async function masksFor(names: readonly string[]): Promise<void> {
  await ensureVectors(names)
  for (let i = 0; i < names.length; i += 32) await Promise.all(names.slice(i, i + 32).map(maskOf))
}

/** For each name, the `k` other vectors that look most like it. A vector that is almost another one is a second copy. */
export async function nearestVectors(names: readonly string[], k = 3): Promise<Record<string, Neighbour[]>> {
  const out: Record<string, Neighbour[]> = {}
  for (const name of names.filter(hasVector)) {
    const others = candidates(name)
    await masksFor([name, ...others])
    const mine = await maskOf(name)
    const scored: Neighbour[] = []
    for (const other of others) scored.push({ name: other, diff: +difference(mine, await maskOf(other)).toFixed(3) })
    out[name] = scored.sort((x, y) => x.diff - y.diff).slice(0, k)
  }
  return out
}
