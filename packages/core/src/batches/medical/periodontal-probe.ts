// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, flicker, lift, P, type PoseSpec, pop, press, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'periodontal-probe': 'medical',
  'dental-scaler': 'medical',
  'extraction-forceps': 'medical',
  'dental-syringe': 'medical',
  'suction-tip': 'medical',
  'curing-light': 'medical',
  'impression-tray': 'medical',
  'dental-mold': 'medical',
  articulator: 'medical',
}

export const recipes: Record<string, Recipe> = {
  'periodontal-probe': (p) => [
    poly(
      [
        [9.47, 10.9],
        [11.95, 13.38],
        [4.88, 20.45],
        [2.4, 17.97],
      ],
      [1.75, 1.75, 1.75, 1.75],
      p,
    ),
    path('M10.54 11.96L18 4.5'),
    path('M18 4.5L21.06 10.62'),
    path('M17.8 8.5L21.3 6.75'),
    path('M19.3 11.5L21.06 10.62'),
  ],
  'dental-scaler': (p) => [
    poly(
      [
        [14.19, 7.58],
        [16.67, 10.06],
        [10.31, 16.42],
        [7.83, 13.94],
      ],
      [1.75, 1.75, 1.75, 1.75],
      p,
    ),
    path('M15.28 8.69L19.5 4.5L19.5 8.5'),
    path('M8.96 15.06L4.5 19.5L4.5 15.5'),
  ],
  'extraction-forceps': (p) => [
    path('M7 21.5C7 17 9 15 12 12.5C14 10.8 15.5 9 15.5 6.5C15.5 4.8 14.8 3.5 13.5 2.5'),
    path('M17 21.5C17 17 15 15 12 12.5C10 10.8 8.5 9 8.5 6.5C8.5 4.8 9.2 3.5 10.5 2.5'),
    round(12, 12.5, 2, p),
  ],
  'dental-syringe': (p) => [
    round(5.5, 19, 2.5, p),
    path('M7 17L8.5 15.5'),
    path('M6 13L11 18'),
    poly(
      [
        [13.41, 7.76],
        [16.24, 10.59],
        [10.23, 16.6],
        [7.4, 13.77],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M14.82 9.18L21 3'),
  ],
  'suction-tip': (p) => [
    path('M20 21.5V9C20 5 17 2.5 13 2.5S6 5 6 9V11.5'),
    path('M15.5 21.5V9C15.5 7.8 14.5 7 13 7S10.5 7.8 10.5 9V11.5'),
    rect(4.5, 11.5, 7.5, 4, R(1.5, p, 2)),
    path('M8.25 21.5L8.25 18'),
    path('M6 20L8.25 18L10.5 20'),
  ],
  'curing-light': (p) => [
    rect(10.5, 4.5, 11, 6, R(2.5, p, 3)),
    path('M10.5 7.5H9C6.5 7.5 5 9 5 11.5V12.5'),
    path('M10.5 3L10.5 12'),
    poly(
      [
        [13.5, 10.5],
        [18.5, 10.5],
        [20, 21.5],
        [15, 21.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M3.5 15L2.5 17.5'),
    path('M6.5 15L7.5 17.5'),
  ],
  'impression-tray': (p) => [
    path(
      'M3 4.5C3 3.7 3.7 3 4.5 3H7C7.8 3 8.5 3.7 8.5 4.5V10C8.5 12.5 10 14 12 14S15.5 12.5 15.5 10V4.5C15.5 3.7 16.2 3 17 3H19.5C20.3 3 21 3.7 21 4.5V10C21 15.5 17 18.5 12 18.5S3 15.5 3 10z',
    ),
    rect(10, 18.5, 4, 3, R(1, p, 1.5)),
    dot(6, 9),
    dot(18.5, 9),
    dot(12, 16.5),
  ],
  'dental-mold': (p) => [
    path('M4.15 10.06C3.5 5 7.75 5 7.75 9C7.75 4 12 4 12 9C12 4 16.25 4 16.25 9C16.25 5 20.5 5 19.85 10.06'),
    poly(
      [
        [3.5, 10],
        [20.5, 10],
        [21.5, 13],
        [19, 18.5],
        [5, 18.5],
        [2.5, 13],
      ],
      [1.5, 1.5, 1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M6 14.5L18 14.5'),
  ],
  articulator: (p) => [
    rect(3, 18, 18, 3.5, R(1, p, 1.75)),
    pline(
      [
        [5, 18],
        [5, 3],
        [20, 3],
      ],
      [0, 2, 0],
      p,
    ),
    path('M9.5 3V7C9.5 9.5 13 9.5 13 7C13 9.5 16.5 9.5 16.5 7C16.5 9.5 20 9.5 20 7V3'),
    path('M9.5 18V14.5C9.5 12 13 12 13 14.5C13 12 16.5 12 16.5 14.5C16.5 12 20 12 20 14.5V18'),
    round(5, 10.5, 1.5, p),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'periodontal-probe': P(5, ['swing'], swing(ALL, [3.12, 19.73], 6)),
  'dental-scaler': P(3, ['swing'], swing(ALL, [12, 12], 6)),
  'extraction-forceps': P(3, ['press'], swing(0, [11.25, 12], 5), swing(1, [12.75, 12], -5)),
  'dental-syringe': P(5, ['press'], lift([0, 1], [5.75, 18.5], -1)),
  'suction-tip': P(5, ['drip'], lift([3, 4], [8.25, 19.75], -1)),
  'curing-light': P(6, ['flicker'], flicker([4, 5], [5, 15])),
  'impression-tray': P(5, ['press'], press(ALL, [12, 3], 1)),
  'dental-mold': P(3, ['pop'], pop(ALL, [12, 18.5], 0.08)),
  articulator: P(5, ['press'], swing([1, 2], [5, 10.5], 5)),
}
