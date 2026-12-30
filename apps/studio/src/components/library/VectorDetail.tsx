// The selected vector: its player, facts and ways on. A side column on a wide screen, a bottom sheet on a narrow one.
import { DEFAULT_STYLE, POSES, RECIPES, type Style } from '@autosvg/core'
import { renderIcon } from '@autosvg/engine'
import { ensureVectors, statesFor } from '@autosvg/runtime'
import { getVector } from '@autosvg/vectors'
import { useEffect, useState } from 'react'
import { useCopy } from '../../app/hooks.ts'
import { Link } from '../../app/router.tsx'
import { Player } from '../../pages/motion/Player.tsx'
import { useStatus } from './tile-status.ts'

/** True once the vector's drawing, recipe and pose are here: POSES and RECIPES only hold it after that. */
function useLoaded(name: string): boolean {
  const [loaded, setLoaded] = useState('')
  useEffect(() => {
    let stale = false
    ensureVectors([name], { radius: 0, curve: 0 }).then(
      () => {
        if (!stale) setLoaded(name)
      },
      () => {
        // it did not load: the panel keeps its head, and selecting again retries
      },
    )
    return () => {
      stale = true
    }
  }, [name])
  return loaded === name
}

export function VectorDetail({ name, style, onClose }: { name: string; style: Style; onClose: () => void }) {
  const loaded = useLoaded(name)
  return (
    <section className="detail">
      <div className="detail-head">
        <h2>{name}</h2>
        <button type="button" className="text-btn detail-close" onClick={onClose} aria-label="Close details">
          Close
        </button>
      </div>
      {loaded ? <DetailBody name={name} style={style} /> : <div className="detail-stage tall" />}
    </section>
  )
}

function DetailBody({ name, style }: { name: string; style: Style }) {
  const [copied, copy] = useCopy()
  const [stop, setStop] = useState(0) // the state the player has the vector in; 0 is its normal look
  const status = useStatus(name, style)
  const states = statesFor(name)
  const state = states[stop - 1] ?? ''
  return (
    <div className="detail-body">
      <Player name={name} onStop={setStop} />
      <dl className="facts">
        <div>
          <dt>Checks</dt>
          <dd data-status={status}>
            {status === 'pass' ? 'Passing' : status === 'warn' ? 'Warnings' : status === 'fail' ? 'Failing' : ''}
          </dd>
        </div>
        <div>
          <dt>Shape</dt>
          <dd>{RECIPES[name] ? 'Follows radius and curve' : 'Fixed geometry'}</dd>
        </div>
        {states.length > 0 && (
          <div>
            <dt>States</dt>
            <dd>{states.join(', ')}</dd>
          </div>
        )}
        <div>
          <dt>Motion</dt>
          <dd>{POSES[name]?.labels[0] || 'None'}</dd>
        </div>
      </dl>
      <div className="actions">
        <Link to={`/showcase?vector=${name}`} className="btn primary">
          See it in 3D
        </Link>
        <Link to={`/studio/${name}`} className="btn">
          Studio
        </Link>
        <button
          type="button"
          className="btn"
          onClick={() =>
            copy(state ? renderIcon(`${name}-${state}`, DEFAULT_STYLE, { inline: true }) : (getVector(name)?.svg ?? ''))
          }
        >
          {copied ? 'Copied' : 'Copy SVG'}
        </button>
      </div>
    </div>
  )
}
