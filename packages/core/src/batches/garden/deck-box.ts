// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'deck-box': 'garden',
  'garden-shed': 'garden',
  'rose-arbor': 'garden',
}

export const recipes: Record<string, Recipe> = {
  'deck-box': (p) => [
    rect(2.5, 5, 19, 4, R(1, p, 2)),
    rect(3.5, 9, 17, 10, R(1.5, p, 5)),
    path('M8 12L8 16'),
    path('M12 12L12 16'),
    path('M16 12L16 16'),
  ],
  'garden-shed': (p) => [
    poly(
      [
        [4, 21],
        [4, 10],
        [12, 3.5],
        [20, 10],
        [20, 21],
      ],
      [1.5, 1.5, 1.5, 1.5, 1.5],
      p,
    ),
    rect(8, 12, 8, 9, R(0.5, p, 4)),
    path('M8.15 12.15L16 21'),
    path('M15.85 12.15L8 21'),
    pline(
      [
        [2.5, 11.2],
        [12, 3.5],
        [21.5, 11.2],
      ],
      [0, 1, 0],
      p,
    ),
  ],
  'rose-arbor': () => [
    path('M5 20.5L5 10C5 1 19 1 19 10L19 20.5'),
    path('M9.5 20.5L9.5 11C9.5 7.5 14.5 7.5 14.5 11L14.5 20.5'),
    path('M6 3.5Q8.23 2.93 8.38 5.23Q9.61 7.17 7.47 8.02Q6 9.8 4.53 8.02Q2.39 7.17 3.62 5.23Q3.77 2.93 6 3.5Z'),
    path(
      'M18 11.5Q20.23 10.93 20.38 13.23Q21.61 15.17 19.47 16.02Q18 17.8 16.53 16.02Q14.39 15.17 15.62 13.23Q15.77 10.93 18 11.5Z',
    ),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'deck-box': P(5, ['lift'], lift(0, [12, 9], 1.2)),
  'garden-shed': P(5, ['pop'], pop(ALL, [12, 21], 0.06)),
  'rose-arbor': P(4, ['pop'], pop([2, 3], [12, 10.15], 0.15)),
}
