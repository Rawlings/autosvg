// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, on, P, type PoseSpec, pop, press, pulse, swing } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  trocar: 'medical',
  laparoscope: 'medical',
  'surgical-robot': 'medical',
  'operating-table': 'medical',
  'surgical-light': 'medical',
  'anesthesia-machine': 'medical',
  'anesthesia-mask': 'medical',
  'surgical-cap': 'medical',
  'surgical-gown': 'medical',
  'surgical-mask': 'medical',
}

export const recipes: Record<string, Recipe> = {
  trocar: (p) => [
    rect(7, 2.5, 10, 4, R(2, p, 2)),
    rect(9.5, 6.5, 5, 4, R(1, p, 2)),
    path('M14.5 8.5L18 8.5'),
    poly(
      [
        [10.5, 10.5],
        [13.5, 10.5],
        [13.5, 18],
        [12, 21.5],
        [10.5, 18],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
  ],
  laparoscope: (p) => [
    poly(
      [
        [13.41, 9.17],
        [15.18, 10.94],
        [5.64, 20.49],
        [3.87, 18.72],
      ],
      [1, 1, 1, 1],
      p,
    ),
    poly(
      [
        [16.6, 3.16],
        [20.84, 7.4],
        [16.24, 12],
        [12, 7.76],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M14.3 5.46L11.82 2.98'),
  ],
  'surgical-robot': (p) => [
    rect(8, 2.5, 8, 5, R(1.5, p, 2.5)),
    path('M8 5L6 5L3.5 11.5L6.5 18M16 5L18 5L20.5 11.5L17.5 18'),
    path('M12 7.5L12 18'),
    path('M4.8 21L6.5 18L9 20.5M10.3 20.5L12 18L13.7 20.5M19.2 21L17.5 18L15 20.5'),
  ],
  'operating-table': (p) => [
    poly(
      [
        [2.5, 4],
        [7.5, 7.5],
        [21.5, 7.5],
        [21.5, 11],
        [6.5, 11],
        [2.5, 8],
      ],
      [1, 1, 1, 1, 1, 1],
      p,
    ),
    rect(10.5, 11, 4, 5.5, R(0.5, p, 2)),
    poly(
      [
        [8.5, 16.5],
        [16.5, 16.5],
        [18.5, 19.5],
        [6.5, 19.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
  ],
  'surgical-light': (p) => [
    path('M8 2.5L16 2.5'),
    path('M12 2.5L12 7'),
    path('M3 14c0-4 4-7 9-7s9 3 9 7z'),
    path('M8 17.5L7 20.5M12 17.5L12 21M16 17.5L17 20.5'),
    round(12, 10.5, 1, p),
  ],
  'anesthesia-machine': (p) => [
    rect(4, 2.5, 12, 7.5, R(1.5, p, 3.75)),
    path('M6.5 6.2L8.5 6.2L9.8 4.2L11.6 8.2L13 6.2L14 6.2'),
    rect(4, 10, 12, 8, R(1.5, p, 4)),
    path('M16 11.5C19 11.5 20.5 13 20.5 15.5S19 19.5 16 16.5'),
    dot(6.5, 21),
    dot(13.5, 21),
  ],
  'anesthesia-mask': (p) => [
    path('M12 7.5C15.5 7.5 20.5 15.5 20.5 19C20.5 21 16.5 21.5 12 21.5S3.5 21 3.5 19C3.5 15.5 8.5 7.5 12 7.5Z'),
    path('M12 11.5C14 11.5 16.8 16 16.8 17.7C16.8 18.7 14.5 19 12 19S7.2 18.7 7.2 17.7C7.2 16 10 11.5 12 11.5Z'),
    rect(9.5, 2.5, 5, 5, R(1, p, 2.5)),
  ],
  'surgical-cap': (p) => [
    path('M4.94 15.94C0.5 11 4.5 4.5 12 4.5S23.5 11 19.06 15.94'),
    rect(4.5, 15.5, 15, 4, R(1.5, p, 2)),
    path('M8.5 15.5L8.5 12.5M12 15.5L12 11.5M15.5 15.5L15.5 12.5'),
  ],
  'surgical-gown': () => [
    path(
      'M15 3L19.5 5.5L21.5 13.5L18.5 14.5L16.5 9L17.5 21.5L6.5 21.5L7.5 9L5.5 14.5L2.5 13.5L4.5 5.5L9 3C9 7 15 7 15 3Z',
    ),
    path('M7.1 14L16.9 14'),
    path('M13 14L13 18M13 14L15 17.5'),
  ],
  'surgical-mask': () => [
    path('M6.5 6C10 7.5 14 7.5 17.5 6L17.5 16C14 19 10 19 6.5 16Z'),
    path('M9 10.5L15 10.5'),
    path('M9 13.8L15 13.8'),
    path('M6.5 7C1.5 6.5 1.5 15.5 6.5 15'),
    path('M17.5 7C22.5 6.5 22.5 15.5 17.5 15'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  trocar: P(4, ['insert'], lift(ALL, [12.5, 20.73], 1), lift(3, [12, 15.62], 0.8)),
  laparoscope: P(3, ['probe'], lift(ALL, [4.28, 20.08], 1), swing(2, [13.06, 4.22], 8)),
  'surgical-robot': P(4, ['operate'], swing([1, 3], [12, 5], 4), lift(2, [12, 12.75], 1)),
  'operating-table': P(
    3,
    ['raise'],
    lift(0, [12, 7.96], -1.2),
    on(1, [12.5, 16.5], pulse(1, { t: 0, w: 0.8, v: 0.1 })),
  ),
  'surgical-light': P(5, ['shine'], swing([2, 3, 4], [12, 7], 8), pop(3, [12, 17.5], 0.12)),
  'anesthesia-machine': P(
    6,
    ['monitor'],
    on(1, [10.25, 6.2], pulse(1, { t: 0, w: 0.6, x: 1 })),
    swing(3, [16, 11.5], 8),
  ),
  'anesthesia-mask': P(3, ['breathe'], pop(1, [12, 19], 0.1), lift(2, [12, 5], 1)),
  'surgical-cap': P(3, ['fit'], press(ALL, [12, 19.5], 1), on(0, [12, 15.94], pulse(1, { t: 0.3, w: 0.7, v: 0.08 }))),
  'surgical-gown': P(3, ['don'], swing(ALL, [12, 3], 4), swing(2, [13, 14], 8)),
  'surgical-mask': P(
    5,
    ['fit'],
    pop([0, 1, 2], [12, 12.13], 0.08),
    on([3, 4], [12, 11], pulse(1, { t: 0.3, w: 0.7, s: 0.06 })),
  ),
}
