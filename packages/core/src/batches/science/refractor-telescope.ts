// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, on, P, type PoseSpec, pop, pulse, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'refractor-telescope': 'science',
  'reflector-telescope': 'science',
  'dobsonian-telescope': 'science',
  'radio-telescope': 'science',
  'observatory-dome': 'science',
  'planetarium-projector': 'science',
  orrery: 'science',
  'armillary-sphere': 'science',
  astrolabe: 'science',
  sundial: 'science',
}

export const recipes: Record<string, Recipe> = {
  'refractor-telescope': (p) => [
    poly(
      [
        [4, 11],
        [18, 3],
        [20.5, 7.5],
        [6.5, 15.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M5.2 13.3L3.5 14.3'),
    path('M13 12L8 21'),
    path('M13 12L18 21'),
    path('M13 12L13 21'),
  ],
  'reflector-telescope': (p) => [
    poly(
      [
        [3, 11],
        [16, 2.5],
        [21, 10],
        [8, 18.5],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M14 3.8L19 11.3'),
    path('M7.5 8L5.5 5'),
    path('M4.5 5.7L6.5 4.3'),
    path('M11 16.5L7 21.5'),
    path('M13.5 15L18 21.5'),
  ],
  'dobsonian-telescope': (p) => [
    poly(
      [
        [10, 13],
        [15.5, 2.5],
        [21, 5],
        [15.5, 15.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
    pline(
      [
        [5, 13],
        [5, 20.5],
        [19, 20.5],
        [19, 13],
      ],
      [0, 2, 2, 0],
      p,
    ),
    round(12.5, 14, 2, p),
    path('M3 21.5L21 21.5'),
  ],
  'radio-telescope': () => [
    path('M5 5C3.5 10 6 14.5 9.5 15.5S17.5 15.5 19.5 12.5Z'),
    path('M12 10L18.15 3.85'),
    dot(18.5, 3.5),
    path('M11.5 15.5L9 21.5'),
    path('M11.5 15.5L16 21.5'),
    path('M6 21.5L19.5 21.5'),
  ],
  'observatory-dome': (p) => [
    path('M5 12C5 7 8 3.5 12 3.5S19 7 19 12'),
    rect(3.5, 12, 17, 8.5, R(1, p, 4.25)),
    path('M10.5 3.7L10.5 12'),
    path('M14 3.83L14 12'),
    path('M10 20.5L10 17L14 17L14 20.5'),
  ],
  'planetarium-projector': (p) => [
    path('M2.5 14C2.5 8 6.5 3.5 12 3.5S21.5 8 21.5 14'),
    dot(7, 11),
    dot(12, 8),
    dot(17, 11),
    round(12, 16.5, 2.5, p),
    path('M12 19L12 21.5'),
    path('M8 21.5L16 21.5'),
  ],
  orrery: (p) => [
    round(12, 10, 2.5, p),
    round(4.5, 7, 2, p),
    round(19, 4.5, 2, p),
    round(19, 14, 2, p),
    path('M6.37 7.7L9.6 9.1M13.7 8.2L17.53 5.86M14.2 11.2L17.24 13.06'),
    path('M12 12.5L12 21'),
    path('M7.5 21L16.5 21'),
  ],
  'armillary-sphere': (p) => [
    round(12, 10.5, 7.5, p),
    path('M4.5 10.5C4.5 12.2 7.9 13.5 12 13.5S19.5 12.2 19.5 10.5'),
    path('M4.5 18L19.5 3'),
    path('M9 3.7C8 7.7 12 14.7 17.7 15.37'),
    path('M12 18L12 21.5'),
    path('M7 21.5L17 21.5'),
  ],
  astrolabe: (p) => [
    round(12, 13.5, 8, p),
    path('M9.5 5.9C9.5 1.7 14.5 1.7 14.5 5.9'),
    round(12, 11.5, 4, p),
    path('M6.1 18.91L17.9 8.09'),
    path('M4 13.5L5.5 13.5'),
    path('M18.5 13.5L20 13.5'),
  ],
  sundial: (p) => [
    path('M2.5 16C2.5 13.5 6.8 11.5 12 11.5S21.5 13.5 21.5 16S17.2 20.5 12 20.5S2.5 18.5 2.5 16Z'),
    poly(
      [
        [9, 16],
        [15.5, 16],
        [15.5, 5],
      ],
      [0.5, 0.5, 0.5],
      p,
    ),
    round(4.5, 6, 2, p),
    path('M6.5 15L8 14.5'),
    path('M17 18L18.81 19.14'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'refractor-telescope': P(5, ['swing'], swing([0, 1], [13, 10.5], 8)),
  'reflector-telescope': P(6, ['swing'], swing([0, 1, 2, 3], [12, 12], 8)),
  'dobsonian-telescope': P(4, ['swing'], swing(0, [12.5, 14], 8)),
  'radio-telescope': P(6, ['swing'], swing([0, 1, 2], [11.5, 14], 8)),
  'observatory-dome': P(5, ['rattle'], rattle([0, 2, 3], [12, 7.75], 0.8)),
  'planetarium-projector': P(
    7,
    ['pop'],
    pop([1, 2, 3], [12, 9.5], 0.3),
    on(4, [12, 16.5], pulse(1, { t: 0.1, w: 0.6, s: 0.08 })),
  ),
  orrery: P(7, ['swing'], swing([1, 2, 3, 4], [12, 10], 12)),
  'armillary-sphere': P(6, ['rattle'], rattle([0, 1, 2, 3], [12, 10.5], 0.8)),
  astrolabe: P(6, ['swing'], swing(3, [12, 13.5], 20)),
  sundial: P(5, ['rattle'], rattle(ALL, [12, 20.5], 0.8)),
}
