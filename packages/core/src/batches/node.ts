// Node: register every folder batch before anything reads the tables. Two batches drawing one name is a mistake.
import { registerBatch } from '../register.ts'
import { readBatches } from './files.ts'

const owner = new Map<string, string>()
for (const { path, batch } of await readBatches()) {
  for (const name of Object.keys(batch.recipes)) {
    const first = owner.get(name)
    if (first) throw new Error(`"${name}" has a recipe in both ${first} and ${path}`)
    owner.set(name, path)
  }
  registerBatch(batch)
}
