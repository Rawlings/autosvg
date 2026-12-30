// The grid as a list of rows of known height: section headings, category headings and rows of tiles. Because every
// height is fixed, the position of anything in a set of 100,000 is arithmetic, not measurement.
import { categoryById, SECTIONS, vectorCategory } from '@autosvg/vectors'

export interface HeadingRow {
  kind: 'section' | 'category'
  key: string
  label: string
  count: number
  top: number
  height: number
}

export interface TileRow {
  kind: 'tiles'
  key: string
  /** indexes into the list of names: the row holds [start, end) */
  start: number
  end: number
  /** where the group this row belongs to starts, and how many it holds (for aria-posinset / aria-setsize) */
  groupStart: number
  groupSize: number
  top: number
  height: number
}

export type Row = HeadingRow | TileRow

export interface Layout {
  rows: readonly Row[]
  tiles: readonly TileRow[]
  height: number
}

const FIRST_SECTION = 48
const SECTION = 104
const CATEGORY = 64
const GAP = 4
/** A tile is its drawing plus padding, the space to the name and the name's line. Matches .lib-tile in library.css. */
const TILE_CHROME = 72

export function layoutRows(names: readonly string[], grouped: boolean, columns: number, size: number): Layout {
  const rows: Row[] = []
  const tiles: TileRow[] = []
  let height = 0

  const heading = (kind: HeadingRow['kind'], key: string, label: string, own: number, count = 0): void => {
    rows.push({ kind, key: `${kind}:${key}`, label, count, top: height, height: own })
    height += own
  }
  const group = (from: number, to: number): void => {
    for (let start = from; start < to; start += columns) {
      const row: TileRow = {
        kind: 'tiles',
        key: `tiles:${names[start]}`,
        start,
        end: Math.min(to, start + columns),
        groupStart: from,
        groupSize: to - from,
        top: height,
        height: size + TILE_CHROME + GAP,
      }
      rows.push(row)
      tiles.push(row)
      height += row.height
    }
  }

  if (!grouped) {
    group(0, names.length)
    return { rows, tiles, height }
  }

  // names arrive in library order, so a category is one run of them
  let section = ''
  for (let from = 0; from < names.length; ) {
    const id = vectorCategory(names[from] ?? '') ?? ''
    let to = from + 1
    while (to < names.length && vectorCategory(names[to] ?? '') === id) to++
    const category = categoryById(id)
    const of = category?.section ?? 'unfiled'
    if (of !== section) {
      section = of
      const label = SECTIONS.find((s) => s.id === of)?.label ?? 'Not in a category yet'
      heading('section', of, label, rows.length ? SECTION : FIRST_SECTION)
    }
    heading('category', id, category?.label ?? 'Unfiled', CATEGORY, to - from)
    group(from, to)
    from = to
  }
  return { rows, tiles, height }
}

/** The index of the last item whose `key` value is at or below `at` (0 if none is). The list is sorted by it. */
export function lastAtOrBelow<T>(list: readonly T[], at: number, key: (item: T) => number): number {
  let low = 0
  let high = list.length - 1
  while (low < high) {
    const mid = (low + high + 1) >> 1
    const item = list[mid]
    if (item !== undefined && key(item) <= at) low = mid
    else high = mid - 1
  }
  return low
}
