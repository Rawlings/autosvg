// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, swing } from '../../poses/dsl.ts'
import { path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'ceiling-fan': 'home',
  'table-fan': 'home',
  'space-heater': 'home',
  'air-conditioner': 'home',
  humidifier: 'home',
  'vacuum-cleaner': 'home',
  mop: 'home',
  broom: 'home',
}

export const recipes: Record<string, Recipe> = {
  'ceiling-fan': (p) => [
    path('M7 3L17 3'),
    path('M12 3L12 9'),
    path('M9 13.5C9 7.5 15 7.5 15 13.5Z'),
    poly(
      [
        [2.5, 10.5],
        [9, 11.5],
        [9, 13.5],
        [3, 15.5],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    poly(
      [
        [21.5, 10.5],
        [15, 11.5],
        [15, 13.5],
        [21, 15.5],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    poly(
      [
        [10.5, 13.5],
        [13.5, 13.5],
        [15, 21],
        [9, 21],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
  ],
  'table-fan': (p) => [
    round(12, 10, 7.5, p),
    round(12, 10, 1.5, p),
    path('M12 8.5C10 7 10.5 4.8 13 5S13.5 7.5 12 8.5z'),
    path('M13.3 10.7C15.6 9.8 17.3 11.2 16 13.3S13.6 12.6 13.3 10.7z'),
    path('M10.7 10.7C11 13.2 9 14.3 7.8 12.2S9 10 10.7 10.7z'),
    path('M12 17.5L12 21'),
    path('M8 21L16 21'),
  ],
  'space-heater': (p) => [
    rect(3, 10, 18, 9, R(2.5, p, 4.5)),
    path('M7.5 13L7.5 16M12 13L12 16M16.5 13L16.5 16'),
    path('M7.5 7C6 5.5 9 4.5 7.5 3M12 7C10.5 5.5 13.5 4.5 12 3M16.5 7C15 5.5 18 4.5 16.5 3'),
    path('M6.5 19L6.5 21M17.5 19L17.5 21'),
  ],
  'air-conditioner': (p) => [
    rect(2.5, 4, 19, 9, R(2.5, p, 4.5)),
    path('M6 9.5L18 9.5'),
    path('M12 16V20.5'),
    path('M7.5 16C7.5 18 6.5 19.5 4.5 20'),
    path('M16.5 16C16.5 18 17.5 19.5 19.5 20'),
  ],
  humidifier: (p) => [
    rect(6, 10, 12, 11, R(3.5, p, 5.5)),
    path('M12 12.5C13 14 14.5 15.3 14.5 16.5C14.5 17.9 13.4 18.5 12 18.5S9.5 17.9 9.5 16.5C9.5 15.3 11 14 12 12.5Z'),
    path('M9.5 7C7.5 5.5 11.5 4.5 9.5 3'),
    path('M14.5 7C12.5 5.5 16.5 4.5 14.5 3'),
  ],
  'vacuum-cleaner': (p) => [
    path('M14.5 17L11 17C11 13 13.3 10 16.5 10S21.5 13 21.5 17L20.5 17'),
    round(17.5, 17, 3, p),
    path('M13.86 10.78C13.5 3 7 2 6.2 7.5L5.5 17'),
    poly(
      [
        [3, 17],
        [8, 17],
        [9.5, 20],
        [2.5, 20],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
  ],
  mop: (p) => [
    path('M12 2.5L12 9'),
    rect(8.5, 9, 7, 3, R(1, p, 1.5)),
    path(
      'M9.5 12C6.5 13.5 4.5 17 4 20.5C5.3 21.8 6.7 21.8 8 20.5C9.3 21.8 10.7 21.8 12 20.5C13.3 21.8 14.7 21.8 16 20.5C17.3 21.8 18.7 21.8 20 20.5C19.5 17 17.5 13.5 14.5 12',
    ),
    path('M10.5 12C10 15 8.5 17.5 8 20.5'),
    path('M13.5 12C14 15 15.5 17.5 16 20.5'),
  ],
  broom: (p) => [
    path('M12 3L12 11'),
    rect(9, 11, 6, 3.5, R(1, p, 1.75)),
    poly(
      [
        [9, 14.5],
        [15, 14.5],
        [18.5, 21],
        [5.5, 21],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M12 17.5L12 21'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'ceiling-fan': P(6, ['swing'], swing([3, 4, 5], [12, 12], 8)),
  'table-fan': P(7, ['swing'], swing([2, 3, 4], [12, 10], 60)),
  'space-heater': P(4, ['lift'], lift(2, [12, 7], 1)),
  'air-conditioner': P(5, ['lift'], lift([2, 3, 4], [12, 16], 1)),
  humidifier: P(4, ['lift'], lift([2, 3], [12, 7], 1)),
  'vacuum-cleaner': P(4, ['swing'], swing([2, 3], [14, 11], 5)),
  mop: P(5, ['swing'], swing(ALL, [12, 2.5], 6)),
  broom: P(4, ['swing'], swing(ALL, [12, 3], 7)),
}
