---
name: vector-craft
description: Draw, verify and add icons to this set (recipes, poses, checks). Use for any task that adds or changes an icon.
---

# vector-craft

## New icons

Do not draw them in this conversation: it carries too much context. Do not read lessons, batches or tool sources first.

1. **Concept check**, once for all names: `ls packages/vectors/svg/*/ | grep -iE "word|synonym|..."`. Drop what already exists. Names follow [NAMING.md](../../../NAMING.md); many at once: names first.
2. **Draw**: the `icon-drawer` agent, with the names (up to 10 per agent) and a note for any that could be read two ways.
3. **Blind check**: the `icon-judge` agent, with only the absolute path of `.cache/draw/blind.png`. Compare its answers with `.cache/draw/blind-key.json`; a synonym is right.
4. Only for the ones it got wrong: `SendMessage` to the same drawer, naming what each was read as ("teapot was read as kettle"), and ask it to redraw those. One round, no second judging.
5. Report what was drawn, what is weak (both agents' view) and what the judge missed.

No icon agents here? Run `pnpm draw <spec file>` yourself (format: the top of `tools/src/lib/spec.ts`; the rules: `.claude/agents/icon-drawer.md`).

## Changing existing icons, or the tooling

Read `references/lessons.md` first. Batch files (`packages/core/src/batches/<category>/`) are plain TypeScript: edit one, then `mcp__autosvg__vectors_apply` without `source` (it re-seeds and re-checks). Booleans and anything the compact format cannot say: `mcp__autosvg__vectors_geom`, then `vectors_apply` with a whole batch file as `source`.

Motion and state must be real: a state is a persistent condition of the object, a motion a real verb; when in doubt leave it out. Parameters, not behaviours: the library only sets CSS numbers.
