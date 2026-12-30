// The set as a grid that only holds what is on screen, plus a screen above and below, however many vectors there are.
// Arrow keys move between tiles (one tab stop); the row with that tile stays in the page so focus is never lost.
import type { Style } from '@autosvg/core'
import { getVector } from '@autosvg/vectors'
import {
  type KeyboardEvent,
  type Ref,
  useEffect,
  useImperativeHandle,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from 'react'
import { cssVars } from '../../lib/css.ts'
import { Glyph } from '../Glyph.tsx'
import { type Layout, lastAtOrBelow, layoutRows, type TileRow } from './rows.ts'
import { useStatus } from './tile-status.ts'
import { useViewport } from './useViewport.ts'

export interface GridHandle {
  /** move focus back to this vector's tile without scrolling */
  focus: (name: string) => void
}

interface GridProps {
  names: readonly string[]
  /** show section and category headings (the names are then in library order) */
  grouped: boolean
  /** tile drawing size in pixels */
  size: number
  style: Style
  selected: string | null
  onSelect: (name: string) => void
  onOpen: (name: string) => void
  ref?: Ref<GridHandle>
}

/** As many columns as fit, never narrower than the drawing and a readable name. */
function columnsFor(width: number, size: number): number {
  const min = size + (width < 560 ? 40 : 64)
  return Math.max(1, Math.floor((width + 4) / (min + 4)))
}

const rowOf = (layout: Layout, index: number): TileRow | undefined =>
  layout.tiles[lastAtOrBelow(layout.tiles, index, (r) => r.start)]

export function VectorGrid({ names, grouped, size, style, selected, onSelect, onOpen, ref }: GridProps) {
  const box = useRef<HTMLDivElement>(null)
  const [width, setWidth] = useState(0)
  const [active, setActive] = useState(selected) // the tile the arrow keys are on
  const pending = useRef<string | null>(null) // a tile to focus once it is in the page

  useLayoutEffect(() => {
    const el = box.current
    if (!el) return
    setWidth(el.clientWidth)
    const observer = new ResizeObserver(() => {
      // other column counts remount the rows: take focus along
      if (el.contains(document.activeElement))
        pending.current = document.activeElement?.getAttribute('data-name') ?? null
      setWidth(el.clientWidth)
    })
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const columns = columnsFor(width, size)
  const layout = useMemo(
    () => layoutRows(width ? names : [], grouped, columns, size),
    [names, grouped, columns, size, width],
  )
  const view = useViewport(box, layout.height)

  /** Scroll so a tile is in the clear: under the header, and above the detail sheet on a small screen. */
  const reveal = (index: number, where: 'nearest' | 'center'): void => {
    const row = rowOf(layout, index)
    if (!row || !box.current) return
    const header = document.querySelector<HTMLElement>('.topbar')?.offsetHeight ?? 0
    const sheet = document.querySelector<HTMLElement>('.lib-detail')
    // the sheet may still be filling, so count the most it can cover (its max-height)
    const style = sheet?.firstChild ? getComputedStyle(sheet) : undefined
    const covered = style?.position === 'fixed' ? Number.parseFloat(style.maxHeight) || 0 : 0
    const free = innerHeight - header - covered
    const top = box.current.getBoundingClientRect().top + row.top
    if (where === 'center') scrollBy(0, top - header - Math.max(0, (free - row.height) / 2))
    else if (top < header) scrollBy(0, top - header)
    else if (top + row.height > innerHeight - covered) scrollBy(0, top + row.height - innerHeight + covered)
  }

  // a change of columns or size keeps the first vector on screen where it was
  const before = useRef({ layout, names })
  useLayoutEffect(() => {
    const old = before.current
    before.current = { layout, names }
    const el = box.current
    if (!el || old.names !== names || old.layout === layout) return
    const above = -el.getBoundingClientRect().top + 64
    if (above <= 0) return
    const row = old.layout.tiles[lastAtOrBelow(old.layout.tiles, above, (r) => r.top)]
    const now = row && rowOf(layout, row.start)
    if (row && now && now.top !== row.top) scrollBy(0, now.top - row.top)
  }, [layout, names])

  // a link to a vector (/?vector=x) scrolls it into view, once, after the page has settled at the top
  const linked = useRef(selected)
  useEffect(() => {
    if (!layout.height || !linked.current) return
    const frame = requestAnimationFrame(() => {
      const at = names.indexOf(linked.current ?? '')
      linked.current = null
      if (at >= 0) reveal(at, 'center')
    })
    return () => cancelAnimationFrame(frame)
  })

  useLayoutEffect(() => {
    if (!pending.current) return
    const tile = box.current?.querySelector<HTMLElement>(`[data-name="${CSS.escape(pending.current)}"]`)
    if (!tile) return
    pending.current = null
    tile.focus({ preventScroll: true })
  })

  const activeIndex = useMemo(() => (active ? names.indexOf(active) : -1), [names, active])

  const [, rerender] = useState(0)
  useImperativeHandle(ref, () => ({
    focus: (name) => {
      setActive(name)
      pending.current = name
      rerender((n) => n + 1)
    },
  }))

  // the rows to hold: the screen and one more on each side, and the row the keyboard is on
  const from = lastAtOrBelow(layout.rows, view.top - view.height, (r) => r.top)
  const to = lastAtOrBelow(layout.rows, view.top + 2 * view.height, (r) => r.top)
  const shown = layout.rows.slice(from, to + 1)
  const firstSeen = layout.tiles[lastAtOrBelow(layout.tiles, view.top + 64, (r) => r.top)]
  const activeRow = activeIndex >= 0 ? rowOf(layout, activeIndex) : undefined
  // the one tab stop: the keyboard's tile while it is near, else the first tile on screen
  const near = activeRow && activeRow.top + activeRow.height > view.top && activeRow.top < view.top + view.height
  const tabStop = near ? activeIndex : (firstSeen?.start ?? 0)
  if (activeRow && !shown.includes(activeRow)) {
    if (activeRow.top < (shown[0]?.top ?? 0)) shown.unshift(activeRow)
    else shown.push(activeRow)
  }

  const move = (e: KeyboardEvent, index: number): void => {
    if (e.altKey || e.metaKey) return
    const at = lastAtOrBelow(layout.tiles, index, (r) => r.start)
    const row = layout.tiles[at]
    if (!row) return
    const vertical = (step: number): number => {
      const next = layout.tiles[Math.min(layout.tiles.length - 1, Math.max(0, at + step))]
      return next && next !== row ? Math.min(next.end - 1, next.start + index - row.start) : index
    }
    const page = Math.max(1, Math.floor(view.height / row.height) - 1)
    const target = (): number | undefined => {
      switch (e.key) {
        case 'ArrowLeft':
          return index - 1
        case 'ArrowRight':
          return index + 1
        case 'ArrowUp':
          return vertical(-1)
        case 'ArrowDown':
          return vertical(1)
        case 'PageUp':
          return vertical(-page)
        case 'PageDown':
          return vertical(page)
        case 'Home':
          return e.ctrlKey ? 0 : row.start
        case 'End':
          return e.ctrlKey ? names.length - 1 : row.end - 1
        default:
          return undefined
      }
    }
    const wanted = target()
    if (wanted === undefined) return
    e.preventDefault()
    const next = Math.min(names.length - 1, Math.max(0, wanted))
    const name = names[next]
    if (!name) return
    setActive(name)
    pending.current = name
    reveal(next, 'nearest')
  }

  return (
    <div
      className="lib-grid"
      ref={box}
      style={{ height: layout.height, ...cssVars({ '--tile': `${size}px`, '--columns': columns }) }}
    >
      {shown.map((row) => {
        const at = { top: row.top, height: row.height }
        if (row.kind !== 'tiles')
          return (
            <div
              key={row.key}
              className={row.kind === 'section' ? 'lib-row lib-section-row' : 'lib-row lib-cat-row'}
              style={at}
            >
              {row.kind === 'section' ? (
                <h2 className="lib-section-head">{row.label}</h2>
              ) : (
                <h3 className="lib-cat-head">
                  {row.label} <span>{row.count}</span>
                </h3>
              )}
            </div>
          )
        return (
          <ul key={row.key} className="lib-row lib-tiles" style={at}>
            {names.slice(row.start, row.end).map((name, i) => {
              const index = row.start + i
              return (
                <li key={name} aria-posinset={index - row.groupStart + 1} aria-setsize={row.groupSize}>
                  <Tile
                    name={name}
                    size={size}
                    style={style}
                    selected={selected === name}
                    tabbable={index === tabStop}
                    waiting={view.flying && !getVector(name)}
                    onFocus={() => setActive(name)}
                    onClick={() => {
                      setActive(name)
                      onSelect(name)
                    }}
                    onDoubleClick={() => onOpen(name)}
                    onKeyDown={(e) => move(e, index)}
                  />
                </li>
              )
            })}
          </ul>
        )
      })}
    </div>
  )
}

interface TileProps {
  name: string
  size: number
  style: Style
  selected: boolean
  tabbable: boolean
  /** hold the drawing back: the tile is flying past and its pack is not here */
  waiting: boolean
  onFocus: () => void
  onClick: () => void
  onDoubleClick: () => void
  onKeyDown: (e: KeyboardEvent) => void
}

function Tile({ name, size, style, selected, tabbable, waiting, ...on }: TileProps) {
  const status = useStatus(name, style)
  const flagged = status && status !== 'pass'
  return (
    <button
      type="button"
      className="lib-tile"
      data-name={name}
      data-status={status}
      aria-pressed={selected}
      tabIndex={tabbable ? 0 : -1}
      title={flagged ? `${name}: ${status}` : name}
      {...on}
    >
      <span className="lib-art" data-waiting={waiting || undefined}>
        {!waiting && <Glyph name={name} size={size} />}
      </span>
      <span className="lib-name">{name}</span>
    </button>
  )
}
