// What the Library knows about the whole set without loading a drawing: the search text of every name and the counts.
// Each is one pass over the names, made once and dropped only when the set changes (a save adds or replaces a vector).
import {
  categoryById,
  onVectorChange,
  vectorAliases,
  vectorCategory,
  vectorNames,
  vectorStates,
  vectorTags,
} from '@autosvg/vectors'
import { useSyncExternalStore } from 'react'
import { SEARCH_TERMS } from '../../data/search-terms.ts'

interface Index {
  names: readonly string[]
  withStates: number
  /** category id -> how many vectors it holds */
  counts: ReadonlyMap<string, number>
}

let version = 0
let index: Index | undefined
let haystacks: string[] | undefined
const listeners = new Set<() => void>()

onVectorChange(() => {
  version++
  index = undefined
  haystacks = undefined
  for (const listener of listeners) listener()
})

function subscribe(listener: () => void): () => void {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

function build(): Index {
  if (index) return index
  const names = [...vectorNames()]
  const counts = new Map<string, number>()
  let withStates = 0
  for (const name of names) {
    const category = vectorCategory(name) ?? ''
    counts.set(category, (counts.get(category) ?? 0) + 1)
    if (vectorStates(name).length) withStates++
  }
  index = { names, withStates, counts }
  return index
}

export function useVectorIndex(): Index {
  useSyncExternalStore(subscribe, () => version)
  return build()
}

/** Lowercase search text per name, in the order of `names`: name, state names, tags, search words, category. */
export function searchTexts(): readonly string[] {
  if (haystacks) return haystacks
  const aliases = new Map<string, string>()
  for (const [alias, [base]] of vectorAliases()) aliases.set(base, `${aliases.get(base) ?? ''}\n${alias}`)
  haystacks = build().names.map((name) =>
    [
      name,
      aliases.get(name) ?? '',
      vectorTags(name),
      SEARCH_TERMS[name] ?? '',
      categoryById(vectorCategory(name) ?? '')?.label ?? '',
    ]
      .join('\n')
      .toLowerCase(),
  )
  return haystacks
}

/** The names that match the search, the category filter (a category id, or `section-<id>`) and the industry, in library order. */
export function filterNames(
  names: readonly string[],
  query: string,
  category: string,
  within: ReadonlySet<string> | null = null,
): readonly string[] {
  const term = query.trim().toLowerCase()
  if (!term && !category && !within) return names
  const section = category.startsWith('section-') ? category.slice('section-'.length) : ''
  const texts = term ? searchTexts() : []
  return names.filter((name, i) => {
    if (within && !within.has(name)) return false
    if (term && !texts[i]?.includes(term)) return false
    if (!category) return true
    const own = vectorCategory(name) ?? ''
    return section ? categoryById(own)?.section === section : own === category
  })
}
