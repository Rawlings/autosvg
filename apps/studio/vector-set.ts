// Tells the set plugin (@autosvg/vectors/vite) what it cannot read from the SVG files: which batch files draw which
// vectors, the other names of states, and the search words. Node only: this runs inside Vite.

import { vectorSet } from '@autosvg/vectors/vite'
import type { Plugin } from 'vite'

async function describe() {
  // imported here, not at the top: core registers every batch as it loads, and the config should not wait for that
  const { POSES } = await import('@autosvg/core')
  const { readBatches } = await import('@autosvg/core/batch-files')
  const batches = await readBatches()
  const aliases: Record<string, readonly [string, number]> = {}
  const tags: Record<string, string> = {}
  const addAliases = (poses: typeof POSES): void => {
    for (const [base, spec] of Object.entries(poses))
      for (const [alias, state] of Object.entries(spec.aliases ?? {}))
        aliases[alias] = [base, (spec.states ?? []).indexOf(state) + 1]
  }
  addAliases(POSES)
  for (const { batch } of batches) {
    addAliases(batch.poses) // a batch changed since core registered it is read again here
    Object.assign(tags, batch.tags)
  }
  return {
    batches: batches.map((b) => ({ path: b.path, names: Object.keys(b.batch.recipes) })),
    aliases,
    tags,
  }
}

export function vectorSetPlugin(): Plugin {
  const dir = process.env['AUTOSVG_VECTORS_DIR'] // the scale test serves a synthetic set from elsewhere
  return vectorSet({ describe, ...(dir ? { dir } : {}) })
}
