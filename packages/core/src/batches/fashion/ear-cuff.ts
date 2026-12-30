// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, pop, swing } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'ear-cuff': 'fashion',
  'nose-stud': 'fashion',
  'lip-ring': 'fashion',
  'belly-ring': 'fashion',
  choker: 'fashion',
  pendant: 'fashion',
  locket: 'fashion',
  'pearl-necklace': 'fashion',
  'chain-necklace': 'fashion',
  'dog-tag': 'fashion',
}

export const recipes: Record<string, Recipe> = {
  'ear-cuff': (p) => [
    path('M4 9C4 5.2 6.9 2.5 10.5 2.5S17 5.2 17 9C17 13 14 14 13 17C12.3 19.5 11 21.5 8.5 21.5C6.5 21.5 5 20 5 18'),
    path('M7.5 9C7.5 7.3 8.8 6 10.5 6S13.5 7.3 13.5 9C13.5 11 11 11.5 11 13.5'),
    rect(14.5, 9.5, 5.5, 4, R(1.5, p, 2)),
  ],
  'nose-stud': (p) => [
    path(
      'M9.5 3V12.5C6.5 12.5 4.5 14.5 5 17C5.5 19.5 8.5 19.5 9.5 18C10.5 21 13.5 21 14.5 18C15.5 19.5 18.5 19.5 19 17C19.5 14.5 17.5 12.5 14.5 12.5V3',
    ),
    round(16, 16, 1, p),
  ],
  'lip-ring': (p) => [
    path('M3 9C6 4.5 9 4 12 6C15 4 18 4.5 21 9C18 13.5 15 15 12 15S6 13.5 3 9Z'),
    path('M3 9C8 10.5 16 10.5 21 9'),
    round(15.5, 16, 3, p),
  ],
  'belly-ring': (p) => [
    path('M5.5 2.5C8 8 8 12 4.5 21.5'),
    path('M18.5 2.5C16 8 16 12 19.5 21.5'),
    dot(12, 10),
    round(12, 14, 2.5, p),
  ],
  choker: (p) => [
    path('M7.5 5.5L7.5 12C7.5 15.5 5.5 17.5 3 19'),
    path('M16.5 5.5L16.5 12C16.5 15.5 18.5 17.5 21 19'),
    path('M7.5 9.5C10 11 14 11 16.5 9.5'),
    path('M7.5 13C10 14.5 14 14.5 16.5 13'),
    round(12, 17, 2, p),
  ],
  pendant: (p) => [
    path('M4 2.5C5 8 8.5 11.5 12 12.5C15.5 11.5 19 8 20 2.5'),
    poly(
      [
        [12, 12.5],
        [15.5, 16],
        [12, 21.5],
        [8.5, 16],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M8.64 16L15.36 16'),
  ],
  locket: () => [
    path('M5 2.5C6 6 9 8.5 12 9C15 8.5 18 6 19 2.5'),
    path('M12 9C15.5 9 17.5 12 17.5 15.2S15.5 21.5 12 21.5S6.5 18.4 6.5 15.2S8.5 9 12 9Z'),
    path(
      'M12 18C10 16.8 9.3 15.8 9.3 14.8C9.3 13.2 11.2 12.7 12 14.2C12.8 12.7 14.7 13.2 14.7 14.8C14.7 15.8 14 16.8 12 18Z',
    ),
  ],
  'pearl-necklace': (p) => [
    round(4.5, 11, 2, p),
    round(5.5, 15, 2, p),
    round(8.5, 17.5, 2, p),
    round(12, 18.5, 2, p),
    round(16, 17.5, 2, p),
    round(18.5, 15, 2, p),
    round(19.5, 11, 2, p),
    path('M4.5 9.1C4.5 6 7.5 4 12 4S19.5 6 19.5 9.1'),
  ],
  'chain-necklace': (p) => [
    rect(3, 7, 3.5, 6.5, R(1.75, p, 1.75)),
    poly(
      [
        [5.51, 12.14],
        [10.11, 16.74],
        [7.63, 19.21],
        [3.04, 14.62],
      ],
      [1.75, 1.75, 1.75, 1.75],
      p,
    ),
    rect(9, 17, 6.5, 3.5, R(1.75, p, 1.75)),
    poly(
      [
        [13.89, 16.74],
        [18.49, 12.14],
        [20.96, 14.62],
        [16.37, 19.21],
      ],
      [1.75, 1.75, 1.75, 1.75],
      p,
    ),
    rect(17.5, 7, 3.5, 6.5, R(1.75, p, 1.75)),
    path('M4.75 7C5 4.5 8 3.5 12 3.5S19 4.5 19.25 7'),
  ],
  'dog-tag': (p) => [
    rect(8.5, 8.5, 11, 13, R(3, p, 5.5)),
    round(14, 11.5, 1, p),
    path('M13.5 10.6C11 6 8 3 5.5 3.5S4 8 8.82 10.16'),
    path('M11.5 15.5L16.5 15.5'),
    path('M11.5 18.5L14.5 18.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'ear-cuff': P(3, ['pop'], pop(2, [17, 11.5], 0.2)),
  'nose-stud': P(2, ['pop'], pop(1, [16, 15.8], 0.25)),
  'lip-ring': P(3, ['swing'], swing(2, [15.5, 13.5], 12)),
  'belly-ring': P(4, ['swing'], swing(3, [12, 11.5], 12)),
  choker: P(5, ['swing'], swing(4, [12, 14], 14)),
  pendant: P(3, ['swing'], swing([1, 2], [12, 12.5], 10)),
  locket: P(3, ['swing'], swing([1, 2], [12, 9], 10)),
  'pearl-necklace': P(8, ['swing'], swing(ALL, [12, 4], 4)),
  'chain-necklace': P(6, ['swing'], swing(ALL, [12, 3.5], 4)),
  'dog-tag': P(5, ['swing'], swing([0, 1, 3, 4], [14, 11.5], 8)),
}
