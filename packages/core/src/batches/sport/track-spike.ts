// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, press, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'track-spike': 'sport',
  'boxing-ring': 'sport',
  'speed-bag': 'sport',
  'boxing-headgear': 'sport',
  'hand-wrap': 'sport',
  'focus-mitt': 'sport',
  'martial-arts-belt': 'sport',
  'karate-uniform': 'sport',
  nunchaku: 'sport',
}

export const recipes: Record<string, Recipe> = {
  'track-spike': () => [
    path('M3 5.5C5 7 7 7 8.5 5.5C10 9.5 13.5 11 17 11.5C20 11.9 21.5 13 21.5 16L4 16C3 16 2.5 15.5 2.5 14.5Z'),
    path('M11.56 9.52L9.5 12.5'),
    path('M13.9 10.74L12.3 13.2'),
    path('M8 16L8 18.5'),
    path('M13 16L13 18.5'),
    path('M18 16L18 18.5'),
  ],
  'boxing-ring': (p) => [
    rect(2.5, 4, 3, 12, R(1.2, p, 1.5)),
    rect(18.5, 4, 3, 12, R(1.2, p, 1.5)),
    path('M5.5 6.5L18.5 6.5'),
    path('M5.5 10L18.5 10'),
    path('M5.5 13.5L18.5 13.5'),
    rect(2.5, 16, 19, 4.5, R(1, p, 2.25)),
  ],
  'speed-bag': (p) => [
    rect(4, 3, 16, 3.5, R(1, p, 1.75)),
    path('M12 6.5L12 8.5'),
    path('M12 8.5C13.2 12 17.5 13.5 17.5 16.8C17.5 19.6 15 21.5 12 21.5S6.5 19.6 6.5 16.8C6.5 13.5 10.8 12 12 8.5Z'),
    path('M12 13.5L12 18'),
  ],
  'boxing-headgear': (p) => [
    path(
      'M4.5 11.5C4.5 6.3 7.8 3 12 3S19.5 6.3 19.5 11.5L19.5 16.5C19.5 19 17.5 21 15 21L9 21C6.5 21 4.5 19 4.5 16.5Z',
    ),
    poly(
      [
        [8, 8.5],
        [16, 8.5],
        [16, 13.5],
        [13.8, 15],
        [13.8, 17],
        [10.2, 17],
        [10.2, 15],
        [8, 13.5],
      ],
      [1.2, 1.2, 1.2, 1.2, 1.2, 1.2, 1.2, 1.2],
      p,
    ),
    path('M4.5 12.5L8 12.5'),
    path('M16 12.5L19.5 12.5'),
  ],
  'hand-wrap': () => [
    path(
      'M6 12L6 5.5C6 3.5 9 3.5 9 5.5C9 3.5 12 3.5 12 5.5C12 3.5 15 3.5 15 5.5C15 3.5 18 3.5 18 5.5L18 13C18 15.5 16 15.5 16 17.5L16 20.5L8 20.5L8 17.5C8 15.5 6 15 6 12Z',
    ),
    path('M6 8.5L18 12'),
    path('M6 12L16.72 15.76'),
    path('M8 20.5L16 17.5'),
  ],
  'focus-mitt': (p) => [
    path(
      'M12 2.5C16.5 2.5 19 5.5 19 10.5C19 14 17.8 16 16 17.3L16 21.5L8 21.5L8 17.3C6.2 16 5 14 5 10.5C5 5.5 7.5 2.5 12 2.5Z',
    ),
    round(12, 9.5, 3.5, p),
    dot(12, 9.5),
    path('M8 18L16 18'),
  ],
  'martial-arts-belt': (p) => [
    pline(
      [
        [9.5, 6],
        [2.5, 6],
        [2.5, 10],
        [9.5, 10],
      ],
      [0, 0.5, 0.5, 0],
      p,
    ),
    pline(
      [
        [14.5, 6],
        [21.5, 6],
        [21.5, 10],
        [14.5, 10],
      ],
      [0, 0.5, 0.5, 0],
      p,
    ),
    rect(9.5, 5, 5, 6, R(1.5, p, 2.5)),
    poly(
      [
        [10, 11],
        [13, 11],
        [8.5, 19.5],
        [5.5, 18],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    poly(
      [
        [11, 11],
        [14, 11],
        [18.5, 18],
        [15.5, 19.5],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
  ],
  'karate-uniform': (p) => [
    poly(
      [
        [8.5, 3],
        [15.5, 3],
        [21, 6],
        [21.5, 12],
        [17.5, 13],
        [17.5, 21],
        [6.5, 21],
        [6.5, 13],
        [2.5, 12],
        [3, 6],
      ],
      [1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
      p,
    ),
    path('M8.5 3L15 15'),
    path('M15.5 3L11.89 9.26'),
    path('M6.5 15L17.5 15'),
    path('M14 15L13 19'),
    path('M15 15L17.5 19'),
  ],
  nunchaku: (p) => [
    poly(
      [
        [5.29, 8.77],
        [8.71, 9.49],
        [6.21, 21.23],
        [2.79, 20.51],
      ],
      [1.2, 1.2, 1.2, 1.2],
      p,
    ),
    poly(
      [
        [15.29, 9.49],
        [18.71, 8.77],
        [21.21, 20.51],
        [17.79, 21.23],
      ],
      [1.2, 1.2, 1.2, 1.2],
      p,
    ),
    round(10.5, 5, 2, p),
    round(13.5, 5, 2, p),
    path('M7.2 9.2C7.2 7 7.5 4.8 8.5 4.8'),
    path('M16.8 9.2C16.8 7 16.5 4.8 15.5 4.8'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'track-spike': P(6, ['lift'], lift(ALL, [12, 18.5], 1)),
  'boxing-ring': P(6, ['rattle'], rattle([2, 3, 4], [12, 10], 1)),
  'speed-bag': P(4, ['swing'], swing([1, 2, 3], [12, 6.5], 14)),
  'boxing-headgear': P(4, ['rattle'], rattle(ALL, [12, 12], 0.8)),
  'hand-wrap': P(4, ['press'], press(ALL, [12, 20.5], 0.8)),
  'focus-mitt': P(4, ['rattle'], rattle(ALL, [12, 21.5], 0.8)),
  'martial-arts-belt': P(5, ['rattle'], swing(3, [12, 10.5], 5), swing(4, [12, 10.5], -5)),
  'karate-uniform': P(6, ['press'], press(ALL, [12, 21], 0.8)),
  nunchaku: P(6, ['swing'], swing([0, 1], [12, 15], 4)),
}
