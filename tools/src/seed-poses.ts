// Writes every vector file with its pose data baked in, and creates files for new recipe vectors.
//
//   pnpm seed                   write the files
//   pnpm seed:check             only report (exit 1 if anything is wrong or out of date)
//   pnpm seed --only a,b        just these vectors (what to use while drawing: the whole set takes long at scale)
//
// Sources: a vector with a recipe is drawn from its recipe at default settings; a vector without one keeps the
// geometry of its saved file. Either way the pose data comes from the pose tables, and the result is checked against the
// expected shape count so a wrong part index cannot slip through. A file lives at svg/<category>/<name>.svg; a new one
// goes in the folder of its batch (batches/<category>/) or in the category its batch names in `categories`.
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { quickCheck } from '@autosvg/checks/quick'
import { baseShapes, DEFAULT_STYLE, POSES, poseRootAttrs, RECIPES, splitTop, withPose } from '@autosvg/core'
import { readBatches } from '@autosvg/core/batch-files'
import { categoryById } from '@autosvg/vectors'
import { listVectorFiles, svgDir } from '@autosvg/vectors/disk'
import { root } from './paths.ts'

const check = process.argv.includes('--check')
/** `--json` prints one JSON object instead of text: what the MCP server reads. */
const asJson = process.argv.includes('--json')
const onlyAt = process.argv.indexOf('--only')
const only = onlyAt < 0 ? undefined : new Set((process.argv[onlyAt + 1] ?? '').split(',').filter(Boolean))
const say = (text: string): void => {
  if (!asJson) console.log(text)
}
const findings: { name: string; level: string; rule: string; message: string }[] = []
const problems: string[] = []

const innerOf = (svg: string): string =>
  svg
    .replace(/^[\s\S]*?<svg\b[^>]*>/, '')
    .replace(/<\/svg>\s*$/, '')
    .trim()
const ROOT = `xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${DEFAULT_STYLE.stroke}" stroke-linecap="${DEFAULT_STYLE.cap}" stroke-linejoin="${DEFAULT_STYLE.join}"`

const paths = new Map(listVectorFiles().map((f) => [f.name, f.path]))

/** Which category a batch puts each of its vectors in. */
async function newHomes(): Promise<Map<string, string>> {
  const homes = new Map<string, string>()
  for (const { category, batch } of await readBatches())
    for (const name of Object.keys(batch.recipes)) homes.set(name, category)
  // numbered batches say it in `categories`
  const numbered = new URL('packages/core/src/batches/', root)
  for (const file of readdirSync(numbered).filter((f) => /^batch-\d+\.ts$/.test(f))) {
    const { categories = {} } = (await import(new URL(file, numbered).href)) as { categories?: Record<string, string> }
    for (const [name, category] of Object.entries(categories)) homes.set(name, category)
  }
  return homes
}

const homes = await newHomes()
const names = [...new Set([...paths.keys(), ...Object.keys(RECIPES)])].sort().filter((n) => !only || only.has(n))
for (const name of only ?? []) if (!names.includes(name)) problems.push(`${name}: no file and no recipe`)

/** Vectors whose file was just written: they get the quick geometry check straight away. */
const changed: { name: string; base: string }[] = []
let written = 0
let created = 0
let unchanged = 0

for (const name of names) {
  let file = paths.get(name)
  const recipe = RECIPES[name]
  if (!recipe && file === undefined) continue
  const base = recipe ? recipe({ r: 1, c: 0 }).join('\n') : innerOf(readFileSync(file as string, 'utf8'))
  const spec = POSES[name]
  if (!spec) {
    problems.push(`${name}: no pose in the pose table`)
    continue
  }
  const count = baseShapes(base).length // a vector's own shapes, without any off-state strokes
  if (count !== spec.n && count !== spec.split?.from) {
    problems.push(
      `${name}: pose table expects ${spec.split ? `${spec.split.from} (before the split) or ` : ''}${spec.n} shapes but the vector has ${count}`,
    )
    continue
  }
  const posed = splitTop(withPose(name, base))
  const own = spec.group ? spec.n - (spec.group.at?.length ?? spec.n) + 1 : spec.n // a group around some or all of the shapes counts as one
  const expected = own + (spec.add?.length ?? 0)
  if (posed.length !== expected) {
    problems.push(
      `${name}: pose table expects ${expected} shapes (${spec.n} plus state-only strokes) after any split but got ${posed.length}`,
    )
    continue
  }
  const body = posed.map((el) => `  ${el.replace(/\n/g, '\n  ')}`).join('\n')
  const svg = `<svg ${ROOT}${poseRootAttrs(name)}>\n${body}\n</svg>\n`
  const exists = file !== undefined && existsSync(file)
  if (file !== undefined && exists && readFileSync(file, 'utf8') === svg) {
    unchanged++
    continue
  }
  if (check) {
    problems.push(`${name}: ${exists ? 'file is out of date' : 'file is missing'}`)
    continue
  }
  if (file === undefined) {
    const home = homes.get(name)
    if (!home || !categoryById(home)) {
      problems.push(`${name}: new vector with no category (put its batch in batches/<category>/)`)
      continue
    }
    mkdirSync(`${svgDir()}${home}`, { recursive: true })
    file = `${svgDir()}${home}/${name}.svg`
    created++
  } else written++
  writeFileSync(file, svg)
  changed.push({ name, base })
}

// a quick look at what was just written, before any browser: bounds, centring, grid, gaps, loose ends
for (const { name, base } of changed) {
  for (const finding of quickCheck(base, name)) {
    findings.push({ name, ...finding })
    say(`  ${name}: ${finding.level} ${finding.rule}: ${finding.message}`)
    if (finding.level === 'fail') problems.push(`${name}: ${finding.message}`)
  }
}

if (!only) {
  const known = new Set(names)
  for (const name of Object.keys(POSES)) if (!known.has(name)) problems.push(`${name}: pose entry has no vector`)
}

say(`${names.length} vectors: ${created} created, ${written} rewritten, ${unchanged} already current`)
if (asJson) {
  console.log(
    JSON.stringify({
      vectors: names.length,
      created,
      written,
      unchanged,
      changed: changed.map((c) => c.name),
      findings,
      problems,
    }),
  )
  process.exit(problems.length ? 1 : 0)
}
if (problems.length) {
  say(`\nProblems:\n  ${problems.join('\n  ')}`)
  process.exit(1)
}
