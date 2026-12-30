// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, press, swing } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'paper-fan-decoration': 'holidays',
  'party-straw': 'holidays',
  'birthday-crown': 'holidays',
  'birthday-banner': 'holidays',
  'balloon-pump': 'holidays',
  'helium-tank': 'holidays',
  'balloon-animal': 'holidays',
  'pinata-stick': 'holidays',
  'goodie-bag': 'holidays',
  'photo-frame-prop': 'holidays',
}

export const recipes: Record<string, Recipe> = {
  'paper-fan-decoration': (p) => [
    path(
      'M20.80 12.00Q22.24 14.74 19.62 16.40Q19.50 19.50 16.40 19.62Q14.74 22.24 12.00 20.80Q9.26 22.24 7.60 19.62Q4.50 19.50 4.38 16.40Q1.76 14.74 3.20 12.00Q1.76 9.26 4.38 7.60Q4.50 4.50 7.60 4.38Q9.26 1.76 12.00 3.20Q14.74 1.76 16.40 4.38Q19.50 4.50 19.62 7.60Q22.24 9.26 20.80 12.00z',
    ),
    round(12, 12, 3, p),
    path(
      'M12.00 15.00L12.00 20.80M9.40 13.50L4.38 16.40M9.40 10.50L4.38 7.60M12.00 9.00L12.00 3.20M14.60 10.50L19.62 7.60M14.60 13.50L19.62 16.40',
    ),
  ],
  'party-straw': (p) => [
    poly(
      [
        [4.5, 19],
        [10.5, 8],
        [18, 3],
        [19.5, 5.5],
        [13, 10],
        [7.5, 20.5],
      ],
      [1, 1, 1, 1, 1, 1],
      p,
    ),
    path('M6.5 15.5L9.37 16.93'),
    path('M8.5 11.5L11.24 13.36'),
    path('M12.35 6.77L14.25 9.13'),
  ],
  'birthday-crown': (p) => [
    poly(
      [
        [3.5, 8.5],
        [8, 12],
        [12, 6.5],
        [16, 12],
        [20.5, 8.5],
        [19.5, 21],
        [4.5, 21],
      ],
      [1, 1, 1, 1, 1, 1, 1],
      p,
    ),
    path('M4.18 17L19.82 17'),
    dot(12, 4),
    dot(4.5, 5),
    dot(19.5, 5),
  ],
  'birthday-banner': (p) => [
    path('M2.5 7Q12 13 21.5 7'),
    poly(
      [
        [3.5, 8],
        [8.5, 10],
        [4.5, 15.5],
      ],
      [0.5, 0.5, 0.5],
      p,
    ),
    poly(
      [
        [9.5, 10.5],
        [14.5, 10.5],
        [12, 17.5],
      ],
      [0.5, 0.5, 0.5],
      p,
    ),
    poly(
      [
        [15.5, 10],
        [20.5, 8],
        [19.5, 15.5],
      ],
      [0.5, 0.5, 0.5],
      p,
    ),
  ],
  'balloon-pump': (p) => [
    rect(4, 10, 6, 11, R(1.5, p, 3)),
    path('M7 10L7 5'),
    path('M4 5L10 5'),
    path('M10 18C15 18 17.5 16.5 17.5 12.5'),
    path('M17.5 12.5C15 11.5 14 9.5 14 7.5A3.5 3.5 0 0 1 21 7.5C21 9.5 20 11.5 17.5 12.5Z'),
  ],
  'helium-tank': (p) => [
    rect(4, 8, 8, 13, R(3.5, p, 4)),
    path('M8 8L8 5'),
    path('M5.5 5L10.5 5'),
    path('M17.5 11C15 10 14 8 14 6A3.5 3.5 0 0 1 21 6C21 8 20 10 17.5 11Z'),
    path('M17.5 11C17.5 15 19.5 15 18 19'),
  ],
  'balloon-animal': () => [
    path(
      'M3 8C3 6.5 5 6 6.5 6.5L8 4C9 2.5 11.5 3.5 10.5 5.5L9.5 7.5C10.5 9 10.5 10 10.5 11C12.5 11 14.5 11 16.5 10.5C17.5 9 17.5 6.5 18.5 5C20 3.5 22 5 21 6.5C19.5 8.5 20 11 20 12.5C21.5 13.5 21.5 17.5 21 19.5C20.5 21.5 18 21 18 19.5L18 15.5C16 16 14 16 12 15.5L12 19.5C12 21 9 21.5 9 19.5C8.5 17 8.5 15.5 9.5 13.5C8.5 12.5 8 11 8 10C5 10 3 10 3 8Z',
    ),
  ],
  'pinata-stick': (p) => [
    path('M15.5 2.5L15.5 5.15'),
    poly(
      [
        [15.5, 4.5],
        [17.2, 8],
        [21, 8.5],
        [18.2, 11.2],
        [19, 15],
        [15.5, 13.2],
        [12, 15],
        [12.8, 11.2],
        [10, 8.5],
        [13.8, 8],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    poly(
      [
        [2.5, 19],
        [9, 12.5],
        [11.5, 15],
        [5, 21.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M5 16.5L7.5 19'),
  ],
  'goodie-bag': (p) => [
    path('M6 9L18 9L19.5 21L4.5 21Z'),
    path('M6 9L4.5 4Q7.5 6 9.5 4Q12 6 14.5 4Q16.5 6 19.5 4L18 9'),
    round(12, 15, 2.5, p),
  ],
  'photo-frame-prop': (p) => [
    rect(3, 2.5, 18, 14.5, R(2, p, 7.25)),
    round(12, 8, 2.5, p),
    path('M7.5 17C7.5 14 9.5 12.5 12 12.5S16.5 14 16.5 17'),
    path('M12 17L12 21.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'paper-fan-decoration': P(3, ['pop'], pop(ALL, [12, 12], 0.1)),
  'party-straw': P(4, ['swing'], swing(ALL, [12.02, 20.17], 5)),
  'birthday-crown': P(5, ['pop'], pop(ALL, [12, 12.25], 0.1)),
  'birthday-banner': P(4, ['swing'], swing(1, [6, 9], 8), swing(2, [12, 10.5], 8), swing(3, [18, 9], 8)),
  'balloon-pump': P(5, ['press'], press([1, 2], [7, 10], 2)),
  'helium-tank': P(5, ['lift'], lift([3, 4], [17.5, 10.75], 1)),
  'balloon-animal': P(1, ['bounce'], lift(ALL, [12.15, 20.82], 1)),
  'pinata-stick': P(4, ['swing'], swing([2, 3], [3.5, 20.5], 10), swing([0, 1], [15.5, 3], -6)),
  'goodie-bag': P(3, ['bounce'], lift(ALL, [12, 21], 1)),
  'photo-frame-prop': P(4, ['swing'], swing(ALL, [12, 21.5], 8)),
}
