// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, on, P, type PoseSpec, pop, press, pulse, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'sepak-takraw-ball': 'sport',
  'hurling-stick': 'sport',
  'futsal-goal': 'sport',
  'ball-pump': 'sport',
  'ball-cart': 'sport',
  'umpire-chair': 'sport',
  'line-flag': 'sport',
  'corner-flag': 'sport',
  'referee-card': 'sport',
  'referee-whistle': 'sport',
}

export const recipes: Record<string, Recipe> = {
  'sepak-takraw-ball': (p) => [
    round(12, 12, 9, p),
    path('M3.7 8.5C9 9.5 15.5 14.5 16 20.05'),
    path('M20.3 8.5C15 9.5 8.5 14.5 8 20.05'),
    path('M4.2 16.5C8.5 14 15.5 14 19.8 16.5'),
    path('M8.52 3.7C9.02 7 14.98 7 15.48 3.7'),
  ],
  'hurling-stick': (p) => [
    path('M14 3L17 3L16.5 13C16.2 18 12.5 21.5 8 21.5C4.5 21.5 2.5 19 3.5 16C6.5 17 12 15.5 13 11Z'),
    path('M13.57 6.5L16.8 6.5'),
    round(19, 19, 2, p),
  ],
  'futsal-goal': (p) => [
    pline(
      [
        [2.5, 19],
        [2.5, 5],
        [21.5, 5],
        [21.5, 19],
      ],
      [0, 1, 1, 0],
      p,
    ),
    pline(
      [
        [6.5, 19],
        [6.5, 9],
        [17.5, 9],
        [17.5, 19],
      ],
      [0, 1, 1, 0],
      p,
    ),
    path('M2.79 5.29L6.79 9.29'),
    path('M21.21 5.29L17.21 9.29'),
    round(12, 16.5, 2.5, p),
  ],
  'ball-pump': (p) => [
    rect(4.5, 9, 5, 10.5, R(1, p, 2.5)),
    path('M7 9L7 3.5'),
    path('M4 3.5L10 3.5'),
    path('M3 21.5L11 21.5'),
    path('M9.5 17.5C13 19 16 18.5 16 11'),
    round(16, 7, 4, p),
    path('M13 4.5C15.5 5.5 15.5 8.5 13 9.5'),
  ],
  'ball-cart': (p) => [
    poly(
      [
        [3, 10],
        [21, 10],
        [18.5, 17],
        [5.5, 17],
      ],
      [1, 1, 1, 1],
      p,
    ),
    round(8.5, 6.5, 3.5, p),
    round(15.5, 6.5, 3.5, p),
    round(7.5, 19.5, 2, p),
    round(16.5, 19.5, 2, p),
  ],
  'umpire-chair': (p) => [
    pline(
      [
        [8, 6],
        [8, 11],
        [16, 11],
        [16, 3],
      ],
      [0, 1, 1, 0],
      p,
    ),
    path('M9 11L5 21.5'),
    path('M15 11L19 21.5'),
    path('M7.5 15L16.5 15'),
    path('M6.12 18.5L17.88 18.5'),
  ],
  'line-flag': () => [
    path('M5.5 3L18.5 3L18.5 12.5L5.5 12.5Z'),
    path('M12 3L12 12.5'),
    path('M5.5 7.75L18.5 7.75'),
    path('M5.5 3L5.5 21'),
  ],
  'corner-flag': () => [
    path('M7 3L7 20'),
    path('M7 3L18 6.5L7 10Z'),
    path('M3 20L21 20'),
    path('M13 20C13 16.7 10.3 14 7 14'),
  ],
  'referee-card': (p) => [
    rect(10, 6.5, 9.5, 14.5, R(1.5, p, 4.75)),
    pline(
      [
        [10, 17.5],
        [5, 16.5],
        [7.5, 3],
        [16, 4.5],
        [15.6, 6.5],
      ],
      [0, 1.5, 1.5, 1.5, 0],
      p,
    ),
    path('M14.75 10.5L14.75 14'),
    dot(15, 17),
  ],
  'referee-whistle': (p) => [
    path('M9.5 8.5L21 8.5L21 12L15.5 13C16 17 13.5 21 9 21S2.5 18 2.5 14.5S5.5 8.5 9.5 8.5Z'),
    round(9, 14.5, 2, p),
    path('M9 5.5L9 3'),
    path('M13 5.5L15 3.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'sepak-takraw-ball': P(5, ['roll'], swing(ALL, [12, 12], 25)),
  'hurling-stick': P(
    3,
    ['strike'],
    swing([0, 1], [10.12, 3], 8),
    on(2, [19, 19], pulse(1, { t: 0.4, w: 0.6, x: 0.6, y: -2 })),
  ),
  'futsal-goal': P(
    5,
    ['shot'],
    on(4, [12, 16.5], pulse(1, { t: 0, w: 0.6, y: -4, s: -0.2 })),
    on(1, [12, 14], pulse(1, { t: 0.5, w: 0.5, s: 0.06 })),
  ),
  'ball-pump': P(7, ['pump'], press([1, 2], [7, 3.5], 2), on([5, 6], [16, 7], pulse(1, { t: 0.4, w: 0.6, s: 0.12 }))),
  'ball-cart': P(5, ['rattle'], rattle([1, 2], [12, 6.5], 1)),
  'umpire-chair': P(5, ['wobble'], swing(ALL, [12, 21.5], 5)),
  'line-flag': P(4, ['wave'], swing([0, 1, 2, 3], [5.5, 21], 10)),
  'corner-flag': P(4, ['wave'], swing(1, [7, 6.5], 10)),
  'referee-card': P(4, ['raise'], lift(ALL, [12.37, 21], 1)),
  'referee-whistle': P(4, ['blow'], rattle([0, 1], [11.75, 14.75], 0.8), pop([2, 3], [12, 5.5], 0.15)),
}
