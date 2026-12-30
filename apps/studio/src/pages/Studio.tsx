import { SPEC } from '@autosvg/core'
import { api, getSnapshot, setSourceText } from '@autosvg/engine'
import { ensureVectors, statesFor } from '@autosvg/runtime'
import { hasVector, vectorNames, vectorPosition } from '@autosvg/vectors'
import { useCallback, useEffect, useRef, useState } from 'react'
import { useChecks, useCopy, useEngine } from '../app/hooks.ts'
import { Link, useRouter } from '../app/router.tsx'
import { Canvas } from '../components/Canvas.tsx'
import { Checks } from '../components/Checks.tsx'
import { Glyph } from '../components/Glyph.tsx'
import { InlineSvg } from '../components/InlineSvg.tsx'

const STATUS_TEXT = { pass: 'All passing', warn: 'Warnings', fail: 'Failing' } as const

export default function Studio() {
  const snap = useEngine()
  const { path, navigate } = useRouter()
  const param = path.split('/')[2] || ''
  const known = hasVector(param)
  const states = statesFor(snap.name)
  const paramRef = useRef(param)
  paramRef.current = param

  const [grid, setGrid] = useState(true)
  const [guides, setGuides] = useState(true)
  const [copied, copy] = useCopy()
  const { svg, rows, status, info } = useChecks(snap)

  // the address names the vector: load it, and follow the engine if something else (an agent) loads another
  useEffect(() => {
    if (!known) {
      const current = getSnapshot().name
      const first = hasVector('layers') ? 'layers' : (vectorNames()[0] ?? '')
      navigate(`/studio/${hasVector(current) ? current : first}`, { replace: true })
      return
    }
    // fetch first, then load only if the address still says so: drawings can arrive out of order when stepping quickly
    ensureVectors([param])
      .then(() => {
        if (paramRef.current === param && getSnapshot().name !== param) return api.load(param)
        return undefined
      })
      // biome-ignore lint/suspicious/noConsole: a pack that did not load should be visible to the developer
      .catch((e: unknown) => console.warn(e instanceof Error ? e.message : e))
  }, [param, known, navigate])
  // only a change of the engine's vector moves the address: what was on the canvas before this page opened does not
  const seen = useRef(snap.name)
  useEffect(() => {
    if (snap.name === seen.current) return
    seen.current = snap.name
    if (snap.name && snap.name !== paramRef.current) navigate(`/studio/${snap.name}`, { replace: true })
  }, [snap.name, navigate])

  // stepping goes from the address, so two quick steps move two places even while a drawing is still on its way
  const go = useCallback(
    (d: number) => {
      const names = vectorNames()
      const next = names[(vectorPosition(param) + d + names.length) % names.length]
      if (next) navigate(`/studio/${next}`)
    },
    [param, navigate],
  )
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (/input|textarea|select/i.test(document.activeElement?.tagName ?? '') || e.metaKey || e.ctrlKey) return
      if (e.key === '[') go(-1)
      if (e.key === ']') go(1)
    }
    addEventListener('keydown', onKey)
    return () => removeEventListener('keydown', onKey)
  }, [go])

  return (
    <div className="page studio">
      <div className="studio-head">
        <nav className="crumbs" aria-label="Breadcrumb">
          <Link to={snap.name ? `/?vector=${snap.name}` : '/'}>Library</Link>
          <span aria-hidden="true">/</span>
          <h1>{snap.name || (known ? param : 'Untitled')}</h1>
        </nav>
        <div className="studio-actions">
          <div className="stepper">
            <button
              type="button"
              className="btn vector-btn"
              onClick={() => go(-1)}
              aria-label="Previous vector"
              title="Previous ( [ )"
            >
              <Chevron dir="left" />
            </button>
            <button
              type="button"
              className="btn vector-btn"
              onClick={() => go(1)}
              aria-label="Next vector"
              title="Next ( ] )"
            >
              <Chevron dir="right" />
            </button>
          </div>
          {snap.name && (
            <Link to={`/showcase?vector=${snap.name}`} className="btn">
              See it in 3D
            </Link>
          )}
          <button type="button" className="btn" onClick={() => copy(svg)}>
            {copied ? 'Copied' : 'Copy SVG'}
          </button>
          <button type="button" className="btn" onClick={() => api.clear()}>
            Clear
          </button>
        </div>
      </div>

      <div className="studio-body">
        <section aria-label="Canvas" className="studio-main">
          <Canvas markup={snap.markup} style={snap.style} grid={grid} guides={guides} />
          <div className="toolbar toolbar-center">
            <div className="seg" role="group" aria-label="Canvas overlays">
              <button type="button" aria-pressed={grid} onClick={() => setGrid(!grid)}>
                Grid
              </button>
              <button type="button" aria-pressed={guides} onClick={() => setGuides(!guides)}>
                Keylines
              </button>
            </div>
          </div>
        </section>

        <aside className="rail" aria-label="Inspector">
          <section>
            <h2>
              Checks
              {status && (
                <span className="pill" data-status={status}>
                  {STATUS_TEXT[status]}
                </span>
              )}
            </h2>
            <Checks rows={rows} info={info} />
          </section>

          <section>
            <h2>Sizes</h2>
            <ul className="sizes">
              {SPEC.previewSizes.map((px) => (
                <li key={px}>
                  <InlineSvg className="swatch" svg={svg} size={px} />
                  <span className="muted small">{px}</span>
                </li>
              ))}
            </ul>
          </section>

          {states.length > 0 && (
            <section>
              <h2>States</h2>
              <ul className="states">
                {['', ...states].map((st) => (
                  <li key={st || 'normal'}>
                    <Glyph name={snap.name} state={st} size={32} />
                    <span className="muted small">{st || 'normal'}</span>
                  </li>
                ))}
              </ul>
              <p className="muted small">
                The same vector in each state, drawn from the pose table. Names:{' '}
                {states.map((st) => `${snap.name}-${st}`).join(', ')}.
              </p>
            </section>
          )}

          {snap.name && known && <Usage name={snap.name} />}

          <section>
            <h2>Beside its neighbours</h2>
            <Neighbours name={snap.name} svg={svg} />
          </section>

          <details className="fold">
            <summary>SVG source</summary>
            <Source markup={snap.markup} />
          </details>
        </aside>
      </div>
    </div>
  )
}

