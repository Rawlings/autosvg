// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, on, P, type PoseSpec, press, pulse, swing } from '../../poses/dsl.ts'
import { path, pline, poly, type Recipe, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'pole-vault': 'sport',
  'finish-line-tape': 'sport',
  'kick-shield': 'sport',
  'arm-guard': 'sport',
  'ski-binding': 'sport',
  'ice-resurfacer': 'sport',
}

export const recipes: Record<string, Recipe> = {
  'pole-vault': (p) => [
    path('M3.5 13L3.5 20'),
    path('M20.5 13L20.5 20'),
    path('M3.5 13L20.5 13'),
    pline(
      [
        [4, 7],
        [8.5, 3],
        [13.5, 6.5],
      ],
      [0, 2, 0],
      p,
    ),
    round(17, 8.5, 2, p),
    path('M9.5 20C8 14 10 9 13.5 6.5'),
  ],
  'finish-line-tape': () => [
    path('M3.5 4L3.5 21'),
    path('M20.5 4L20.5 21'),
    path('M3.5 9L7 9C10 9 10.5 11.5 9.5 15.5'),
    path('M20.5 9L17 9C14 9 13 11 14.5 13S15.5 15.5 14.5 16.5'),
    path('M12 8L12 4.5'),
    path('M9.5 7.5L8 5'),
    path('M14.5 7.5L16 5'),
  ],
  'kick-shield': (p) => [
    path('M13.5 3C17 7 17 17 13.5 21L17 21C19.5 16 19.5 8 17 3Z'),
    path('M18.7 9C21.7 9 21.7 15 18.7 15'),
    pline(
      [
        [2.5, 4.5],
        [7, 12.5],
        [10.5, 12.5],
      ],
      [0, 1.5, 0],
      p,
    ),
    pline(
      [
        [2.5, 12],
        [5, 16.5],
        [10.5, 16.5],
      ],
      [0, 1.5, 0],
      p,
    ),
    path('M10.5 12.5L10.5 16.5'),
    path('M8 6.5L10 8'),
  ],
  'arm-guard': () => [
    path('M7 4C10 2.5 14 2.5 17 4L15 20C13.5 21.5 10.5 21.5 9 20Z'),
    path('M7.4 7L15.88 12.98'),
    path('M16.6 7L8 13'),
    path('M8 13L15.2 19'),
  ],
  'ski-binding': (p) => [
    path('M2.5 17L17.5 17C19.5 17 20.5 16 21.5 14'),
    poly(
      [
        [5, 17],
        [5, 10.5],
        [8, 10.5],
        [10, 17],
      ],
      [1, 1, 1, 1],
      p,
    ),
    poly(
      [
        [13, 17],
        [14.5, 11.5],
        [18, 11.5],
        [17, 17],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M5 11.5L3 7'),
  ],
  'ice-resurfacer': (p) => [
    path('M3 15L3 9.5C3 8.5 3.5 8 4.5 8L12.5 8L14 4.5L19 4.5C20 4.5 21 5.5 21 6.5L21 15Z'),
    round(7.5, 15, 2.5, p),
    round(16.5, 15, 2.5, p),
    path('M3 19.5L12 19.5'),
    pline(
      [
        [10, 8],
        [10, 4.5],
        [7.5, 4.5],
      ],
      [0, 1, 0],
      p,
    ),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'pole-vault': P(6, ['vault'], swing([3, 4, 5], [9.5, 20], 8)),
  'finish-line-tape': P(
    7,
    ['snap'],
    on(2, [3.5, 9], pulse(1, { t: 0, w: 0.6, r: 8 })),
    on(3, [20.5, 9], pulse(1, { t: 0, w: 0.6, r: -8 })),
    on([4, 5, 6], [12, 6.25], pulse(1, { t: 0.3, w: 0.6, s: 0.2 })),
  ),
  'kick-shield': P(
    6,
    ['kick'],
    on([2, 3, 4], [2.5, 5], pulse(1, { r: -6 })),
    on([0, 1], [17.22, 12], pulse(1, { t: 0.4, w: 0.5, x: 0.4 })),
  ),
  'arm-guard': P(4, ['lace'], press(ALL, [12, 21.13], 0.8)),
  'ski-binding': P(4, ['clip'], swing(3, [5, 11.5], -15), press(2, [15.5, 17], 0.8)),
  'ice-resurfacer': P(
    5,
    ['glide'],
    on([0, 1, 2, 4], [12, 11], pulse(1, { t: 0, w: 0.7, x: 1 })),
    on(3, [7.5, 19.5], pulse(1, { t: 0.3, w: 0.6, x: -1 })),
  ),
}
