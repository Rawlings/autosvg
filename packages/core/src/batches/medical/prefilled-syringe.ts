// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, press, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'prefilled-syringe': 'medical',
  'auto-injector': 'medical',
  'transdermal-patch': 'medical',
  'sachet-powder': 'medical',
  'lozenge-tin': 'medical',
  'ointment-jar': 'medical',
  'pharmacy-balance': 'medical',
  'apothecary-jar': 'medical',
  'pill-dispenser-machine': 'medical',
}

export const recipes: Record<string, Recipe> = {
  'prefilled-syringe': (p) => [
    poly(
      [
        [12.85, 6.9],
        [17.1, 11.15],
        [10.03, 18.22],
        [5.78, 13.97],
      ],
      [1, 1, 1, 1],
      p,
    ),
    poly(
      [
        [18.86, 3.01],
        [20.99, 5.14],
        [17.45, 8.67],
        [15.33, 6.55],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M16.39 7.61L14.97 9.03M4.37 12.56L11.44 19.63M7.9 16.1L5.43 18.57M3.31 16.45L7.55 20.69'),
    path('M9.67 10.09L13.91 14.33'),
  ],
  'auto-injector': (p) => [
    poly(
      [
        [13.77, 5.28],
        [18.72, 10.23],
        [9.53, 19.42],
        [4.58, 14.47],
      ],
      [2, 2, 2, 2],
      p,
    ),
    poly(
      [
        [16.95, 3.51],
        [20.49, 7.05],
        [18.01, 9.53],
        [14.47, 5.99],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M5.64 15.54L4.58 16.6C4.01 17.16 4.01 18.15 4.93 19.07S6.84 19.99 7.4 19.42L8.46 18.36'),
    poly(
      [
        [13.06, 9.53],
        [14.83, 11.29],
        [10.94, 15.18],
        [9.17, 13.41],
      ],
      [1.2, 1.2, 1.2, 1.2],
      p,
    ),
  ],
  'transdermal-patch': (p) => [
    poly(
      [
        [3.5, 3.5],
        [20.5, 3.5],
        [20.5, 14],
        [14, 20.5],
        [3.5, 20.5],
      ],
      [4, 4, 4, 4, 4],
      p,
    ),
    path('M20.2 14L16 14C14.8 14 14 14.8 14 16L14 20.2'),
    path('M10.5 7.5L10.5 13.5M7.5 10.5L13.5 10.5'),
  ],
  'sachet-powder': () => [
    path(
      'M5.5 3L7.7 4.5L9.8 3L12 4.5L14.2 3L16.3 4.5L18.5 3L18.5 21L16.3 19.5L14.2 21L12 19.5L9.8 21L7.7 19.5L5.5 21Z',
    ),
    path('M5.5 8L18.5 8'),
    dot(10, 14),
    dot(14, 13),
    dot(12.5, 16.5),
  ],
  'lozenge-tin': (p) => [
    rect(4.5, 3, 15, 6.5, R(2.5, p, 3.25)),
    rect(2.5, 12, 19, 9.5, R(3, p, 4.75)),
    poly(
      [
        [4.7, 16.7],
        [7.2, 14.4],
        [9.7, 16.7],
        [7.2, 19],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    poly(
      [
        [9.5, 16.7],
        [12, 14.4],
        [14.5, 16.7],
        [12, 19],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    poly(
      [
        [14.3, 16.7],
        [16.8, 14.4],
        [19.3, 16.7],
        [16.8, 19],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
  ],
  'ointment-jar': (p) => [
    rect(4, 11, 16, 3.5, R(1.5, p, 1.75)),
    path('M5 14.5L5 18C5 20 6.5 21.5 8.5 21.5L15.5 21.5C17.5 21.5 19 20 19 18L19 14.5'),
    path('M6.5 11C6.5 8.5 8.5 7.5 10.5 7.5C13 7.5 13.5 6 12 3C15.5 4 17.5 6.5 17.5 11'),
  ],
  'pharmacy-balance': () => [
    path('M12 4v17M7 21h10'),
    path('M4.9 6.5L19.1 6.5'),
    path('M5 6.5L2.5 14L7.5 14ZM2.5 14C2.5 15.5 3.5 16.5 5 16.5S7.5 15.5 7.5 14'),
    path('M19 6.5L16.5 14L21.5 14ZM16.5 14C16.5 15.5 17.5 16.5 19 16.5S21.5 15.5 21.5 14'),
  ],
  'apothecary-jar': (p) => [
    round(12, 4.5, 2, p),
    rect(7.5, 6.5, 9, 3, R(1, p, 1.5)),
    path(
      'M9 9.5C9 11 5.5 11.3 5.5 14L5.5 19.5C5.5 20.7 6.3 21.5 7.5 21.5L16.5 21.5C17.7 21.5 18.5 20.7 18.5 19.5L18.5 14C18.5 11.3 15 11 15 9.5',
    ),
    rect(9, 13.5, 6, 4.5, R(1, p, 2.25)),
  ],
  'pill-dispenser-machine': (p) => [
    poly(
      [
        [4.5, 2.5],
        [19.5, 2.5],
        [19.5, 11],
        [15, 15],
        [9, 15],
        [4.5, 11],
      ],
      [1.5, 1.5, 1.5, 1.5, 1.5, 1.5],
      p,
    ),
    poly(
      [
        [7.08, 8.45],
        [11.42, 5.95],
        [12.92, 8.55],
        [8.58, 11.05],
      ],
      [1.4, 1.4, 1.4, 1.4],
      p,
    ),
    round(15.5, 7, 1.5, p),
    path('M8 18L16 18L15.3 21.5L8.7 21.5Z'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'prefilled-syringe': P(4, ['press'], press(2, [9.85, 14.15], 1)),
  'auto-injector': P(4, ['press'], press([0, 1, 2, 3], [12.13, 11.87], 1)),
  'transdermal-patch': P(3, ['pop'], pop(ALL, [12, 12], 0.1)),
  'sachet-powder': P(5, ['rattle'], rattle(ALL, [12, 12], 0.8)),
  'lozenge-tin': P(5, ['lift'], lift(0, [12, 6.25], 1)),
  'ointment-jar': P(3, ['lift'], lift(2, [12, 11], 1)),
  'pharmacy-balance': P(4, ['swing'], swing([1, 2, 3], [12, 6.5], 8)),
  'apothecary-jar': P(4, ['lift'], lift(0, [12, 4.5], 1)),
  'pill-dispenser-machine': P(4, ['rattle'], rattle([1, 2], [12.3, 8.02], 0.8)),
}
