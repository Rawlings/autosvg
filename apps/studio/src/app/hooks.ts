import { DEFAULT_STYLE, type Style } from '@autosvg/core'
import {
  type CheckRow,
  canonical,
  getSnapshot,
  lintSVG,
  measureChecks,
  overall,
  type Snapshot,
  subscribe,
} from '@autosvg/engine'
import { ensureVectors, needsLoading, resolve } from '@autosvg/runtime'
import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react'

/** The engine's current state: drawing, current vector name, preview style, tile size. */
export const useEngine = (): Snapshot => useSyncExternalStore(subscribe, getSnapshot)

interface Measured {
  /** the drawing these rows are about */
  svg: string
  rows: CheckRow[]
  info: string
}

/** Spec checks for the drawing on the canvas: instant rule checks, then measured ones as they arrive. */
export function useChecks(snap: Snapshot) {
  const svg = useMemo(() => (snap.markup ? canonical(snap.markup, snap.style) : ''), [snap.markup, snap.style])
  const rules = useMemo(() => (svg ? lintSVG(svg) : []), [svg])
  const [measured, setMeasured] = useState<Measured>({ svg: '', rows: [], info: '' })

  useEffect(() => {
    if (!svg) return
    let stale = false
    measureChecks(svg, snap.name)
      .then((m) => {
        if (!stale) setMeasured({ svg, ...m })
      })
      .catch(() => {
        // a measurement that fails leaves the quick rule checks on screen
      })
    return () => {
      stale = true
    }
  }, [svg, snap.name])

  const rows: CheckRow[] = useMemo(
    () => [...rules, ...(svg && measured.svg === svg ? measured.rows : [])],
    [rules, measured, svg],
  )
  let status = rows.length ? overall(rules) : null
  if (status === 'pass' && rows.some((r) => r.status === 'warn')) status = 'warn'
  return { svg, rows, status, info: measured.svg === svg ? measured.info : '' }
}

/** Copy text; returns [copied, copy] where `copied` is true for a moment afterwards. */
export function useCopy(): [boolean, (text: string) => Promise<void>] {
  const [copied, setCopied] = useState(false)
  useEffect(() => {
    if (!copied) return
    const t = setTimeout(() => setCopied(false), 1400)
    return () => clearTimeout(t)
  }, [copied])
  return [
    copied,
    async (text: string) => {
      try {
        await navigator.clipboard.writeText(text)
        setCopied(true)
      } catch {
        /* clipboard unavailable: nothing to do */
      }
    },
  ]
}

type Shape = Pick<Style, 'radius' | 'curve'>

/** Settings away from the set's own: asking for them also fetches recipes and, with them, the poses of the newer vectors. */
export const WITH_POSE: Shape = { radius: 0, curve: 0 }

/** Fetches what these names need to be drawn at `params`; true once renderIcon and friends may be called for them. */
export function useVectorsReady(names: readonly string[], params: Shape = DEFAULT_STYLE): boolean {
  const [, setArrived] = useState(0)
  const ready = !names.some((n) => needsLoading(resolve(n)?.base ?? n, params))
  const key = names.join(' ')
  const { radius, curve } = params
  useEffect(() => {
    if (ready) return
    let live = true
    ensureVectors(key.split(' '), { radius, curve }).then(
      () => {
        if (live) setArrived((n) => n + 1)
      },
      // biome-ignore lint/suspicious/noConsole: a pack that did not load should be visible to the developer
      (e: unknown) => console.warn(e instanceof Error ? e.message : e),
    )
    return () => {
      live = false
    }
  }, [key, ready, radius, curve])
  return ready
}

/**
 * The latest of the names asked for that can be drawn: while the next one is on its way the previous one stays, so
 * stepping through the set never flashes an empty frame. `ready` is false until `name` itself has arrived.
 */
export function useLoadedName(name: string, params: Shape = DEFAULT_STYLE): [string | undefined, boolean] {
  const ready = useVectorsReady([name], params)
  const last = useRef<string | undefined>(undefined)
  if (ready) last.current = name
  return [last.current, ready]
}
