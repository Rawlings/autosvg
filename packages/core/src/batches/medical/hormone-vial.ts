// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { lift, on, P, type PoseSpec, pop, pulse, swing } from '../../poses/dsl.ts'
import { path, poly, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'hormone-vial': 'medical',
  'sharps-container': 'medical',
  'pen-needle': 'medical',
}

export const recipes: Record<string, Recipe> = {
  'hormone-vial': (p) => [
    rect(8.5, 2.5, 7, 3.5, R(0.5, p, 1.75)),
    path(
      'M9.5 6L9.5 8C7.5 8.5 6.5 9.5 6.5 11.5L6.5 19.5A2 2 0 0 0 8.5 21.5L15.5 21.5A2 2 0 0 0 17.5 19.5L17.5 11.5C17.5 9.5 16.5 8.5 14.5 8L14.5 6',
    ),
    poly(
      [
        [12, 11.5],
        [14.8, 13.1],
        [14.8, 16.4],
        [12, 18],
        [9.2, 16.4],
        [9.2, 13.1],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
  ],
  'sharps-container': (p) => [
    rect(4.5, 7, 15, 3.5, R(1, p, 1.75)),
    poly(
      [
        [5.5, 10.5],
        [18.5, 10.5],
        [17.5, 21.5],
        [6.5, 21.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M8 7L8 5.5C8 4 9 3 10.5 3L13.5 3C15 3 16 4 16 5.5L16 7'),
    poly(
      [
        [12, 13],
        [15, 18],
        [9, 18],
      ],
      [0.5, 0.5, 0.5],
      p,
    ),
  ],
  'pen-needle': (p) => [
    path('M20.78 3.22L15.12 8.88'),
    poly(
      [
        [13.71, 7.46],
        [16.54, 10.29],
        [13.71, 14.54],
        [9.46, 10.29],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    poly(
      [
        [8.05, 8.88],
        [15.12, 15.95],
        [9.82, 21.25],
        [2.75, 14.18],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M9.11 12.77L6.64 15.24'),
    path('M11.23 14.89L8.76 17.36'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'hormone-vial': P(3, ['swirl'], swing([0, 1], [12, 21.5], 6), pop(2, [12, 14.75], 0.12)),
  'sharps-container': P(4, ['dispose'], swing(2, [16, 7], -15), pop(3, [12, 15.73], 0.12)),
  'pen-needle': P(
    5,
    ['twist'],
    lift([0, 1], [20.78, 3.22], 1),
    on([2, 3, 4], [8.94, 15.07], pulse(1, { t: 0.3, w: 0.7, h: -0.08 })),
  ),
}
