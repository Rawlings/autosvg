// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, rattle, swing } from '../../poses/dsl.ts'
import { path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'diving-helmet': 'transport',
  'diving-mask': 'transport',
  snorkel: 'transport',
  'swim-fins': 'transport',
  'scuba-tank': 'transport',
  'fishing-rod': 'transport',
  'fishing-hook': 'transport',
  sextant: 'transport',
}

export const recipes: Record<string, Recipe> = {
  'diving-helmet': (p) => [
    path('M5.5 16.11L5.5 9.5A6.5 6.5 0 0 1 18.5 9.5L18.5 16.11'),
    round(12, 10, 3.5, p),
    path('M12 6.5L12 13.5M8.5 10L15.5 10'),
    path('M5.67 8L3 8L3 12.5L5.5 12.5M18.5 8L21 8L21 12.5L18.5 12.5'),
    poly(
      [
        [5, 16],
        [19, 16],
        [20.5, 21],
        [3.5, 21],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M8 18.5L8.01 18.5M12 18.5L12.01 18.5M16 18.5L16.01 18.5'),
  ],
  'diving-mask': () => [
    path(
      'M4.5 10C4.5 8 6 7 8 7L16 7C18 7 19.5 8 19.5 10L19.5 12C19.5 14.5 18 16 15.5 16C14 16 13.5 15.5 13 13.5L11 13.5C10.5 15.5 10 16 8.5 16C6 16 4.5 14.5 4.5 12Z',
    ),
    path('M2.5 11L4.5 11'),
    path('M19.5 11L21.5 11'),
    path('M12 7L12 11'),
  ],
  snorkel: (p) => [
    path(
      'M2.5 9.5C2.5 8 3.7 7 5.3 7L12.7 7C14.3 7 15.5 8 15.5 9.5L15.5 12C15.5 14 14.2 15.5 12.3 15.5C10.8 15.5 10.2 14.5 10 13L8 13C7.8 14.5 7.2 15.5 5.7 15.5C3.8 15.5 2.5 14 2.5 12Z',
    ),
    path('M18 3L21.5 3L21.5 15C21.5 18.5 19 21 15.5 21L13.5 21L13.5 18L15.5 18C17 18 18 16.8 18 15Z'),
    rect(9.5, 17.5, 4, 4, R(1.5, p, 2)),
    path('M18 6.5L21.5 6.5'),
    path('M15.5 11L18 11'),
  ],
  'swim-fins': () => [
    path('M5.5 4C5.5 3 9.5 3 9.5 4L9.5 8L11.5 19.5C9 21.5 6 21.5 3.5 19.5L5.5 8Z'),
    path('M14.5 4C14.5 3 18.5 3 18.5 4L18.5 8L20.5 19.5C18 21.5 15 21.5 12.5 19.5L14.5 8Z'),
    path('M7.5 13L7.5 17.5'),
    path('M16.5 13L16.5 17.5'),
  ],
  'scuba-tank': (p) => [
    rect(6, 7, 7, 14, R(3.5, p, 3.5)),
    path('M9.5 7L9.5 3L7 3M9.5 3L12 3'),
    path('M6 11.5L13 11.5'),
    path('M6 16L13 16'),
    path('M9.5 4.5L13.5 4.5C16.5 4.5 17 6.5 17 9.5L17 13.5'),
    rect(15.5, 13.5, 3, 3, R(1.5, p, 1.5)),
  ],
  'fishing-rod': (p) => [
    path('M6 13.8C8.7 7.5 12.5 2.5 19.7 3.5'),
    poly(
      [
        [4.9, 13.22],
        [7.66, 14.39],
        [5.12, 20.37],
        [2.36, 19.2],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    round(9, 14.5, 2, p),
    path('M19.7 3.5L19.7 11'),
    path('M19.7 11C21.9 12.6 21.9 16 19.7 18C17.5 16 17.5 12.6 19.7 11Z'),
    path('M19.7 18L18 20.4L21.4 20.4Z'),
  ],
  'fishing-hook': (p) => [
    round(15.5, 5, 2, p),
    path('M15.5 7L15.5 16C15.5 19 13.5 21 11 21S6.5 19 6.5 16L6.5 13L9.5 16'),
  ],
  sextant: (p) => [
    path('M12 6.5L4 17.5C6.5 19.5 9 20.5 12 20.5S17.5 19.5 20 17.5Z'),
    path('M6.8 13.7C10 15.7 14 15.7 17.2 13.7'),
    path('M12 6.5L14.5 17.5'),
    round(12, 4.5, 2, p),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'diving-helmet': P(6, ['rattle'], rattle(ALL, [12, 21], 0.8)),
  'diving-mask': P(4, ['pop'], pop(ALL, [12, 11.5], 0.1)),
  snorkel: P(5, ['lift'], lift(ALL, [12, 21.5], 1)),
  'swim-fins': P(4, ['kick'], swing([0, 2], [7.5, 4], 5), swing([1, 3], [16.5, 4], -5)),
  'scuba-tank': P(6, ['bounce'], lift(ALL, [12.25, 21], 1)),
  'fishing-rod': P(6, ['flick'], swing(ALL, [2.83, 20.4], 6)),
  'fishing-hook': P(2, ['swing'], swing(ALL, [12, 3], 10)),
  sextant: P(4, ['turn'], swing(2, [12, 6.5], 10)),
}
