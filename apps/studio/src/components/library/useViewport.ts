// What part of an element the window shows, in the element's own coordinates, followed as the window scrolls.
import { type RefObject, useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'

export interface Viewport {
  top: number
  height: number
  /** the page is moving so fast that what is on screen now will be gone in a moment */
  flying: boolean
}

export function useViewport(element: RefObject<HTMLElement | null>, contentHeight: number): Viewport {
  const [view, setView] = useState<Viewport>({ top: 0, height: 0, flying: false })
  const last = useRef({ y: 0, at: 0 })
  const flying = useRef(false)

  const read = useCallback(() => {
    const el = element.current
    if (!el) return
    // whole steps of 64px: a scroll that changes no row costs no render
    const top = Math.floor(-el.getBoundingClientRect().top / 64) * 64
    const height = innerHeight
    setView((v) =>
      v.top === top && v.height === height && v.flying === flying.current ? v : { top, height, flying: flying.current },
    )
  }, [element])

  useEffect(() => {
    let frame = 0
    let settle: ReturnType<typeof setTimeout> | undefined
    const onScroll = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const at = performance.now()
        const moved = Math.abs(scrollY - last.current.y)
        // more than half a screen since the last frame we saw, a moment ago
        if (at - last.current.at < 100 && moved > innerHeight / 2) flying.current = true
        last.current = { y: scrollY, at }
        clearTimeout(settle)
        settle = setTimeout(() => {
          flying.current = false
          read()
        }, 120)
        read()
      })
    }
    addEventListener('scroll', onScroll, { passive: true })
    addEventListener('resize', onScroll)
    return () => {
      removeEventListener('scroll', onScroll)
      removeEventListener('resize', onScroll)
      cancelAnimationFrame(frame)
      clearTimeout(settle)
    }
  }, [read])

  // a new list or column count changes what is under the window without a scroll
  // biome-ignore lint/correctness/useExhaustiveDependencies: contentHeight is the signal to read again
  useLayoutEffect(read, [read, contentHeight])

  return view
}
