// Node only: the folder batches on disk (batches/<category>/<first-name>.ts) and what the app needs to know about them.
import { readdirSync, statSync } from 'node:fs'
import { fileURLToPath, pathToFileURL } from 'node:url'
import type { Batch } from '../register.ts'

export interface BatchFile {
  path: string
  /** the folder: the category of every vector the batch draws */
  category: string
}

const root = fileURLToPath(new URL('./', import.meta.url))

export function batchFiles(): BatchFile[] {
  return readdirSync(root, { withFileTypes: true })
    .filter((folder) => folder.isDirectory())
    .flatMap((folder) =>
      readdirSync(`${root}${folder.name}`)
        .filter((file) => file.endsWith('.ts'))
        .sort()
        .map((file) => ({ path: `${root}${folder.name}/${file}`, category: folder.name })),
    )
}

/** Import every folder batch. A file that changed since it was last imported is read again. */
export async function readBatches(): Promise<(BatchFile & { batch: Batch })[]> {
  return Promise.all(
    batchFiles().map(async (file) => ({
      ...file,
      batch: (await import(`${pathToFileURL(file.path).href}?t=${statSync(file.path).mtimeMs}`)) as Batch,
    })),
  )
}
