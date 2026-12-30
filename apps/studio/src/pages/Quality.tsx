import { bySection, vectorCategory, vectorNames } from '@autosvg/vectors'
import { useEffect, useMemo, useRef, useState } from 'react'
import { CHECKS, type CheckOutcome, type QualityCheck } from './quality/checks.tsx'

/** The scope that is not a category. */
const EVERYTHING = ''
/** The most findings put on the page. */
const SHOWN = 200

/** Thrown to drop a run nobody is waiting for any more. */
class Abandoned extends Error {}

const namesIn = (scope: string): readonly string[] =>
  scope === EVERYTHING ? vectorNames() : vectorNames().filter((n) => vectorCategory(n) === scope)

export default function Quality() {
  // the first category in library order
  const [scope, setScope] = useState(() => vectorCategory(vectorNames()[0] ?? '') ?? EVERYTHING)
  const [results, setResults] = useState<Record<string, CheckOutcome>>({})
  const [running, setRunning] = useState<string | null>(null)
  const [progress, setProgress] = useState('')
  const left = useRef(false)
  useEffect(() => {
    left.current = false
    return () => {
      left.current = true
    }
  }, [])

  const used = useMemo(() => new Set(vectorNames().map((n) => vectorCategory(n))), [])

  async function run(checks: readonly QualityCheck[]) {
    const names = namesIn(scope)
    const step = async (done: number): Promise<void> => {
      setProgress(`${done.toLocaleString('en')} of ${names.length.toLocaleString('en')}`)
      await new Promise((resolve) => setTimeout(resolve, 0))
      if (left.current) throw new Abandoned()
    }
    for (const check of checks) {
      if (left.current) return
      setRunning(check.id)
      setProgress('')
      try {
        const out = await check.run({ names, step })
        setResults((r) => ({ ...r, [check.id]: out }))
      } catch (e) {
        if (e instanceof Abandoned) return
        setResults((r) => ({
          ...r,
          [check.id]: {
            ok: false,
            summary: 'The check failed to run',
            details: [e instanceof Error ? e.message : String(e)],
          },
        }))
      }
    }
    setRunning(null)
  }

  const done = CHECKS.filter((c) => results[c.id])
  const failing = done.filter((c) => !results[c.id]?.ok).length

  return (
    <div className="page quality">
      <div className="page-head">
        <div>
          <h1>Quality</h1>
          <p className="lede">
            Checks that run against the real vectors in this page.
            {done.length ? ` ${done.length - failing} of ${done.length} run clean.` : ''}
          </p>
        </div>
        <div className="studio-actions">
          <select
            className="lib-category"
            aria-label="Vectors to check"
            value={scope}
            disabled={!!running}
            onChange={(e) => {
              setScope(e.target.value)
              setResults({}) // results are about the scope they ran on
            }}
          >
            {bySection().map((section) => (
              <optgroup key={section.id} label={section.label}>
                {section.categories
                  .filter((c) => used.has(c.id))
                  .map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.label}
                    </option>
                  ))}
              </optgroup>
            ))}
            <option value={EVERYTHING}>Everything</option>
          </select>
          <button type="button" className="btn primary" disabled={!!running} onClick={() => run(CHECKS)}>
            {running ? 'Running…' : 'Run all'}
          </button>
        </div>
      </div>

      <ul className="checklist">
        {CHECKS.map((c) => {
          const r = results[c.id]
          const findings = r ? [...new Set(r.details)] : []
          return (
            <li key={c.id} className="check-row" data-status={r ? (r.ok ? 'pass' : 'warn') : 'idle'}>
              <div className="check-main">
                <h2>{c.title}</h2>
                <p className="muted">{c.about}</p>
                {r && (
                  <p className="result">
                    <span className="dot" aria-hidden="true" />
                    {r.summary}
                  </p>
                )}
                {findings.length > 0 && (
                  <details>
                    <summary>
                      {findings.length.toLocaleString('en')} {findings.length === 1 ? 'finding' : 'findings'}
                    </summary>
                    <ul className="findings">
                      {findings.slice(0, SHOWN).map((d) => (
                        <li key={d}>{d}</li>
                      ))}
                      {findings.length > SHOWN && <li>and {(findings.length - SHOWN).toLocaleString('en')} more</li>}
                    </ul>
                  </details>
                )}
              </div>
              <button type="button" className="btn" disabled={!!running} onClick={() => run([c])}>
                {running === c.id ? progress || 'Running…' : r ? 'Run again' : 'Run'}
              </button>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
