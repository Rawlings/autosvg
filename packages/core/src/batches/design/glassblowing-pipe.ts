// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { lift, on, P, type PoseSpec, pop, pulse } from '../../poses/dsl.ts'
import { path, poly, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'glassblowing-pipe': 'design',
  'soldering-stand': 'design',
}

export const recipes: Record<string, Recipe> = {
  'glassblowing-pipe': () => [
    path('M12 9C12.5 5 14.5 3 17 3C19.5 3 21 4.5 21 7C21 9.5 19 11.5 15 12Z'),
    path('M3.5 20.5L13.5 10.5'),
    path('M2.5 17.5L6.5 21.5'),
    path('M16 6.5C16.5 6 17 5.7 17.5 5.7'),
  ],
  'soldering-stand': (p) => [
    rect(3, 17.5, 18, 3.5, R(1.5, p, 1.75)),
    path('M5 15.5L13.88 6.38'),
    poly(
      [
        [12.43, 7.84],
        [18.09, 2.18],
        [20.92, 5.01],
        [15.26, 10.67],
      ],
      [2, 2, 2, 2],
      p,
    ),
    path('M6.5 10.5L10.5 14'),
    path('M9 8L12.5 11.5'),
    path('M10.5 12L10.5 17.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'glassblowing-pipe': P(4, ['blow'], pop([0, 3], [13.5, 10.5], 0.15)),
  'soldering-stand': P(
    6,
    ['dock'],
    lift([1, 2], [12.55, 9.25], 1),
    on([3, 4], [9.5, 11], pulse(1, { t: 0.3, w: 0.5, s: 0.06 })),
  ),
}
