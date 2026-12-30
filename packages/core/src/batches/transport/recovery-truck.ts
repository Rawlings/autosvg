// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, rattle } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'recovery-truck': 'transport',
  'semi-trailer': 'transport',
  'utility-trailer': 'transport',
  'boat-trailer': 'transport',
  pedicab: 'transport',
  'electric-scooter': 'transport',
  hoverboard: 'transport',
  segway: 'transport',
  'tractor-unit': 'transport',
}

export const recipes: Record<string, Recipe> = {
  'recovery-truck': (p) => [
    pline(
      [
        [3, 11.5],
        [3, 9],
        [4.5, 8.5],
        [6, 5.5],
        [9.5, 5.5],
        [11, 8.5],
        [12.5, 9],
        [12.5, 11.5],
      ],
      [0, 1, 1, 1, 1, 1, 1, 0],
      p,
    ),
    round(5.5, 12, 1.5, p),
    round(10, 12, 1.5, p),
    path('M2.5 15L14.5 15'),
    pline(
      [
        [14.5, 15],
        [14.5, 8.5],
        [18.5, 8.5],
        [21.5, 12.5],
        [21.5, 17],
        [19.5, 17],
      ],
      [0, 1.5, 1.5, 1.5, 1.5, 0],
      p,
    ),
    round(6.5, 17, 2, p),
    round(17.5, 17, 2, p),
  ],
  'semi-trailer': (p) => [
    rect(2.5, 4.5, 19, 10.5, R(1.5, p, 5.25)),
    round(6, 17.5, 2.5, p),
    round(11.5, 17.5, 2.5, p),
    path('M18 15L18 20'),
    path('M16 20L20 20'),
  ],
  'utility-trailer': (p) => [
    poly(
      [
        [3, 6.5],
        [16, 6.5],
        [16, 13.5],
        [3, 13.5],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    round(9.5, 15.5, 2.5, p),
    path('M16 11.5L21.5 11.5'),
    path('M20 11.5L20 18'),
    path('M7.5 6.5L7.5 10'),
    path('M11.5 6.5L11.5 10'),
  ],
  'boat-trailer': (p) => [
    path('M2.5 5.5L20 5.5C19.5 9 17 11 13.5 11L5.5 11C3.5 11 2.5 9 2.5 5.5Z'),
    path('M2.5 14L17 14L21.5 14'),
    round(9, 16.5, 2.5, p),
    path('M6 11L6 14'),
    path('M14 11L14 14'),
  ],
  pedicab: (p) => [
    round(6, 17, 3.5, p),
    round(18.5, 17, 3, p),
    path('M2.5 9C3 4.5 8 3.5 11.5 6'),
    pline(
      [
        [2.5, 9],
        [3.5, 13],
        [10, 13],
        [11, 9.5],
      ],
      [0, 1, 1, 0],
      p,
    ),
    pline(
      [
        [9.85, 12.8],
        [14, 17],
        [18.5, 17],
        [15.5, 10],
        [17.5, 10],
      ],
      [0, 1, 1, 1, 0],
      p,
    ),
    round(15, 5, 2, p),
  ],
  'electric-scooter': (p) => [
    round(5.5, 18, 2.5, p),
    round(18.5, 18, 2.5, p),
    path('M8 18L16 18'),
    pline(
      [
        [18.5, 18],
        [15.5, 3.5],
        [12.5, 3.5],
      ],
      [0, 1, 0],
      p,
    ),
    path('M8.5 6L5.5 10.5L9.5 10.5L6.29 15.63'),
  ],
  hoverboard: (p) => [
    round(5.5, 13.5, 3, p),
    round(18.5, 13.5, 3, p),
    path('M8.18 12.16C10.3 12 10.2 13 12 13S13.7 12 15.82 12.16'),
    path('M8.18 14.84C10.3 15 10.2 16 12 16S13.7 15 15.82 14.84'),
    path('M3 8L8 8'),
    path('M16 8L21 8'),
  ],
  segway: (p) => [
    rect(3, 13, 3.5, 8, R(1.5, p, 1.75)),
    rect(17.5, 13, 3.5, 8, R(1.5, p, 1.75)),
    path('M6.5 18L17.5 18'),
    path('M12 18L12 3.5'),
    path('M7.5 3.5L16.5 3.5'),
    path('M7.5 3.5v3M16.5 3.5v3'),
  ],
  'tractor-unit': (p) => [
    pline(
      [
        [4, 17],
        [2.5, 17],
        [2.5, 12.5],
        [10, 12.5],
        [10, 5],
        [15, 5],
        [16.5, 5.5],
        [19, 11],
        [21.5, 12],
        [21.5, 17],
        [20, 17],
      ],
      [0, 1.5, 1.5, 1.5, 1.5, 1.5, 1.5, 1.5, 1.5, 1.5, 0],
      p,
    ),
    round(6, 17, 2, p),
    round(18, 17, 2, p),
    path('M8 17L16 17'),
    pline(
      [
        [13, 8],
        [13, 11],
        [16.5, 11],
      ],
      [0, 1, 0],
      p,
    ),
    path('M6.5 5L6.5 12.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'recovery-truck': P(7, ['haul'], rattle(ALL, [12, 19], 0.8)),
  'semi-trailer': P(5, ['haul'], rattle(ALL, [12, 20], 0.8)),
  'utility-trailer': P(6, ['haul'], rattle(ALL, [12.25, 18], 0.8)),
  'boat-trailer': P(5, ['haul'], rattle(ALL, [12, 19], 0.8)),
  pedicab: P(6, ['pedal'], rattle(ALL, [12, 20.5], 0.8)),
  'electric-scooter': P(5, ['dash'], rattle(ALL, [12, 20.5], 0.8)),
  hoverboard: P(6, ['hover'], lift(ALL, [12, 12.25], 1)),
  segway: P(6, ['glide'], rattle(ALL, [12, 21], 0.8)),
  'tractor-unit': P(6, ['haul'], rattle(ALL, [12, 19], 0.8)),
}
