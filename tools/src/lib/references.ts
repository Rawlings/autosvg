// What a new vector should look like it belongs beside: a few good ones of the set, and the relatives of what is being
// drawn (a shared word in the name, then the same category), with the shapes they are built from.
import { readFileSync } from 'node:fs'
import { basename, dirname } from 'node:path'
import { listVectorFiles } from '@autosvg/vectors/disk'

/** Well drawn vectors of different kinds: what "looks like it belongs in the set" means. */
export const ANCHORS = ['camera', 'backpack', 'rocket', 'bell']
// every reference is read on every call that follows, so few
const PER_ICON = 1
const MOST = 6

/** Names of existing vectors related to these new ones, closest first for each. */
export function relatives(wanted: readonly { name: string; category: string }[]): string[] {
  const files = listVectorFiles().map((f) => ({ name: f.name, category: basename(dirname(f.path)) }))
  const taken = new Set([...ANCHORS, ...wanted.map((w) => w.name)])
  const out = new Set<string>()
  for (const { name, category } of wanted) {
    const words = name.split('-').filter((word) => word.length > 2)
    const named = files.filter((f) =>
      words.some((w) => f.name.split('-').some((o) => o.length > 2 && (w.includes(o) || o.includes(w)))),
    )
    const kin = [...named, ...files.filter((f) => f.category === category)].filter((f) => !taken.has(f.name))
    for (const f of kin.slice(0, PER_ICON)) out.add(f.name)
  }
  return [...out].slice(0, MOST)
}

/** The shapes of an existing vector as written in its file, without pose data and state-only strokes. */
export function shapesOf(name: string): string {
  const file = listVectorFiles().find((f) => f.name === name)
  if (!file) return ''
  const shapes = readFileSync(file.path, 'utf8').match(/<(path|rect|circle|ellipse|line)\b[^>]*>/g) ?? []
  return shapes
    .filter((shape) => !shape.includes('opacity="0"'))
    .map((shape) => shape.replace(/\s(data-[a-z0-9-]+|pathLength|style)="[^"]*"/g, '').replace(/\s*\/?>$/, '/>'))
    .join(' ')
}
