// The rules that keep a very large set orderly (NAMING.md). Fails for:
//   a file outside a category folder, an unknown category, a name that breaks the naming rules, a name in two folders,
//   a name that is also a state of another vector (`bell-off` when `bell` has an `off` state), a plural beside its
//   singular, two byte-identical drawings, and a batch folder or batch file that does not follow the layout.

import { createHash } from 'node:crypto'
import { readdirSync, readFileSync } from 'node:fs'
import { basename } from 'node:path'
import { POSES } from '@autosvg/core'
import { readBatches } from '@autosvg/core/batch-files'
import { categoryById, INDUSTRIES, nameProblems } from '@autosvg/vectors'
import { listVectorFiles, svgDir } from '@autosvg/vectors/disk'

/** Most vectors in one batch file: more and a review, a diff and a merge stop being readable. */
const BATCH_LIMIT = 25

/** Pairs that look like a singular and a plural but are two things. */
const NOT_PLURALS = new Set(['glass glasses', 'braces brace', 'brackets bracket', 'user users'])

/** A vector that predates the rule: a file of its own and also another vector's alias. The file wins. Add nothing here. */
const BEFORE_THE_RULE = new Set(['alert-circle', 'info'])

const problems: string[] = []
const files = listVectorFiles()

for (const entry of readdirSync(svgDir(), { withFileTypes: true })) {
  if (entry.isDirectory()) {
    if (!categoryById(entry.name))
      problems.push(`svg/${entry.name}/: not a category (packages/vectors/src/categories.ts)`)
  } else if (entry.name.endsWith('.svg')) problems.push(`svg/${entry.name}: not in a category folder`)
}

const owner = new Map<string, string>()
const drawn = new Map<string, string>()
for (const file of files) {
  for (const problem of nameProblems(file.name)) problems.push(`${file.name}: name ${problem}`)
  const other = owner.get(file.name)
  if (other) problems.push(`${file.name}: in both ${other} and ${file.category}`)
  owner.set(file.name, file.category)
  const hash = createHash('sha1')
    .update(readFileSync(file.path, 'utf8').replace(/\sdata-[\w-]+="[^"]*"|\spathLength="[^"]*"/g, ''))
    .digest('hex')
  const twin = drawn.get(hash)
  if (twin) problems.push(`${file.name}: the same drawing as ${twin}`)
  drawn.set(hash, file.name)
}

for (const [base, spec] of Object.entries(POSES)) {
  const taken = [...(spec.states ?? []).map((s) => `${base}-${s}`), ...Object.keys(spec.aliases ?? {})]
  for (const name of taken)
    if (owner.has(name) && !BEFORE_THE_RULE.has(name))
      problems.push(`${name}: is also a state of ${base}; give the vector states instead`)
}

for (const name of owner.keys()) {
  for (const plural of [`${name}s`, `${name}es`]) {
    if (owner.has(plural) && !NOT_PLURALS.has(`${name} ${plural}`) && !NOT_PLURALS.has(`${plural} ${name}`))
      problems.push(`${plural}: a plural beside "${name}"; name the difference (NAMING.md)`)
  }
}

for (const { path, category, batch } of await readBatches()) {
  const where = `batches/${category}/${basename(path)}`
  if (!categoryById(category)) problems.push(`${where}: "${category}" is not a category`)
  const names = Object.keys(batch.recipes ?? {})
  if (!names.includes(basename(path, '.ts'))) problems.push(`${where}: name the file after one of its vectors`)
  if (names.length > BATCH_LIMIT) problems.push(`${where}: ${names.length} vectors, more than ${BATCH_LIMIT}`)
  for (const name of names) {
    const home = owner.get(name)
    if (home && home !== category) problems.push(`${name}: drawn in batches/${category}/ but filed in svg/${home}/`)
  }
}

for (const industry of INDUSTRIES) {
  for (const field of (await industry.load()).fields)
    for (const name of field.names)
      if (!owner.has(name))
        problems.push(`industries/${industry.id}: ${field.id} lists "${name}", which is not a vector`)
}

if (problems.length) {
  console.error(
    `set: ${problems.slice(0, 100).join('\n     ')}${problems.length > 100 ? `\n     … and ${problems.length - 100} more` : ''}`,
  )
  process.exit(1)
}
console.log(`${files.length} vectors, names and folders in order`)
