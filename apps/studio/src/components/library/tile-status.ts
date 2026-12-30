// The rule-check result of a vector as the current style draws it. Only tiles (and the detail) that are on the page ask,
// after a moment, so rows that fly past cost nothing; an answer is kept until the set changes.
import type { Status } from '@autosvg/checks'
import type { Style } from '@autosvg/core'
import { lintSVG, overall, renderIcon } from '@autosvg/engine'
import { ensureVectors } from '@autosvg/runtime'
import { onVectorChange } from '@autosvg/vectors'
import { useEffect, useState } from 'react'

const known = new Map<string, Status>()
onVectorChange(() => known.clear())

export function useStatus(name: string, style: Style): Status | undefined {
  const key = [name, style.stroke, style.cap, style.join, style.radius, style.curve].join('|')
  const [, setAnswers] = useState(0)

  useEffect(() => {
    if (known.has(key)) return
    let stale = false
    const timer = setTimeout(async () => {
      try {
        await ensureVectors([name], style)
        known.set(key, overall(lintSVG(renderIcon(name, style, { inline: true }))))
        if (!stale) setAnswers((n) => n + 1)
      } catch {
        // a drawing that did not load has no status; the next visit asks again
      }
    }, 200)
    return () => {
      stale = true
      clearTimeout(timer)
    }
  }, [key, name, style])

  return known.get(key)
}