/** The markup that uses this vector, with the state when it has one: what to paste into a page. */
function Usage({ name }: { name: string }) {
  const [copied, copy] = useCopy()
  const states = statesFor(name)
  const snippet = states.length
    ? `<autosvg name="${name}"></autosvg>\n<autosvg name="${name}" state="${states[0]}"></autosvg>`
    : `<autosvg name="${name}"></autosvg>`
  return (
    <section>
      <h2>Use</h2>
      <pre className="code">{snippet}</pre>
      <button type="button" className="btn" onClick={() => copy(snippet)}>
        {copied ? 'Copied' : 'Copy markup'}
      </button>
    </section>
  )
}

function Neighbours({ name, svg }: { name: string; svg: string }) {
  const at = vectorPosition(name)
  if (at < 0) return <p className="muted">Load a vector to compare it.</p>
  const names = vectorNames()
  const around = Array.from({ length: 7 }, (_, i) => names[(at + i - 3 + names.length) % names.length] ?? '')
  return (
    <ul className="context">
      {around.map((n) => (
        <li key={n} data-current={n === name}>
          {n === name ? <InlineSvg svg={svg} size={28} /> : <Glyph name={n} size={28} />}
        </li>
      ))}
    </ul>
  )
}

function Source({ markup }: { markup: string }) {
  const [draft, setDraft] = useState<string | null>(null) // while typing, show what was typed, not the engine's tidy version
  const [bad, setBad] = useState(false)
  return (
    <textarea
      className="source"
      spellCheck={false}
      aria-label="SVG source"
      aria-invalid={bad}
      value={draft ?? markup}
      onChange={(e) => {
        setDraft(e.target.value)
        try {
          setSourceText(e.target.value)
          setBad(false)
        } catch {
          setBad(true)
        }
      }}
      onBlur={() => {
        setDraft(null)
        setBad(false)
      }}
    />
  )
}

function Chevron({ dir }: { dir: 'left' | 'right' }) {
  return (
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
      <path d={dir === 'left' ? 'm14.5 6-6 6 6 6' : 'm9.5 6 6 6-6 6'} />
    </svg>
  )
}
