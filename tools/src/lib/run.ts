// The commands the drawing tools run: seed, format, the checks, and where a batch belongs.
import { execFile } from 'node:child_process'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { categoryById } from '@autosvg/vectors'
import { root } from '../paths.ts'

const toolsDir = fileURLToPath(new URL('tools/', root))

export const run = (command: string, args: string[]): Promise<{ stdout: string; stderr: string; failed: boolean }> =>
  new Promise((resolve) => {
    execFile(command, args, { cwd: toolsDir, maxBuffer: 16 * 1024 * 1024 }, (error, stdout, stderr) =>
      resolve({ stdout: String(stdout), stderr: String(stderr), failed: error !== null }),
    )
  })

export interface SeedResult {
  vectors: number
  created: number
  written: number
  changed: string[]
  findings: { name: string; level: string; rule: string; message: string }[]
  problems: string[]
}

/** Seed only the vectors at hand: rewriting and checking the whole set takes long once it is large. */
export async function seed(only: readonly string[] = []): Promise<SeedResult | string> {
  const scope = only.length ? ['--only', only.join(',')] : []
  const { stdout, stderr } = await run('node', ['src/seed-poses.ts', '--json', ...scope])
  try {
    return JSON.parse(stdout.trim().split('\n').pop() ?? '') as SeedResult
  } catch {
    return `seed failed:\n${(stderr || stdout).split('\n').slice(0, 30).join('\n')}`
  }
}

export const biome = (file: string) => run('../node_modules/.bin/biome', ['check', '--write', file])

/** Where the batch of this category that starts with `name` lives. */
export const batchPath = (category: string, name: string): string =>
  fileURLToPath(new URL(`packages/core/src/batches/${category}/${name}.ts`, root))

/** Where a batch belongs: batches/<category>/<its first vector>.ts, read from its `categories`. Or what is wrong. */
export function placeBatch(source: string): { file: string } | string {
  const block = /export const categories[^=]*=\s*\{([^}]*)\}/.exec(source)?.[1] ?? ''
  const pairs = [...block.matchAll(/['"]?([a-z0-9-]+)['"]?\s*:\s*['"]([a-z-]+)['"]/g)]
  const ids = new Set(pairs.map((p) => p[2] ?? ''))
  const [id = ''] = ids
  const name = pairs[0]?.[1]
  if (!name || ids.size !== 1 || !categoryById(id))
    return 'problem: a batch is one category; give `export const categories` with every vector in the same, known category'
  return { file: batchPath(id, name) }
}

async function load(file: string): Promise<{ categories?: Record<string, string>; recipes?: Record<string, unknown> }> {
  return await import(`${pathToFileURL(file).href}?t=${Date.now()}`)
}

/** Which of a batch's vectors have no usable category: seed cannot file a new one without it. */
export async function categorise(file: string): Promise<string[]> {
  let batch: Awaited<ReturnType<typeof load>>
  try {
    batch = await load(file)
  } catch (error) {
    return [`the batch file does not load: ${error instanceof Error ? error.message : String(error)}`]
  }
  const categories = batch.categories ?? {}
  return Object.keys(batch.recipes ?? {}).flatMap((name) => {
    const id = categories[name]
    if (!id) return [`${name}: not in the batch's \`categories\``]
    return categoryById(id) ? [] : [`${name}: unknown category '${id}'`]
  })
}

/** The vectors a batch file draws. */
export async function namesIn(file: string): Promise<string[]> {
  try {
    return Object.keys((await load(file)).recipes ?? {})
  } catch {
    return [] // categorise reports a file that does not load
  }
}

/**
 * The checks a batch can break, as one line when they pass: its own files, the types, its vectors against their recipes,
 * and the set's names and folders. `pnpm check` over everything is the gate before a commit, not after every attempt.
 */
export async function projectCheck(files: readonly string[], names: readonly string[]): Promise<string> {
  const steps: [string, string[]][] = [
    ['pnpm', ['-w', 'typecheck']],
    ['pnpm', ['-w', 'set:check']],
  ]
  if (files.length) steps.push(['../node_modules/.bin/biome', ['check', ...files]])
  if (names.length) steps.push(['node', ['src/seed-poses.ts', '--check', '--only', names.join(',')]])
  const results = await Promise.all(steps.map(([command, args]) => run(command, args)))
  const failed = results.filter((r) => r.failed)
  if (!failed.length) return '✓ checks (lint, types, names, seed)'
  const lines = failed.flatMap((r) => `${r.stderr}\n${r.stdout}`.split('\n').filter((line) => line.trim()))
  return `✗ checks:\n${lines.slice(0, 40).join('\n')}`
}
