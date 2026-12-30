// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, press, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  bank: 'shopping',
  coins: 'shopping',
  'coin-stack': 'shopping',
  'piggy-bank': 'shopping',
  safe: 'shopping',
  'vault-door': 'shopping',
  'money-bag': 'shopping',
  'cash-register': 'shopping',
  'card-reader': 'shopping',
  atm: 'shopping',
}

export const recipes: Record<string, Recipe> = {
  bank: (p) => [
    poly(
      [
        [3, 9],
        [12, 3],
        [21, 9],
      ],
      [1, 1, 1],
      p,
    ),
    path('M6 9v9M10 9v9M14 9v9M18 9v9'),
    path('M4 18L20 18'),
    path('M2.5 21L21.5 21'),
    dot(12, 6.5),
  ],
  coins: (p) => [round(9.5, 9.5, 6.5, p), path('M15.86 8.14A6.5 6.5 0 1 1 8.14 15.86'), path('M9.5 7L9.5 12')],
  'coin-stack': () => [
    path('M3 5.5C3 4.4 5 3.5 7.5 3.5S12 4.4 12 5.5S10 7.5 7.5 7.5S3 6.6 3 5.5Z'),
    path('M3 5.5L3 18.5C3 19.6 5 20.5 7.5 20.5S12 19.6 12 18.5L12 5.5'),
    path('M3 10C3 11.1 5 12 7.5 12S12 11.1 12 10M3 14.5C3 15.6 5 16.5 7.5 16.5S12 15.6 12 14.5'),
    path('M12 12.5C12 11.4 14 10.5 16.5 10.5S21 11.4 21 12.5S19 14.5 16.5 14.5S12 13.6 12 12.5Z'),
    path(
      'M21 12.5L21 18.5C21 19.6 19 20.5 16.5 20.5S12 19.6 12 18.5M12 15.5C12 16.6 14 17.5 16.5 17.5S21 16.6 21 15.5',
    ),
  ],
  'piggy-bank': () => [
    path(
      'M18 8.5C19 9.3 19.6 10.2 19.8 11L21 11L21 15L19 15C18.5 16 17.7 16.8 16.8 17.3L16.8 20L13.8 20L13.8 18L9.8 18L9.8 20L6.8 20L6.8 17.2C4.5 16 3 14 3 11.5C3 8 6.5 5.5 11.5 5.5C12.5 5.5 13.5 5.6 14.5 5.9L18.5 4Z',
    ),
    path('M8.5 8.5L12.5 8.5'),
    dot(16, 10.5),
  ],
  safe: (p) => [
    rect(3.5, 3.5, 17, 15, R(2, p, 7.5)),
    round(11, 11, 3.5, p),
    path('M17 9L17 13'),
    path('M7 18.5L7 21'),
    path('M17 18.5L17 21'),
  ],
  'vault-door': (p) => [
    rect(5.5, 3, 15.5, 18, R(2, p, 7.75)),
    path('M5.5 6L3 6L3 9.5L5.5 9.5M5.5 14.5L3 14.5L3 18L5.5 18'),
    round(13.5, 12, 2.5, p),
    path('M13.3 9.51L13.3 6.8M13.3 14.7L13.3 17.2M10.6 12L8.5 12M16 12L18.5 12'),
    path('M8.7 6.2L8.71 6.2M17.8 6.2L17.81 6.2M8.7 17.8L8.71 17.8M17.8 17.8L17.81 17.8'),
  ],
  'money-bag': () => [
    path('M9.3 8C6 10.5 4 13.8 4 16.5 4 19.5 6.5 21 12 21s8-1.5 8-4.5c0-2.7-2-6-5.3-8.5z'),
    path('M9.3 8L8 3.5h8L14.7 8'),
    path(
      'M14 13c-.5-.5-1.2-.8-2-.8-1.2 0-2 .6-2 1.5 0 1.9 4 .9 4 2.8 0 .9-.8 1.5-2 1.5-.8 0-1.5-.3-2-.8M12 10.7v1.5M12 18v1.4',
    ),
  ],
  'cash-register': (p) => [
    rect(3, 15, 18, 5.5, R(1.5, p, 2.75)),
    path('M5 15l1.5-6h11l1.5 6'),
    rect(7, 3.5, 8, 3.5, R(1, p, 1.75)),
    path('M11 7L11 9'),
    path('M10 17.8L14 17.8'),
  ],
  'card-reader': (p) => [
    rect(5.5, 8.5, 13, 13, R(2.5, p, 6.5)),
    pline(
      [
        [8, 8.5],
        [8, 2.5],
        [16, 2.5],
        [16, 8.5],
      ],
      [0, 1, 1, 0],
      p,
    ),
    path('M8 5.2L16 5.2'),
    rect(8.5, 11, 7, 3.5, R(1, p, 1.75)),
    path(
      'M9 17.3L9.01 17.3M12 17.3L12.01 17.3M15 17.3L15.01 17.3M9 19.3L9.01 19.3M12 19.3L12.01 19.3M15 19.3L15.01 19.3',
    ),
  ],
  atm: (p) => [
    rect(3.5, 3, 17, 18, R(2, p, 8.5)),
    rect(7, 6, 10, 6, R(1.5, p, 3)),
    path('M7 15.5L17 15.5'),
    pline(
      [
        [9, 15.5],
        [9, 18.5],
        [15, 18.5],
        [15, 15.5],
      ],
      [0, 1, 1, 0],
      p,
    ),
  ],
}

export const poses: Record<string, PoseSpec> = {
  bank: P(5, ['press'], press([0, 4], [12, 3.21], 1)),
  coins: P(3, ['lift'], lift([0, 2], [9.5, 9.5], 1)),
  'coin-stack': P(5, ['pop'], pop([3, 4], [16.5, 20.5], 0.1)),
  'piggy-bank': P(3, ['rattle'], rattle(ALL, [12, 20], 0.8)),
  safe: P(5, ['swing'], swing(1, [11, 11], 20)),
  'vault-door': P(5, ['swing'], swing([2, 3], [13.3, 12], 60)),
  'money-bag': P(3, ['rattle'], swing(ALL, [12, 21], 6)),
  'cash-register': P(5, ['press'], press([2, 3], [11, 9], 1)),
  'card-reader': P(5, ['press'], press([1, 2], [12, 8.5], 1.5)),
  atm: P(4, ['lift'], lift(3, [12, 15.5], 1)),
}
