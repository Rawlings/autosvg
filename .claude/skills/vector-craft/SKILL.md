---
name: vector-craft
description: Draw, verify and add icons to this set (recipes, poses, checks). Use for any task that adds or changes an icon.
---

# vector-craft

## New icons

Do not draw them in this conversation: it carries too much context. Do not read lessons, batches or tool sources first.

1. **Concept check**, once for all names: `ls packages/vectors/svg/*/ | grep -iE "word|synonym|..."`. Drop what already exists. Names follow [NAMING.md](../../../NAMING.md); many at once: names first.
2. **Draw**: the `icon-drawer` agent, with the names (up to 10 per agent) and a note for any that could be read two ways.
3. **Two checks, together**, on the files in the folder the drawer names (`.cache/draw/<batch>/`): `icon-judge` with only the absolute path of its `blind.png` (compare with its `blind-key.json`; a synonym is right), and `icon-critic` with only the absolute path of its `review.png`.
4. **One redraw round**, only if something failed: the `icon-fixer` agent (high effort, for these few only) with each failed icon's name, category, the critic's line and what the judge misread ("teapot was read as kettle").
5. Report what was drawn and what is still weak.

**Many at once** (see [NAMING.md](../../../NAMING.md)): agree the whole list of names first, then up to 10 names per drawer, one category per drawer. Drawers may run side by side; run `pnpm check` and commit per category.

No icon agents here? Run `pnpm draw <spec file>` yourself (format: the top of `tools/src/lib/spec.ts`; the rules: `.claude/agents/icon-drawer.md`).

## Changing existing icons, or the tooling

Read `references/lessons.md` first. Batch files (`packages/core/src/batches/<category>/`) are plain TypeScript: edit one, then `mcp__autosvg__vectors_apply` without `source` (it re-seeds and re-checks). Booleans and anything the compact format cannot say: `mcp__autosvg__vectors_geom`, then `vectors_apply` with a whole batch file as `source`.

Motion and state must be real: a state is a persistent condition of the object, a motion a real verb; when in doubt leave it out. Parameters, not behaviours: the library only sets CSS numbers.
