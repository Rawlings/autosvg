// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, flicker, lift, P, type PoseSpec, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'steering-wheel': 'transport',
  'car-tire': 'transport',
  'car-battery': 'transport',
  'spark-plug': 'transport',
  engine: 'transport',
  piston: 'transport',
  'gear-shift': 'transport',
  'brake-disc': 'transport',
  'exhaust-pipe': 'transport',
}

export const recipes: Record<string, Recipe> = {
  'steering-wheel': (p) => [
    round(12, 12, 9, p),
    round(12, 12, 2.5, p),
    path('M3.2 10c3 0 5 .5 6.5 1'),
    path('M20.8 10c-3 0-5 .5-6.5 1'),
    path('M12 14.5L12 21'),
  ],
  'car-tire': () => [
    path('M14.5 2.5C18.1 2.5 21 6.75 21 12S18.1 21.5 14.5 21.5S8 17.25 8 12S10.9 2.5 14.5 2.5Z'),
    path('M14.5 2.5L9.5 2.5C5.9 2.5 3 6.75 3 12S5.9 21.5 9.5 21.5L14.5 21.5'),
    path('M14.5 7.5C16.2 7.5 17.5 9.5 17.5 12S16.2 16.5 14.5 16.5S11.5 14.5 11.5 12S12.8 7.5 14.5 7.5Z'),
    path('M4 7L8.49 8.36M3 12L8 12M4 17L8.49 15.64'),
  ],
  'car-battery': (p) => [
    rect(3, 7.5, 18, 12, R(2, p, 6)),
    path('M6 7.5L6 5L9.5 5L9.5 7.5'),
    path('M14.5 7.5L14.5 5L18 5L18 7.5'),
    path('M6.5 13.5L10.5 13.5'),
    path('M13.5 13.5L17.5 13.5'),
    path('M15.5 11.5L15.5 15.5'),
  ],
  'spark-plug': (p) => [
    poly(
      [
        [18.22, 2.66],
        [20.34, 4.78],
        [17.86, 7.26],
        [15.74, 5.14],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path(
      'M11.85 8.32L14.33 5.84C14.89 5.28 15.88 5.28 16.45 5.84L17.16 6.55C17.72 7.12 17.72 8.11 17.16 8.67L14.68 11.15M13.62 6.55L16.45 9.38',
    ),
    poly(
      [
        [9.38, 5.84],
        [17.16, 13.62],
        [13.97, 16.8],
        [6.2, 9.03],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path(
      'M7.61 10.44L5.14 12.91C4.71 13.34 4.71 13.9 5.14 14.33L8.67 17.86C9.1 18.29 9.66 18.29 10.09 17.86L12.56 15.39',
    ),
    path('M6.9 16.1L5.84 17.16'),
    pline(
      [
        [9.38, 18.18],
        [6.55, 21.4],
        [4.08, 18.92],
      ],
      [0, 1, 0],
      p,
    ),
  ],
  engine: (p) => [
    poly(
      [
        [6, 8.5],
        [15, 8.5],
        [18, 11],
        [20, 11],
        [20, 9.5],
        [21.5, 9.5],
        [21.5, 18],
        [20, 18],
        [20, 16.5],
        [18, 16.5],
        [16, 18.5],
        [9, 18.5],
        [6, 15.5],
      ],
      [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
      p,
    ),
    path('M2.5 10L2.5 16'),
    path('M2.5 13L6 13'),
    path('M8 5L14 5'),
    path('M11 5L11 8.5'),
  ],
  piston: (p) => [
    rect(4.5, 2.5, 15, 9, R(1.5, p, 4.5)),
    path('M4.5 5L19.5 5'),
    path('M4.5 7.5L19.5 7.5'),
    path('M10.5 11.5L10.1 15.1M13.5 11.5L13.9 15.1'),
    round(12, 18, 3.5, p),
    round(12, 18, 1, p),
  ],
  'gear-shift': (p) => [
    round(6, 5, 2, p),
    round(12, 5, 2, p),
    round(18, 5, 2, p),
    round(6, 19, 2, p),
    round(12, 19, 2, p),
    path('M6 7L6 17'),
    path('M12 7L12 17'),
    pline(
      [
        [18, 7],
        [18, 12],
        [6, 12],
      ],
      [0, 1, 0],
      p,
    ),
  ],
  'brake-disc': (p) => [
    round(11, 12.5, 8.5, p),
    round(11, 12.5, 3, p),
    dot(11, 7),
    dot(6, 12.5),
    dot(11, 18),
    path('M14 3.5C18 4.5 21 8 21.5 12L17 12.5C16.5 10.5 15 8.5 13 7.5Z'),
  ],
  'exhaust-pipe': (p) => [
    rect(2.5, 14.5, 13, 5, R(2.5, p, 2.5)),
    pline(
      [
        [15, 15.5],
        [21.5, 15.5],
        [21.5, 18.5],
        [15, 18.5],
      ],
      [0, 0.5, 0.5, 0],
      p,
    ),
    round(17, 9.5, 1.5, p),
    round(19, 6, 1, p),
    pline(
      [
        [6, 14.5],
        [6, 10.5],
        [2.5, 10.5],
      ],
      [0, 1, 0],
      p,
    ),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'steering-wheel': P(5, ['swing'], swing(ALL, [12, 12], 25)),
  'car-tire': P(4, ['rumble'], rattle(ALL, [12, 12], 0.8)),
  'car-battery': P(6, ['bounce'], lift(ALL, [12, 19.5], 1)),
  'spark-plug': P(6, ['rattle'], flicker(4, [6.37, 16.63])),
  engine: P(5, ['rumble'], rattle(ALL, [12, 18.5], 0.8)),
  piston: P(6, ['pump'], lift(ALL, [12, 12], 1.5)),
  'gear-shift': P(8, ['swing'], swing(ALL, [12, 12], 6)),
  'brake-disc': P(6, ['swing'], swing([0, 1, 2, 3, 4], [11, 12.5], 30)),
  'exhaust-pipe': P(5, ['rumble'], rattle(ALL, [2.5, 12.25], 0.8)),
}
