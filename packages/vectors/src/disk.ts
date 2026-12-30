// Reading the svg folder (Node only): the Node entry, the Vite plugin and the checks share it.
import { readdirSync, readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { categoryRank } from './categories.ts'
import { nameOfFile } from './registry.ts'

export interface VectorFile {
  name: string
  category: string
  path: string
}

export const svgDir = (): string => fileURLToPath(new URL('../svg/', import.meta.url))

/** Every `<category>/<name>.svg` under `dir`, in library order (section, category, name). */
export function listVectorFiles(dir: string = svgDir()): VectorFile[] {
  const files: VectorFile[] = []
  for (const folder of readdirSync(dir, { withFileTypes: true })) {
    if (!folder.isDirectory()) continue
    for (const file of readdirSync(`${dir}/${folder.name}`)) {
      if (!file.endsWith('.svg')) continue
      files.push({
        name: nameOfFile(file),
        category: folder.name,
        path: `${dir.replace(/\/$/, '')}/${folder.name}/${file}`,
      })
    }
  }
  return files.sort(
    (a, b) =>
      categoryRank(a.category) - categoryRank(b.category) ||
      a.category.localeCompare(b.category) ||
      (a.name < b.name ? -1 : a.name > b.name ? 1 : 0),
  )
}

export const readVector = (path: string): string => readFileSync(path, 'utf8').trim()

/** The state names a saved file declares on its root (`data-states="open off"`). */
export function statesInSvg(svg: string): string[] {
  const root = svg.slice(0, svg.indexOf('>'))
  return /\sdata-states="([^"]*)"/.exec(root)?.[1]?.split(' ').filter(Boolean) ?? []
}
