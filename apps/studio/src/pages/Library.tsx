import { api } from '@autosvg/engine'
import { bySection, hasVector, INDUSTRIES } from '@autosvg/vectors'
import { useDeferredValue, useEffect, useMemo, useRef, useState } from 'react'
import { useEngine } from '../app/hooks.ts'
import { useRouter } from '../app/router.tsx'
import { useIndustry } from '../components/library/useIndustry.ts'
import { VectorDetail } from '../components/library/VectorDetail.tsx'
import { type GridHandle, VectorGrid } from '../components/library/VectorGrid.tsx'
import { filterNames, searchTexts, useVectorIndex } from '../components/library/vector-index.ts'

interface Filter {
  category: string
  industry: string
  field: string
}

/** The Library's address: the search, the filters and the selected vector all survive a reload. */
function address(q: string, filter: Filter, vector: string | null): string {
  const query = new URLSearchParams()
  if (q) query.set('q', q)
  if (filter.category) query.set('category', filter.category)
  if (filter.industry) query.set('industry', filter.industry)
  if (filter.field) query.set('field', filter.field)
  if (vector) query.set('vector', vector)
  const search = query.toString()
  return search ? `/?${search}` : '/'
}

export default function Library() {
  const snap = useEngine()
  const { params, navigate } = useRouter()
  const selected = params.get('vector')
  const category = params.get('category') ?? ''
  const industry = params.get('industry') ?? ''
  const field = params.get('field') ?? ''
  const filter = useMemo(() => ({ category, industry, field }), [category, industry, field])
  const { fields, within, loading } = useIndustry(industry, field)
  const urlQuery = params.get('q') ?? ''
  const search = useRef<HTMLInputElement>(null)
  const grid = useRef<GridHandle>(null)
  const { names, withStates, counts } = useVectorIndex()

  // the box answers at once; the address follows a moment later (and leads when it changes from elsewhere)
  const [q, setQ] = useState(urlQuery)
  const written = useRef(urlQuery)
  useEffect(() => {
    if (urlQuery === written.current) return
    written.current = urlQuery
    setQ(urlQuery)
  }, [urlQuery])
  useEffect(() => {
    if (q === written.current) return
    const timer = setTimeout(() => {
      written.current = q
      navigate(address(q, filter, selected), { replace: true })
    }, 250)
    return () => clearTimeout(timer)
  }, [q, filter, selected, navigate])

  // the search text of the whole set is made once, when the page has nothing better to do
  useEffect(() => {
    if (!('requestIdleCallback' in window)) {
      const timer = setTimeout(searchTexts, 500)
      return () => clearTimeout(timer)
    }
    const idle = requestIdleCallback(() => searchTexts())
    return () => cancelIdleCallback(idle)
  }, [])

  const term = useDeferredValue(q)
  const style = useDeferredValue(snap.style)
  const shown = useMemo(() => filterNames(names, term, category, within), [names, term, category, within])

  const select = (name: string | null) => navigate(address(q, filter, name), { replace: true })
  const close = () => {
    if (selected) grid.current?.focus(selected)
    select(null)
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const at = document.activeElement
      const typing = /input|textarea|select/i.test(at?.tagName ?? '')
      if (e.key === '/' && !typing) {
        e.preventDefault()
        search.current?.focus()
      } else if (e.key === 'Escape' && !e.defaultPrevented) {
        if (typing && at instanceof HTMLElement) at.blur()
        else if (selected && !document.querySelector('.look-panel')) close()
      }
    }
    addEventListener('keydown', onKey)
    return () => removeEventListener('keydown', onKey)
  })

  const sections = useMemo(
    () =>
      bySection()
        .map((s) => ({ ...s, categories: s.categories.filter((c) => counts.get(c.id)) }))
        .filter((s) => s.categories.length),
    [counts],
  )

  return (
    <div className="page library" data-detail={selected && hasVector(selected) ? 'open' : undefined}>
      <div className="page-head">
        <div>
          <h1>Vectors</h1>
          <p className="lede">
            {names.length.toLocaleString('en')} vectors, {withStates.toLocaleString('en')} with states
          </p>
        </div>
      </div>

      <div className="library-body">
        <section aria-label="Vector grid" className="lib-main">
          <div className="lib-toolbar">
            <label className="search">
              <svg
                viewBox="0 0 24 24"
                width="18"
                height="18"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="11" cy="11" r="6.5" />
                <path d="m20 20-4.2-4.2" />
              </svg>
              <input
                ref={search}
                type="search"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search vectors"
                aria-label="Search vectors"
              />
              {/* biome-ignore lint/a11y/noAriaHiddenOnFocusable: a <kbd> is not focusable; this is a decorative key hint */}
              <kbd aria-hidden="true">/</kbd>
            </label>
            <select
              className="lib-category"
              aria-label="Category"
              value={category}
              onChange={(e) => {
                written.current = q
                navigate(address(q, { ...filter, category: e.target.value }, selected), { replace: true })
              }}
            >
              <option value="">All categories</option>
              {sections.map((s) => (
                <optgroup key={s.id} label={s.label}>
                  <option value={`section-${s.id}`}>All {s.label.toLowerCase()}</option>
                  {s.categories.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.label}
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>
            <select
              className="lib-category"
              aria-label="Industry"
              value={industry}
              onChange={(e) => {
                written.current = q
                navigate(address(q, { ...filter, industry: e.target.value, field: '' }, selected), { replace: true })
              }}
            >
              <option value="">All industries</option>
              {INDUSTRIES.map((i) => (
                <option key={i.id} value={i.id}>
                  {i.label}
                </option>
              ))}
            </select>
            {fields.length > 0 && (
              <select
                className="lib-category"
                aria-label="Field"
                value={field}
                onChange={(e) => {
                  written.current = q
                  navigate(address(q, { ...filter, field: e.target.value }, selected), { replace: true })
                }}
              >
                <option value="">All fields</option>
                {fields.map((f) => (
                  <option key={f.id} value={f.id}>
                    {f.label}
                  </option>
                ))}
              </select>
            )}
            <label className="inline-field lib-size">
              <span>Size</span>
              <input
                type="range"
                min="16"
                max="64"
                step="4"
                value={snap.tile}
                onChange={(e) => api.setTileSize(+e.target.value)}
                aria-label="Vector size"
              />
            </label>
          </div>

          <VectorGrid
            ref={grid}
            names={shown}
            grouped={!term.trim()}
            size={snap.tile}
            style={style}
            selected={selected}
            onSelect={(name) => select(selected === name ? null : name)}
            onOpen={(name) => navigate(`/showcase?vector=${name}`)}
          />
          {!shown.length && !loading && (
            <p className="empty">{term ? `No vectors match “${term}”.` : 'No vectors here.'}</p>
          )}
        </section>

        <aside className="lib-detail" aria-label="Details">
          {selected && hasVector(selected) && (
            <VectorDetail key={selected} name={selected} style={style} onClose={close} />
          )}
        </aside>
      </div>
    </div>
  )
}
