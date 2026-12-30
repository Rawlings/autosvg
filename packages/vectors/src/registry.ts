/** One vector of the set. */
export interface VectorSource {
  /** The file name without `.svg`: `bell`, `arrow`. (`arrow-left` is the arrow in a state, not a file.) */
  readonly name: string
  /** The saved file, trimmed. */
  readonly svg: string
}

/** What is known about a vector without loading its drawing. */
export interface VectorEntry {
  readonly name: string
  /** the folder it lives in under svg/ */
  readonly category: string
}

/** Everything known about the whole set up front: names and a few words about some of them, never the drawings. */
export interface SetIndex {
  /** every vector, in library order: section, category, then name */
  readonly entries: readonly VectorEntry[]
  /** vector name -> its state names, in stop order (only vectors that have states) */
  readonly states: Readonly<Record<string, readonly string[]>>
  /** other names for a vector in a state: `unlock` -> ['lock', 1] */
  readonly aliases: Readonly<Record<string, readonly [string, number]>>
  /** vector name -> extra search words */
  readonly tags: Readonly<Record<string, string>>
}

export function nameOfFile(path: string): string {
  const name = /([^/\\]+)\.svg$/.exec(path)?.[1]
  if (name === undefined) throw new Error(`not a vector file: ${path}`)
  return name
}

/**
 * The set of vectors: every name is known from the start, a drawing only once it has been loaded. It can change while the
 * page runs (the studio saves and adds vectors); whoever draws from it listens with `onChange` to drop what it cached.
 */
export function createRegistry(index: SetIndex, load: (names: readonly string[]) => Promise<readonly VectorSource[]>) {
  const names: string[] = index.entries.map((e) => e.name)
  const categories = new Map(index.entries.map((e) => [e.name, e.category]))
  const drawings = new Map<string, VectorSource>()
  const listeners = new Set<() => void>()
  let positions: Map<string, number> | undefined
  let aliases: Map<string, readonly [string, number]> | undefined

  const keep = (vectors: readonly VectorSource[]): void => {
    for (const v of vectors) if (!drawings.has(v.name)) drawings.set(v.name, v)
  }

  const get = (name: string): VectorSource | undefined => drawings.get(name)

  return {
    /** Every name, in library order. The same array for the life of the page; it changes only through `register`. */
    names: names as readonly string[],
    has: (name: string): boolean => categories.has(name),
    /** Where a name sits in `names`, or -1. */
    positionOf(name: string): number {
      positions ??= new Map(names.map((n, i) => [n, i]))
      return positions.get(name) ?? -1
    },
    categoryOf: (name: string): string | undefined => categories.get(name),
    statesOf: (name: string): readonly string[] => index.states[name] ?? [],
    tagsOf: (name: string): string => index.tags[name] ?? '',
    /** Every name that means a vector in one of its states (mic-off, lock-open, unlock ...). */
    aliases(): ReadonlyMap<string, readonly [string, number]> {
      if (aliases) return aliases
      aliases = new Map(Object.entries(index.aliases))
      for (const [base, states] of Object.entries(index.states))
        for (const [i, state] of states.entries()) aliases.set(`${base}-${state}`, [base, i + 1])
      return aliases
    },

    /** The drawing, if it has been loaded. */
    get,

    /** Load these drawings. Names that are not vectors are ignored. */
    async load(wanted: readonly string[]): Promise<void> {
      const missing = wanted.filter((n) => categories.has(n) && !drawings.has(n))
      if (missing.length) keep(await load(missing))
    },

    /** Add a vector, or replace its drawing. A new vector needs its category. Listeners are told. */
    register(vector: VectorSource, category?: string): void {
      if (!categories.has(vector.name)) {
        if (!category) throw new Error(`new vector "${vector.name}" needs a category`)
        const after = names.findIndex((n) => categories.get(n) === category && n.localeCompare(vector.name) > 0)
        const last = names.findLastIndex((n) => categories.get(n) === category)
        names.splice(after >= 0 ? after : last >= 0 ? last + 1 : names.length, 0, vector.name)
        categories.set(vector.name, category)
        positions = undefined
      }
      drawings.set(vector.name, vector)
      for (const listener of listeners) listener()
    },

    /** Be told when `register` changes the set. Returns the way to stop. */
    onChange(listener: () => void): () => void {
      listeners.add(listener)
      return () => listeners.delete(listener)
    },
  }
}
