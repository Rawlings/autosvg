// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec } from '../../poses/dsl.ts'
import { path, pline, type Recipe, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  trailer: 'transport',
}

export const recipes: Record<string, Recipe> = {
  trailer: (p) => [
    pline(
      [
        [11.5, 16],
        [7, 16],
        [7, 6],
        [21.5, 6],
        [21.5, 16],
        [16.5, 16],
      ],
      [0, 1.5, 1.5, 1.5, 1.5, 0],
      p,
    ),
    round(14, 16, 2.5, p),
    path('M7 13.5L2.5 13.5'),
    path('M4 13.5L4 18.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  trailer: P(4, ['rumble'], lift(ALL, [12, 18.5], 0.8)),
}
