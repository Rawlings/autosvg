// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { lift, on, P, type PoseSpec, pulse } from '../../poses/dsl.ts'
import { dot, path, pline, poly, type Recipe } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'roof-ridge-tile': 'industry',
  'roof-vent': 'industry',
  skylight: 'industry',
}

export const recipes: Record<string, Recipe> = {
  'roof-ridge-tile': (p) => [
    poly(
      [
        [3.5, 13.5],
        [7, 10.5],
        [8, 6.5],
        [12, 4.5],
        [16, 6.5],
        [17, 10.5],
        [20.5, 13.5],
        [18.5, 16],
        [12, 10.5],
        [5.5, 16],
      ],
      [1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
      p,
    ),
    path('M5.54 15.57L2.5 18.5'),
    path('M18.46 15.57L21.5 18.5'),
    pline(
      [
        [6, 19],
        [12, 14.5],
        [18, 19],
      ],
      [0, 1, 0],
      p,
    ),
    dot(12, 7.5),
  ],
  'roof-vent': () => [
    path('M4.5 8C4.5 5 7.5 2.5 12 2.5S19.5 5 19.5 8Z'),
    path('M6.5 11.5L17.5 11.5'),
    path('M6.5 14.5L17.5 14.5'),
    path('M9 8v11M15 8v9'),
    path('M2.5 21.5L21.5 14.5'),
  ],
  skylight: (p) => [
    poly(
      [
        [2.5, 15],
        [7, 3],
        [17, 3],
        [21.5, 15],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M7.13 3.18L11.5 15'),
    poly(
      [
        [11, 6.5],
        [15.5, 6.5],
        [17.5, 11.5],
        [13, 11.5],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M13.25 6.5L15.25 11.5'),
    pline(
      [
        [2.5, 14.57],
        [2.5, 21.5],
        [21.5, 21.5],
        [21.5, 14.57],
      ],
      [0, 1, 1, 0],
      p,
    ),
    path('M11.5 15L11.5 21.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'roof-ridge-tile': P(5, ['lift'], lift([0, 4], [12, 15.57], 1)),
  'roof-vent': P(5, ['spin'], lift(0, [12, 5.25], 0.8), on([1, 2], [12, 13], pulse(1, { t: 0.2, w: 0.7, y: -0.6 }))),
  skylight: P(6, ['lift'], lift([2, 3], [14.25, 11.5], 1)),
}
