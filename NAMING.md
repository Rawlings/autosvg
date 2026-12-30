# Names, folders and files

The rules that keep the set usable at 100,000 vectors. A name is public API (`<autosvg name="bell">`), so get it right
the first time: there is no rename mechanism. `pnpm set:check` (part of `pnpm check`) enforces the rules marked ✓.

## Vector names

| Rule | Yes | No |
| --- | --- | --- |
| ✓ Lower-case words joined by single hyphens, starting with a letter | `usb-c-cable` | `USB_C`, `-cable`, `3-cube` |
| ✓ At most 40 characters and 4 words | `fire-extinguisher` | `red-wall-mounted-fire-extinguisher` |
| ✓ Name what it shows, never the file or the style | `bell` | `bell-icon`, `bell-outline`, `bell-v2` |
| ✓ One name, one vector, across all categories | `mouse`, `mouse-animal` | two files called `mouse` |
| ✓ A condition or direction of a thing is a **state**, not a vector | `mic` with state `off` | `mic-off`, `lock-open` |
| ✓ Singular, unless the thing only comes in the plural | `apple`; `glasses` | `apples` |
| The noun a person would type, in American English | `flashlight`, `sofa` | `torch`, `illumination-device` |
| A compound reads as English says it | `bar-chart`, `paint-roller` | `chart-bar` |
| A variant that adds something to an existing vector is `<existing>-<addition>` | `file-code` | `code-file`, `file-2` |
| A word with two meanings gets the other meaning spelled out | `bat`, `baseball-bat` | `bat-1`, `bat-2` |
| No brands, trademarks, people or numbered duplicates | `smartphone` | `iphone`, `phone-2` |

Synonyms and other spellings are **tags**, not second vectors: `tags: { flashlight: 'torch' }` in the batch file.

## Where things live

```
packages/vectors/svg/<category>/<name>.svg             the drawing: source of truth ✓
packages/core/src/batches/<category>/<name>.ts         recipes, poses and tags, named after one of its vectors ✓
```

- The folder **is** the category. There is no list of members to edit, so parallel work does not collide. ✓
- A batch holds at most **25** vectors of one category. ✓
- `batches/batch-<n>.ts`, `recipes.ts` and `poses/table.ts` are the older layout. They still work; add nothing to them.

A batch file:

```ts
export const recipes: Record<string, Recipe> = { stool: (p) => [ … ] }
export const poses: Record<string, PoseSpec> = { stool: P(4, ['wobble'], … ) }
export const tags: Record<string, string> = { stool: 'seat bar chair' } // optional: lower-case search words
```

## Categories

Listed in [`packages/vectors/src/categories.ts`](packages/vectors/src/categories.ts); see [STRUCTURE.md](STRUCTURE.md).

- File a vector by what the thing **is**, not where it is used.
- A new category needs at least about 8 vectors that fit no other.
- Split a category before it passes **2,000** vectors: a list longer than that cannot be browsed or compared for
  duplicates. 100,000 vectors therefore need at least 50 categories, so the taxonomy has to grow **before** the set does.

## Making many at once

Duplicates are the main risk at scale: two agents drawing "sofa" and "couch". Checks compare drawings, not meaning.

1. **Names first.** Write the list of names (with category and tags) for the whole run before anything is drawn. Remove
   duplicates and synonyms against each other and against the set (`vectors_find`, or `ls packages/vectors/svg/*/`).
2. **One category per agent at a time**, in slices of at most 25 names. No two writers share a folder.
3. Each agent draws only the names it was given: the `icon-drawer` agent, at most 10 names at a time, then the two
   reviewers and, for what they reject, `icon-fixer` (the steps are in the
   [vector-craft skill](.claude/skills/vector-craft/SKILL.md)). Drawers may run side by side: each batch keeps its own
   working folder.
4. `pnpm check` and a commit per category, not per vector.

A vector that still fails after the fix round is dropped from the list with a note. Do not ship a shape you would not use.
