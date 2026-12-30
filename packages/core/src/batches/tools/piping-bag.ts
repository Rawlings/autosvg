// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, press, rattle } from '../../poses/dsl.ts'
import { path, poly, type Recipe } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'piping-bag': 'tools',
  'piping-nozzle': 'tools',
}

export const recipes: Record<string, Recipe> = {
  'piping-bag': (p) => [
    path('M6 3C8 4.5 16 4.5 18 3L14.5 15.5L9.5 15.5Z'),
    poly(
      [
        [9.5, 15.5],
        [14.5, 15.5],
        [13, 19],
        [11, 19],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M9.5 21.5C10.5 20 12 21 12 21S13.5 19.5 14.5 21.5'),
    path('M7.11 7L16.89 7'),
  ],
  'piping-nozzle': (p) => [
    poly(
      [
        [4, 20.5],
        [9, 8],
        [9, 3.5],
        [10.5, 5.5],
        [12, 3.5],
        [13.5, 5.5],
        [15, 3.5],
        [15, 8],
        [20, 20.5],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M6 15.5L18 15.5'),
    path('M9 8L15 8'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'piping-bag': P(4, ['squeeze'], press([0, 3], [12, 15.5], 1)),
  'piping-nozzle': P(3, ['rattle'], rattle(ALL, [12, 20.5], 1)),
}
