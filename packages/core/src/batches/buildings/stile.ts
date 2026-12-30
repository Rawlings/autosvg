// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec } from '../../poses/dsl.ts'
import { path, pline, type Recipe } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  stile: 'buildings',
}

export const recipes: Record<string, Recipe> = {
  stile: (p) => [
    path('M12 3L12 21'),
    pline(
      [
        [4, 21],
        [9, 7],
        [15, 7],
        [20, 21],
      ],
      [0, 1, 1, 0],
      p,
    ),
    path('M6.08 15.5L17.92 15.5'),
    path('M2.5 11L21.5 11'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  stile: P(4, ['bounce'], lift(ALL, [12, 21], 1)),
}
