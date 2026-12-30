// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'raisin-box': 'food',
  prune: 'food',
  'candied-apple': 'food',
  'smoothie-bowl': 'food',
  peanut: 'food',
  cashew: 'food',
  pecan: 'food',
  chestnut: 'food',
}

export const recipes: Record<string, Recipe> = {
  'raisin-box': (p) => [
    rect(5.5, 7, 14, 14, R(2, p, 7)),
    poly(
      [
        [5.5, 7],
        [4, 2.5],
        [9.5, 3.5],
        [10.5, 7],
      ],
      [1, 1, 1, 1],
      p,
    ),
    round(12.5, 14, 2, p),
    round(15, 10.5, 2, p),
    round(10, 17, 2, p),
  ],
  prune: () => [
    path('M7 7C10 4 16 4.5 18.5 8.5S20 18 16.5 20S7.5 21 5.5 17S4 10 7 7Z'),
    path('M9 9C11 10 10 12 12 13.5S13 17 14.5 18'),
    path('M14.5 8.5C14 10.5 16 11.5 15.5 13.5'),
    path('M8 13C9.5 14 9 15.5 10 16.5'),
    path('M12.93 5.12L15 2'),
  ],
  'candied-apple': () => [
    path(
      'M12 5.5C15.5 3.5 20 5.5 20 11C20 15 17.5 18 15 18C13.7 18 13.2 17.5 12 17.5S10.3 18 9 18C6.5 18 4 15 4 11C4 5.5 8.5 3.5 12 5.5Z',
    ),
    path(
      'M4.05 12.02C5.7 12 5.7 14 7.2 14S8.7 11.5 10.2 11.5S11.7 14.5 13.2 14.5S14.7 11.5 16.2 11.5S17.9 13 19.91 12.32',
    ),
    path('M12 5.5L12 1.5'),
    path('M12 17.5L12 22.5'),
  ],
  'smoothie-bowl': (p) => [
    path('M2.5 11L21.5 11C21 16.5 17 20 12 20S3 16.5 2.5 11Z'),
    path('M8.5 22L15.5 22'),
    round(6.5, 8, 2.5, p),
    round(12, 8, 2.5, p),
    dot(12, 8),
    dot(6.5, 8),
    path('M16 11L21 2.5'),
  ],
  peanut: () => [
    path(
      'M18.11 4.72C20.4 6.65 20.91 9.94 18.98 12.24C17.69 13.77 15.9 13.58 15.06 14.57S15.37 18.09 13.77 20.01C12.03 22.08 8.57 21.53 5.89 19.28S2.07 13.72 3.81 11.65C5.41 9.74 8.1 10.42 8.94 9.43S9.27 6.7 10.55 5.17C12.48 2.87 15.81 2.79 18.11 4.72Z',
    ),
    dot(10, 7),
    dot(14, 8),
    dot(10.5, 16),
    dot(13.5, 18),
  ],
  cashew: () => [
    path(
      'M6 4C8.5 2.5 11 4 11 6.5C11 8.5 12 11 14.5 12S20.5 12 21 15C21.5 18.5 17 21 12.5 20.5C6 20 2.5 15 3 10C3.2 7.5 4.3 5 6 4Z',
    ),
    path('M7 8C7 13 10 16.5 14.5 16.5'),
  ],
  pecan: () => [
    path('M12 2.5C16.5 4 19.5 8 19.5 12S16.5 20 12 21.5C7.5 20 4.5 16 4.5 12S7.5 4 12 2.5Z'),
    path('M12 2.5L12 21.5'),
    path('M8.5 8C10.5 10 8.5 11.5 8.5 13S10.5 15.5 8.5 17'),
    path('M15.5 8C13.5 10 15.5 11.5 15.5 13S13.5 15.5 15.5 17'),
  ],
  chestnut: () => [
    path('M12 3C13 6 21.5 8.5 21.5 14.5C21.5 19 17.5 21 12 21S2.5 19 2.5 14.5C2.5 8.5 11 6 12 3Z'),
    path('M2.68 16.08C6 14 9 13.5 12 13.5S18 14 21.32 16.08'),
    path('M7.5 12C8 10 9 8.5 10.5 7.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'raisin-box': P(5, ['shake'], rattle(ALL, [11.99, 11.89], 0.8)),
  prune: P(5, ['wobble'], swing(ALL, [12.09, 11.5], 8)),
  'candied-apple': P(4, ['twirl'], swing(ALL, [12, 22.5], 10)),
  'smoothie-bowl': P(7, ['stir'], swing(6, [16, 11], 8)),
  peanut: P(5, ['rattle'], rattle(ALL, [11.57, 12.33], 0.8)),
  cashew: P(2, ['rock'], swing(ALL, [12, 11.98], 10)),
  pecan: P(4, ['rock'], swing(ALL, [12, 12], 10)),
  chestnut: P(3, ['bob'], swing(ALL, [12, 21], 8)),
}
