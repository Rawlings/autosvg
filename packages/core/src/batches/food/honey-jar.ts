// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, swing } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'honey-jar': 'food',
  'cereal-box': 'food',
  can: 'food',
  'juice-box': 'food',
  'soda-can': 'food',
  'chocolate-bar': 'food',
  candy: 'food',
  sausage: 'food',
  drumstick: 'food',
}

export const recipes: Record<string, Recipe> = {
  'honey-jar': (p) => [
    rect(7, 3.5, 10, 4, R(1.5, p, 2)),
    path(
      'M7.67 7.25C5.5 8.5 4.5 10 4.5 12L4.5 17.5C4.5 19.5 6 21 8 21L16 21C18 21 19.5 19.5 19.5 17.5L19.5 12C19.5 10 18.5 8.5 16.33 7.25',
    ),
    poly(
      [
        [12, 11],
        [15, 12.75],
        [15, 16.25],
        [12, 18],
        [9, 16.25],
        [9, 12.75],
      ],
      [1, 1, 1, 1, 1, 1],
      p,
    ),
  ],
  'cereal-box': () => [
    path('M4 6L6 3H14L16 6V21H4z'),
    path('M4 6L16 6'),
    path('M16 6L20 8V19L16 21'),
    path('M6.5 12h7C13.5 15 12 16.5 10 16.5S6.5 15 6.5 12z'),
  ],
  can: () => [
    path('M5.5 6C5.5 4.2 8.4 2.8 12 2.8S18.5 4.2 18.5 6S15.6 9.2 12 9.2S5.5 7.8 5.5 6Z'),
    path('M5.5 6L5.5 18C5.5 19.9 8.4 21.2 12 21.2S18.5 19.9 18.5 18L18.5 6'),
    path('M10 6C10 5.3 10.9 4.8 12 4.8L14 4.8C14.8 4.8 15.5 5.3 15.5 6S14.8 7.2 14 7.2L12 7.2C10.9 7.2 10 6.7 10 6Z'),
    path('M5.5 16C5.5 17.9 8.4 19 12 19S18.5 17.9 18.5 16'),
  ],
  'juice-box': (p) => [
    poly(
      [
        [5, 9],
        [15, 9],
        [15, 21],
        [5, 21],
      ],
      [1, 1, 1, 1],
      p,
    ),
    pline(
      [
        [5.29, 9.29],
        [8.5, 6.5],
        [18.5, 6.5],
        [14.71, 9.29],
      ],
      [0, 0.5, 0.5, 0],
      p,
    ),
    pline(
      [
        [18.5, 6.5],
        [18.5, 18.5],
        [14.71, 20.71],
      ],
      [0, 0.5, 0],
      p,
    ),
    pline(
      [
        [11, 7.8],
        [11, 4],
        [15.5, 2.8],
      ],
      [0, 1, 0],
      p,
    ),
    round(10, 15, 2.5, p),
  ],
  'soda-can': () => [
    path('M8 3h8L18 5.5v13L16 21H8L6 18.5v-13z'),
    path('M6 5.5L18 5.5'),
    path('M6 18.5L18 18.5'),
    path('M6 14C9 9 15 15 18 10'),
  ],
  'chocolate-bar': (p) => [
    pline(
      [
        [8.57, 8.93],
        [12.6, 2.32],
        [20.4, 6.82],
        [16.23, 13.45],
      ],
      [0, 1, 1, 0],
      p,
    ),
    path('M16.5 4.57L12.7 12.15'),
    path('M10.6 5.79L18.4 10.29'),
    poly(
      [
        [8.24, 7.88],
        [9.14, 10.72],
        [12.05, 10.08],
        [12.95, 12.92],
        [15.86, 12.28],
        [16.76, 15.12],
        [13.26, 21.18],
        [3.74, 15.68],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M8.52 14.4L11.98 16.4'),
  ],
  candy: (p) => [
    round(12, 12, 5, p),
    path('M7.5 10L3 7.5C2.5 10 3 11 4.5 12C3 13 2.5 14 3 16.5L7.5 14'),
    path('M16.5 10L21 7.5C21.5 10 21 11 19.5 12C21 13 21.5 14 21 16.5L16.5 14'),
    path('M10 14.5C9.5 12 11.5 9.5 14 9.5'),
  ],
  sausage: (p) => [
    path('M3.5 8.5C3 16 8.5 21 16 20C18.5 19.7 19 15 16.2 14.5C12 13.75 9 12.5 9 8C9 5 3.7 5.5 3.5 8.5Z'),
    pline(
      [
        [4.8, 3.5],
        [6.3, 6],
        [8.3, 3.8],
      ],
      [0, 0.3, 0],
      p,
    ),
    pline(
      [
        [20.3, 15.5],
        [18.1, 17.3],
        [20, 19.5],
      ],
      [0, 0.3, 0],
      p,
    ),
    path('M6.2 14.5L8.6 12.8'),
    path('M9.8 17.7L11.6 15.4'),
  ],
  drumstick: () => [
    path('M14 3.5C19 3 21.5 7 20 11C18.5 14.5 14 15.5 11.5 14.5L9.5 12.5C8.5 10 9.5 4 14 3.5z'),
    path(
      'M9.5 12.5L6.5 15.5C5 14.5 3 15.5 3 17C3 18.5 4.5 19 5 19C5 19.5 5.5 21 7 21C8.5 21 9.5 19 8.5 17.5L11.5 14.5',
    ),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'honey-jar': P(3, ['wobble'], swing(ALL, [12, 21], 6)),
  'cereal-box': P(4, ['rattle'], swing(ALL, [12, 21], 8)),
  can: P(4, ['roll'], swing(ALL, [12, 21.2], 8)),
  'juice-box': P(5, ['wobble'], swing(ALL, [11.75, 21], 6)),
  'soda-can': P(4, ['shake'], swing(ALL, [12, 12], 10)),
  'chocolate-bar': P(5, ['rock'], swing(ALL, [11.96, 11.83], 8)),
  candy: P(4, ['wiggle'], swing(ALL, [12, 12], 12)),
  sausage: P(5, ['wiggle'], swing(ALL, [11.88, 11.81], 8)),
  drumstick: P(2, ['rock'], swing(ALL, [11.72, 12.23], 10)),
}
