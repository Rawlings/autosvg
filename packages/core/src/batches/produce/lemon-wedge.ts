// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, pop, press, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'lemon-wedge': 'produce',
  'watermelon-slice': 'produce',
  'pineapple-ring': 'produce',
  'fruit-bowl': 'produce',
  'fruit-crate': 'produce',
  'fruit-sticker': 'produce',
  'avocado-half': 'produce',
  'cherry-pair': 'produce',
  'strawberry-basket': 'produce',
  'date-palm-cluster': 'produce',
}

export const recipes: Record<string, Recipe> = {
  'lemon-wedge': () => [
    path('M2.5 6.5L21.5 6.5C21.5 12.5 17 17.5 12 17.5S2.5 12.5 2.5 6.5Z'),
    path('M5.5 6.5C5.5 10.5 8.5 14 12 14S18.5 10.5 18.5 6.5'),
    path('M12 6.5L12 14M12 6.5L7.4 11.71M12 6.5L16.6 11.71'),
  ],
  'watermelon-slice': () => [
    path('M12 3L21.5 16.5C19 19.5 15.5 21 12 21S5 19.5 2.5 16.5Z'),
    path('M5 13C7 15 9.5 16 12 16S17 15 19 13'),
    dot(12, 8),
    dot(9.5, 12),
    dot(14.5, 12),
  ],
  'pineapple-ring': (p) => [
    round(12, 12, 9.5, p),
    round(12, 12, 3.5, p),
    path(
      'M12 2.5L12 5M19 5.5L17 7.5M21.5 12L19 12M19 18.5L17 16.5M12 21.5L12 19M5 18.5L7 16.5M2.5 12L5 12M5 5.5L7 7.5',
    ),
  ],
  'fruit-bowl': () => [
    path('M2.5 12.5L21.5 12.5C21 17 17 19.5 12 19.5S3 17 2.5 12.5Z'),
    path('M8.5 21.5L15.5 21.5'),
    path('M5 12.5C4 9.5 5.5 7 8 7S12 9.5 11 12.5'),
    path('M8 7C8 5.5 8.5 4.5 10 4'),
    path('M12.5 12.5C17 11.5 19 8.5 18.5 3C21.5 6 22 9.5 20 12.5'),
  ],
  'fruit-crate': (p) => [
    rect(2.5, 13, 19, 8.5, R(1.5, p, 4.25)),
    path('M2.5 17.2L21.5 17.2'),
    round(7, 9.5, 3.5, p),
    round(17, 9.5, 3.5, p),
    round(12, 8, 3.5, p),
    path('M12 4.5C12 3 12.5 2 14 1.5'),
  ],
  'fruit-sticker': () => [
    path(
      'M12 7C15 5 20.5 6.5 20.5 13C20.5 18 17 21.5 14.5 21.5C13.5 21.5 13 21 12 21S10.5 21.5 9.5 21.5C7 21.5 3.5 18 3.5 13C3.5 6.5 9 5 12 7Z',
    ),
    path('M12 7C12 4.5 13 3 15 2'),
    path('M12 11C14.8 11 16.5 12.3 16.5 14S14.8 17 12 17S7.5 15.7 7.5 14S9.2 11 12 11Z'),
    path('M10 14L14 14'),
  ],
  'avocado-half': (p) => [
    path(
      'M12 2.5C15 2.5 15.5 6 16.5 8.5S19.5 12.5 19.5 15.5C19.5 19 16 21.5 12 21.5S4.5 19 4.5 15.5C4.5 12.5 6.5 11 7.5 8.5S9 2.5 12 2.5Z',
    ),
    round(12, 15, 3.5, p),
  ],
  'cherry-pair': (p) => [
    round(7, 17.5, 4, p),
    round(17, 16.5, 4, p),
    path('M7 13.5C8 8.5 11 4.5 16 3M17 12.5C16.5 8.5 16 5.5 16 3'),
    path('M16 3C13 1 10 1.5 8 3.5C10 5.5 13 5.5 16 3Z'),
  ],
  'strawberry-basket': (p) => [
    poly(
      [
        [3, 12.5],
        [21, 12.5],
        [19, 21],
        [5, 21],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M8 17L8 17M12 17L12 17M16 17L16 17'),
    path('M7.5 12.5C5 10.5 3.5 8.5 4.5 6.5S8.5 5 9 6.5C10 5 12.5 5 12.5 7.5S10 11.5 7.5 12.5Z'),
    path('M16.5 12.5C14 11.5 11.5 9.5 11.5 7.5S14 5 15 6.5C16 5 19 4.5 20 6.5S19 10.5 16.5 12.5Z'),
    path('M6.41 5.2L8 4M17 5.5L15.5 3.5'),
  ],
  'date-palm-cluster': () => [
    path('M4 2C8 2 11 3.5 12 7M20 2C16 2 13 3.5 12 7'),
    path('M12 7C8 8 6 10.5 5.5 13M12 7L12 16M12 7C16 8 18 10.5 18.5 13'),
    path('M5.5 13C7 13 7.7 14.2 7.7 16S7 19 5.5 19S3.3 17.8 3.3 16S4 13 5.5 13Z'),
    path('M12 16C13.5 16 14.2 17.2 14.2 19S13.5 22 12 22S9.8 20.8 9.8 19S10.5 16 12 16Z'),
    path('M18.5 13C20 13 20.7 14.2 20.7 16S20 19 18.5 19S16.3 17.8 16.3 16S17 13 18.5 13Z'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'lemon-wedge': P(3, ['squeeze'], press(ALL, [12, 12], 1)),
  'watermelon-slice': P(5, ['rock'], swing(ALL, [12, 21], 8)),
  'pineapple-ring': P(3, ['spin'], swing(ALL, [12, 12], 30)),
  'fruit-bowl': P(5, ['rock'], swing(ALL, [12, 21.5], 6)),
  'fruit-crate': P(6, ['rattle'], rattle([2, 3, 4, 5], [12, 7.25], 0.8)),
  'fruit-sticker': P(4, ['stick'], pop([2, 3], [12, 14], 0.15)),
  'avocado-half': P(2, ['rock'], swing(ALL, [12, 21.5], 8)),
  'cherry-pair': P(4, ['sway'], swing(ALL, [16, 3], 6)),
  'strawberry-basket': P(5, ['rattle'], rattle([2, 3, 4], [12.22, 12.5], 0.8)),
  'date-palm-cluster': P(5, ['sway'], swing(ALL, [12, 2], 6)),
}
