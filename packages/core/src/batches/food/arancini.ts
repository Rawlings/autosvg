// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  arancini: 'food',
  meatball: 'food',
  temaki: 'food',
  'spring-roll': 'food',
  'char-siu': 'food',
  'egg-roll-omelet': 'food',
  'summer-roll': 'food',
  'banana-leaf-wrap': 'food',
}

export const recipes: Record<string, Recipe> = {
  arancini: (p) => [
    path('M9 3.5C11 5 15.5 12 15.5 15.5S13 20.5 9 20.5S2.5 19 2.5 15.5S7 5 9 3.5Z'),
    round(18.5, 17.5, 3, p),
    dot(7.5, 12),
    dot(10.5, 10.5),
    dot(9, 16),
  ],
  meatball: () => [
    path('M3 13.5L21 13.5C21 17.5 17 20.5 12 20.5S3 17.5 3 13.5Z'),
    path('M4.5 13.5A4 4 0 0 1 9 9A3.5 3.5 0 1 1 15 9A4 4 0 0 1 19.5 13.5'),
    path('M9 9C10.2 9.5 11.2 10.8 11.5 12.2'),
    path('M15 9C14 9.3 13.2 9.8 12.8 10.5'),
  ],
  temaki: (p) => [
    poly(
      [
        [4, 9],
        [19, 9],
        [10, 21.5],
      ],
      [1.5, 1.5, 1.5],
      p,
    ),
    path('M8.65 18.69L15 9'),
    path('M6.5 9C6.5 6 9.5 5 10.82 7.34'),
    round(13.5, 6, 3, p),
    path('M16.86 9.22L20 4.5'),
  ],
  'spring-roll': (p) => [
    poly(
      [
        [2.59, 7.57],
        [18.56, 1.76],
        [20.45, 6.92],
        [4.47, 12.74],
      ],
      [2.7, 2.7, 2.7, 2.7],
      p,
    ),
    poly(
      [
        [3.59, 17.07],
        [19.56, 11.26],
        [21.45, 16.42],
        [5.47, 22.24],
      ],
      [2.7, 2.7, 2.7, 2.7],
      p,
    ),
    path('M8.74 6.93L11.52 10.18'),
    path('M9.74 16.43L12.52 19.68'),
  ],
  'char-siu': () => [
    path('M2.5 3.5L21.5 3.5'),
    path('M7 3.5L7 6.5C4.5 7 4 8.5 4.5 11S3.5 16 5 19S10 21.5 10.5 19S10 14.5 10.5 12S11 7 7 6.5'),
    path('M16.5 3.5L16.5 6.5C14 7 13.5 8.5 14 11S13 16 14.5 19S19.5 21.5 20 19S19.5 14.5 20 12S20.5 7 16.5 6.5'),
    path('M4.52 13.51L10.58 11.57'),
    path('M14.02 13.51L20.08 11.57'),
  ],
  'egg-roll-omelet': (p) => [
    rect(3, 6, 18, 13, R(5, p, 6.5)),
    path(
      'M7.5 12.5C7.5 10 9.5 8.5 12 8.5S17 10 17 12.5S15 16.5 13 16.5S9.5 15 9.5 13.5S10.5 11.5 12 11.5S14 12.5 13.5 13.5',
    ),
  ],
  'summer-roll': (p) => [
    poly(
      [
        [1.36, 10.55],
        [19.22, 4.05],
        [22.64, 13.45],
        [4.78, 19.95],
      ],
      [5, 5, 5, 5],
      p,
    ),
    path('M7 14C7 10.5 11 9.5 12 12L10.5 13'),
    path('M11.91 11.8C12.5 8 16.5 7 17.5 9.5L16 10.5'),
  ],
  'banana-leaf-wrap': () => [
    path(
      'M2.5 12C5.5 6 8.5 4.5 13.5 4.5C16.5 4.5 18.5 5.5 18.5 5.5L18.5 18.5S16.5 19.5 13.5 19.5C8.5 19.5 5.5 18 2.5 12Z',
    ),
    path('M2.5 12L18.5 12'),
    path('M9 5.1L9 18.9'),
    path('M13 4.5L13 19.5'),
    path('M18.5 12L21.5 12'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  arancini: P(5, ['pop'], pop(ALL, [12, 20.5], 0.1)),
  meatball: P(4, ['lift'], lift([1, 2, 3], [12, 8.6], 1)),
  temaki: P(5, ['pop'], pop(ALL, [12.44, 20.07], 0.1)),
  'spring-roll': P(4, ['rattle'], rattle(ALL, [12.02, 12], 0.8)),
  'char-siu': P(5, ['swing'], swing([1, 3], [7.52, 3.5], 6), swing([2, 4], [17.02, 3.5], 5)),
  'egg-roll-omelet': P(2, ['pop'], pop(ALL, [12, 19], 0.1)),
  'summer-roll': P(3, ['rattle'], rattle(ALL, [12, 12], 0.8)),
  'banana-leaf-wrap': P(5, ['pop'], pop(ALL, [12, 12], 0.1)),
}
