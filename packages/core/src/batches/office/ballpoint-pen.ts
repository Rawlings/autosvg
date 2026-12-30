// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, press, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'ballpoint-pen': 'office',
  'gel-pen': 'office',
  'mechanical-pencil': 'office',
  'pencil-case': 'office',
  'pen-holder': 'office',
  fineliner: 'office',
  chalk: 'office',
  'chalkboard-eraser': 'office',
}

export const recipes: Record<string, Recipe> = {
  'ballpoint-pen': (p) => [
    poly(
      [
        [18.92, 2.95],
        [21.05, 5.08],
        [18.57, 7.55],
        [16.45, 5.43],
      ],
      [1, 1, 1, 1],
      p,
    ),
    poly(
      [
        [15.39, 4.37],
        [19.63, 8.61],
        [9.38, 18.86],
        [5.14, 14.62],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M5.14 14.62L9.38 18.86L3.37 20.63Z'),
    pline(
      [
        [18.22, 10.03],
        [19.28, 12.5],
        [15.04, 16.74],
      ],
      [0, 1, 0],
      p,
    ),
  ],
  'gel-pen': (p) => [
    poly(
      [
        [17.51, 1.75],
        [21.75, 5.99],
        [9.73, 18.01],
        [5.49, 13.77],
      ],
      [3, 3, 3, 3],
      p,
    ),
    path('M5.84 14.12L9.38 17.66L3.72 19.78Z'),
    path('M10.79 8.46L15.04 12.71'),
    path('M8.32 10.94L12.56 15.18'),
    path('M10.5 21C13 22 14 18.5 16 19.5S17 22 20.5 20.5'),
  ],
  'mechanical-pencil': (p) => [
    poly(
      [
        [19.42, 2.45],
        [21.55, 4.58],
        [19.07, 7.05],
        [16.95, 4.93],
      ],
      [1, 1, 1, 1],
      p,
    ),
    poly(
      [
        [16.24, 4.22],
        [19.78, 7.76],
        [10.94, 16.6],
        [7.4, 13.06],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M7.4 13.06L10.94 16.6L5.99 18.01Z'),
    path('M5.99 18.01L3.51 20.49'),
    path('M11.65 8.82L15.18 12.35'),
    path('M9.53 10.94L13.06 14.47'),
  ],
  'pencil-case': (p) => [
    rect(2.5, 11, 19, 10, R(4, p, 5)),
    path('M2.5 14.5L21.5 14.5'),
    poly(
      [
        [6, 11],
        [6, 5.5],
        [8, 2.5],
        [10, 5.5],
        [10, 11],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    poly(
      [
        [13.5, 11],
        [13.5, 5],
        [17, 5],
        [17, 11],
      ],
      [0.75, 0.75, 0.75, 0.75],
      p,
    ),
    rect(15.5, 14.5, 2.5, 3.5, R(1, p, 1.25)),
  ],
  'pen-holder': (p) => [
    poly(
      [
        [4.5, 11],
        [17.5, 11],
        [16, 21.5],
        [6, 21.5],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M8 11L5.5 3.5'),
    rect(9.5, 3, 3.5, 8, R(1.75, p, 1.75)),
    poly(
      [
        [14.5, 11],
        [17, 3],
        [19, 4.5],
        [17, 11],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
  ],
  fineliner: (p) => [
    rect(4, 4, 6, 11.5, R(1.5, p, 3)),
    path('M4 15.5L10 15.5L8 18.5L6 18.5Z'),
    path('M7 18.5L7 20.5'),
    rect(12.5, 5.5, 5.5, 15, R(1.5, p, 2.75)),
    pline(
      [
        [18, 8],
        [20.5, 8],
        [20.5, 14],
      ],
      [0, 1, 0],
      p,
    ),
  ],
  chalk: (p) => [
    poly(
      [
        [14.89, 2.58],
        [18.42, 6.11],
        [7.11, 17.42],
        [3.58, 13.89],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M6.4 11.06L9.94 14.6'),
    path('M8.5 20C10.5 18 12 22 14 20S17.5 22 20 20'),
  ],
  'chalkboard-eraser': (p) => [
    rect(2.5, 8.5, 19, 6.5, R(1.5, p, 3.25)),
    path('M2.5 11.5L21.5 11.5'),
    pline(
      [
        [6.5, 8.5],
        [6.5, 4.5],
        [17.5, 4.5],
        [17.5, 8.5],
      ],
      [0, 2.5, 2.5, 0],
      p,
    ),
    dot(6, 18),
    dot(11, 19.5),
    dot(17, 18),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'ballpoint-pen': P(4, ['write'], press(ALL, [3.37, 20.63], 1)),
  'gel-pen': P(5, ['write'], press([0, 1, 2, 3], [3.72, 19.78], 1)),
  'mechanical-pencil': P(6, ['click'], press(0, [19.25, 4.75], 1)),
  'pencil-case': P(5, ['unzip'], lift([2, 3], [11.5, 6.95], 1)),
  'pen-holder': P(4, ['rattle'], swing([1, 2, 3], [12.21, 11], 6)),
  fineliner: P(5, ['uncap'], lift([3, 4], [16.5, 13], 1.5)),
  chalk: P(3, ['draw'], press([0, 1], [11, 10], 1)),
  'chalkboard-eraser': P(6, ['wipe'], rattle([0, 1, 2], [12, 9.75], 1.5)),
}
