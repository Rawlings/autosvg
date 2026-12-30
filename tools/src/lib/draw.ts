// One call from compact specs to checked vectors. The first call draws a batch; later calls send only the icons that
// change. Each batch keeps its specs and pictures in a folder of its own, .cache/draw/<first name>/, so several agents can
// draw at once; the batch file is written from all the specs.
import { spawnSync } from 'node:child_process'
import { existsSync, mkdirSync, readdirSync, readFileSync, renameSync, rmSync, writeFileSync } from 'node:fs'
import { dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { listVectorFiles } from '@autosvg/vectors/disk'
import { root } from '../paths.ts'
import { type Bench, missing, type Report } from './bench.ts'
import { ANCHORS, relatives, shapesOf } from './references.ts'
import { batchPath, categorise, projectCheck, type SeedResult, seed } from './run.ts'
import { batchSource, blocks, type Compiled, compile } from './spec.ts'

const cache = fileURLToPath(new URL('.cache/draw/', root))
const folderOf = (id: string): string => `${cache}${id}/`
const draftFile = (id: string): string => `${folderOf(id)}draft.json`
const MARKER = '// Written from compact specs'
const biomeBin = fileURLToPath(new URL('node_modules/.bin/biome', root))
/** Below this difference a vector is a near copy of another one (see bench.ts). */
const LOOKALIKE = 0.08

/** Most icons in one batch file (NAMING.md). */
const PER_FILE = 25

interface Draft {
  /** the folder under .cache/draw/ this batch keeps its specs and pictures in */
  id: string
  /** the batch files this draft was written to */
  files: string[]
  icons: Record<string, string>
}

export interface Drawn {
  text: string
  /** the icons of this call, large, small, moving and in their state */
  image: Buffer | null
}

/** The saved drawing of a name, if there is one, in whatever category. */
const svgFile = (name: string): string | undefined => listVectorFiles().find((f) => f.name === name)?.path

/** A batch's draft, if its files are still the ones written here. */
function readDraft(id: string): Draft | undefined {
  if (!existsSync(draftFile(id))) return undefined
  let draft: Draft
  try {
    draft = JSON.parse(readFileSync(draftFile(id), 'utf8')) as Draft
  } catch {
    return undefined // another run is writing it this moment
  }
  const sources = (draft.files ?? []).map((file) => (existsSync(file) ? readFileSync(file, 'utf8') : ''))
  const ours = sources.length > 0 && sources.every((source) => source.startsWith(MARKER))
  return ours && Object.keys(draft.icons).every((name) => sources.join('').includes(name)) ? draft : undefined
}

/** The batch this call is about (one of its icons is named), or a new one. */
function openDraft(names: string[]): Draft {
  for (const id of existsSync(cache) ? readdirSync(cache) : []) {
    const draft = readDraft(id)
    if (draft && names.some((name) => name in draft.icons)) return draft
  }
  return { id: names[0] ?? 'batch', files: [], icons: {} }
}

/** One batch file per category (and per 25 icons of it), in the order the icons came. */
function batchFiles(compiled: Compiled[]): Map<string, Compiled[]> {
  const byCategory = Map.groupBy(compiled, (icon) => icon.category)
  const files = new Map<string, Compiled[]>()
  for (const [category, icons] of byCategory) {
    for (let at = 0; at < icons.length; at += PER_FILE) {
      const part = icons.slice(at, at + PER_FILE)
      files.set(batchPath(category, part[0]?.name ?? ''), part)
    }
  }
  return files
}

/** What is wrong with these vectors, one line each; nothing for one that passes. */
function faults(report: Report, names: string[], compiled: Compiled[]): Map<string, string[]> {
  const out = new Map<string, string[]>()
  for (const name of names) {
    const lines = [
      ...(report.vectors[name]?.issues ?? []),
      ...(report.pose.issues[name] ?? []).map((i) => `pose: ${i}`),
    ]
    const coverage = report.coverageMissing[name]
    const suspects = compiled.find((icon) => icon.name === name)?.fixed ?? []
    const which = suspects.length ? ` (likely shape ${suspects.join(', ')}: a path with arcs and straight edges)` : ''
    if (coverage) lines.push(`coverage: ${coverage}${which}`)
    const stale = report.recipeStale[name]
    if (stale) lines.push(`recipe out of sync: ${stale}`)
    const near = report.nearest[name]?.[0]
    if (near && near.diff < LOOKALIKE) lines.push(`looks like ${near.name} (${Math.round(near.diff * 100)}% different)`)
    out.set(name, lines)
  }
  return out
}

/** The browser checks of the icons sent, and the pictures: what was found, and the image to return. */
async function checkAndShow(
  sent: string[],
  draft: Draft,
  compiled: Compiled[],
  seeded: SeedResult,
  bench: () => Promise<Bench>,
): Promise<{ lines: string[]; image: Buffer | null }> {
  const lines: string[] = []
  let image: Buffer | null = null
  const b = await bench()
  await b.reload()
  const report = await b.check(sent)
  const found = faults(report, sent, compiled)
  const good: string[] = []
  for (const name of sent) {
    const own = [
      ...seeded.findings.filter((f) => f.name === name).map((f) => `${f.level} ${f.rule}: ${f.message}`),
      ...(found.get(name) ?? []),
    ]
    if (own.length === 0) good.push(name)
    else lines.push(`✗ ${name}`, ...[...new Set(own)].map((line) => `    ${line}`))
  }
  if (good.length) lines.push(`✓ ${good.join(', ')}`)
  lines.push(...report.perf.flagged.map((flag) => `✗ perf: ${flag}`))
  const shown = sent.filter((name) => !missing(report, name))
  const beside = [...ANCHORS, ...relatives(compiled)]
  if (shown.length) image = await b.draw(shown, 'compact', report.nearest, beside)

  // the whole batch with its names, for a critic
  writeFileSync(
    `${folderOf(draft.id)}review.png`,
    await b.draw(Object.keys(draft.icons), 'compact', report.nearest, beside),
  )

  // for a judge who must not know the names: every icon of the batch, numbered, in a random order
  const all = Object.keys(draft.icons).sort(() => Math.random() - 0.5)
  writeFileSync(`${folderOf(draft.id)}blind.png`, await b.draw(all, 'blind', {}))
  writeFileSync(
    `${folderOf(draft.id)}blind-key.json`,
    JSON.stringify(Object.fromEntries(all.map((name, i) => [i + 1, name]))),
  )
  return { lines, image }
}

/** A call with names and no shapes yet: show what to match before anything is drawn. */
async function lookFirst(heads: string[], bench: () => Promise<Bench>): Promise<Drawn> {
  const wanted = heads.map((head) => {
    const [, name = '', category = ''] = /^=\s*([a-z0-9-]+)\s*([a-z-]*)/.exec(head) ?? []
    return { name, category }
  })
  const names = [...ANCHORS, ...relatives(wanted)]
  const b = await bench()
  await b.reload()
  const lines = names.map((name) => `${name}: ${shapesOf(name)}`)
  return {
    text: ['Approved icons of the set. Match how they are built:', ...lines].join('\n'),
    image: await b.draw(names, 'refs', {}),
  }
}

export async function draw(spec: string, bench: () => Promise<Bench>): Promise<Drawn> {
  const started = Date.now()
  mkdirSync(cache, { recursive: true })
  const { icons, drop, stray } = blocks(spec)
  const blockList = [...icons.values()]
  if (blockList.length && !drop.length && blockList.every((block) => !block.includes('\n')))
    return lookFirst(blockList, bench)
  const draft = openDraft([...icons.keys(), ...drop])
  const lines: string[] = stray.map((line) => `✗ before the first "= name category" line: ${line}`)

  for (const name of drop) {
    if (!(name in draft.icons)) continue
    delete draft.icons[name]
    const saved = svgFile(name)
    if (saved) rmSync(saved)
    lines.push(`dropped ${name}`)
  }

  // a block replaces the one before only if it can be read, so a bad fix does not lose a good drawing
  const sent: string[] = []
  for (const [name, block] of icons) {
    if (!(name in draft.icons) && svgFile(name) !== undefined) {
      lines.push(`✗ ${name}: an icon of this name already exists, leave it out`)
      continue
    }
    try {
      compile(block)
      draft.icons[name] = block
      sent.push(name)
    } catch (error) {
      lines.push(`✗ ${name}: ${error instanceof Error ? error.message : String(error)}`)
    }
  }

  const compiled: Compiled[] = Object.values(draft.icons).map(compile)
  const files = batchFiles(compiled)
  // a file the icons have moved out of (dropped, or another category) goes
  for (const old of draft.files) if (!files.has(old)) rmSync(old, { force: true })
  draft.files = [...files.keys()]
  mkdirSync(folderOf(draft.id), { recursive: true })
  writeFileSync(draftFile(draft.id), JSON.stringify(draft))
  if (compiled.length === 0) return { text: lines.join('\n') || 'nothing to draw', image: null }
  // an icon that moved category takes its drawing with it: seed writes it in the new folder
  for (const icon of compiled) {
    const saved = svgFile(icon.name)
    if (saved && !dirname(saved).endsWith(`/${icon.category}`)) rmSync(saved)
  }
  for (const [file, icons] of files) {
    mkdirSync(dirname(file), { recursive: true })
    // formatted in memory and moved into place under a name no one imports, so a parallel run never reads half a file
    const source = batchSource(icons)
    const formatted = spawnSync(biomeBin, ['check', '--write', `--stdin-file-path=${file}`], {
      cwd: fileURLToPath(root),
      input: source,
      encoding: 'utf8',
    }).stdout
    writeFileSync(`${file}.part`, formatted || source)
    renameSync(`${file}.part`, file)
    lines.push(...(await categorise(file)).map((problem) => `✗ ${problem}`))
  }

  const seeded = await seed(compiled.map((icon) => icon.name))
  if (typeof seeded === 'string') return { text: [...lines, seeded].join('\n'), image: null }
  lines.push(...seeded.problems.map((problem) => `✗ ${problem}`))

  const look = () => checkAndShow(sent, draft, compiled, seeded, bench)
  const shownResult = sent.length ? await look().catch(look) : { lines: [], image: null }
  lines.push(...shownResult.lines)
  const image = shownResult.image

  // the whole-project checks are heavy; a large parallel run skips them and runs `pnpm check` once at the end
  if (!process.env['AUTOSVG_DRAW_QUICK']) {
    const checked = await projectCheck(
      draft.files,
      compiled.map((icon) => icon.name),
    )
    if (!checked.startsWith('✓')) lines.push(checked)
  }
  if (sent.length) lines.push(`review.png, blind.png and blind-key.json are in ${folderOf(draft.id)}`)
  lines.push(`${compiled.length} icons, ${((Date.now() - started) / 1000).toFixed(1)} s`)
  return { text: lines.join('\n'), image }
}
