// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, pop, swing } from '../../poses/dsl.ts'
import { path, poly, type Recipe, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'eyelet-pliers': 'tools',
  'dress-pattern-piece': 'tools',
}

export const recipes: Record<string, Recipe> = {
  'eyelet-pliers': (p) => [
    poly(
      [
        [7.25, 10.5],
        [5, 2.5],
        [8, 2.5],
        [9.5, 8.5],
        [11, 2.5],
        [12.5, 2.5],
        [11.75, 10.5],
      ],
      [0.75, 0.75, 0.75, 0.75, 0.75, 0.75, 0.75],
      p,
    ),
    round(9.5, 12.5, 2, p),
    poly(
      [
        [6.45, 13.3],
        [9.23, 14.42],
        [6.23, 21.84],
        [3.45, 20.71],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    poly(
      [
        [10.23, 14.23],
        [13.01, 13.11],
        [16.01, 20.53],
        [13.23, 21.65],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    round(17, 5.5, 3, p),
    round(17, 5.5, 1, p),
  ],
  'dress-pattern-piece': () => [
    path('M5 7C8 7 9.5 5.5 9.5 2.5L15 4C14 8.5 15.5 11 19.5 11.5L18 21.5L5 21.5Z'),
    path('M11 11L11 17.5'),
    path('M9.5 12.5L11 11L12.5 12.5M9.5 16L11 17.5L12.5 16'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'eyelet-pliers': P(6, ['squeeze'], swing([0, 3], [9.5, 12.25], 6)),
  'dress-pattern-piece': P(3, ['cut'], pop(ALL, [12.25, 12], 0.08)),
}
