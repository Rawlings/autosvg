// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, rattle, swing } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'clutch-disc': 'transport',
  'pressure-plate': 'transport',
  gearbox: 'transport',
  'transmission-shaft': 'transport',
  'drive-shaft': 'transport',
  'cv-joint': 'transport',
  'universal-joint': 'transport',
  differential: 'transport',
  axle: 'transport',
  'wheel-hub': 'transport',
}

export const recipes: Record<string, Recipe> = {
  'clutch-disc': (p) => [
    round(12, 12, 9, p),
    round(12, 12, 2.5, p),
    path('M10 6.5L14 6.5'),
    path('M17.5 10L17.5 14'),
    path('M14 17.5L10 17.5'),
    path('M6.5 14L6.5 10'),
  ],
  'pressure-plate': (p) => [
    round(12, 12, 9, p),
    round(12, 12, 2.5, p),
    path(
      'M12 9.5V5.5M12 14.5v4M9.5 12h-4M14.5 12h4M10.2 10.2L7.4 7.4M13.8 10.2l2.8-2.8M13.8 13.8l2.8 2.8M10.2 13.8l-2.8 2.8',
    ),
  ],
  gearbox: (p) => [
    path('M5 7v10M12 7v10M19 7v5H5'),
    round(5, 5, 2, p),
    round(12, 5, 2, p),
    round(19, 5, 2, p),
    round(5, 19, 2, p),
    round(12, 19, 2, p),
  ],
  'transmission-shaft': (p) => [
    rect(4.5, 5, 3.5, 14, R(1, p, 1.75)),
    rect(10.5, 8, 3, 8, R(1, p, 1.5)),
    rect(16, 6.5, 3.5, 11, R(1, p, 1.75)),
    path('M2.5 12h2M8 12h2.5M13.5 12H16M19.5 12h2'),
  ],
  'drive-shaft': (p) => [
    poly(
      [
        [7.76, 13.41],
        [13.41, 7.76],
        [16.24, 10.59],
        [10.59, 16.24],
      ],
      [1, 1, 1, 1],
      p,
    ),
    pline(
      [
        [2.81, 14.83],
        [5.99, 11.65],
        [12.35, 18.01],
        [9.17, 21.19],
      ],
      [0, 2, 2, 0],
      p,
    ),
    pline(
      [
        [14.83, 2.81],
        [11.65, 5.99],
        [18.01, 12.35],
        [21.19, 9.17],
      ],
      [0, 2, 2, 0],
      p,
    ),
    round(7, 17, 1.5, p),
    round(17, 7, 1.5, p),
  ],
  'cv-joint': () => [
    path('M2.5 12H4'),
    path('M4 7.5C4 6.5 4.7 6 5.5 6H10v12H5.5C4.7 18 4 17.5 4 16.5z'),
    path('M10 7L12 8.5L13.5 7.5L15 10L16.5 9.5L17.5 10.5L17.5 13.5L16.5 14.5L15 14L13.5 16.5L12 15.5L10 17Z'),
    path('M17.5 12L21.5 12'),
  ],
  'universal-joint': (p) => [
    rect(9.5, 3, 5, 3.5, R(1, p, 1.75)),
    rect(9.5, 17.5, 5, 3.5, R(1, p, 1.75)),
    rect(3, 9.5, 3.5, 5, R(1, p, 1.75)),
    rect(17.5, 9.5, 3.5, 5, R(1, p, 1.75)),
    round(12, 12, 2.5, p),
    path('M12 6.5v3M12 14.5v3M6.5 12h3M14.5 12h3'),
  ],
  differential: (p) => [
    round(12, 14, 5, p),
    round(12, 14, 1.5, p),
    path('M3 14L7 14M17 14L21 14M3 10L3 18M21 10L21 18'),
    path('M12 9L12 5.5M9 5.5L15 5.5'),
  ],
  axle: (p) => [rect(3, 5, 4, 14, R(2, p, 2)), rect(17, 5, 4, 14, R(2, p, 2)), path('M7 12L17 12')],
  'wheel-hub': (p) => [
    rect(9, 3.5, 3, 17, R(1.5, p, 1.5)),
    path('M4 7.5L9 7.5'),
    path('M4 16.5L9 16.5'),
    rect(12, 7, 6, 10, R(2, p, 3)),
    path('M18 12L21 12'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'clutch-disc': P(6, ['swing'], swing(ALL, [12, 12], 20)),
  'pressure-plate': P(3, ['press'], pop([1, 2], [12, 12], 0.12)),
  gearbox: P(6, ['rattle'], rattle(ALL, [12, 12], 0.8)),
  'transmission-shaft': P(4, ['rattle'], rattle(ALL, [12, 12], 0.8)),
  'drive-shaft': P(5, ['rattle'], rattle(ALL, [12, 12], 0.8)),
  'cv-joint': P(4, ['swing'], swing(ALL, [12, 12], 6)),
  'universal-joint': P(6, ['swing'], swing(ALL, [12, 12], 20)),
  differential: P(4, ['rattle'], rattle([0, 1], [12, 14], 0.8)),
  axle: P(3, ['bounce'], lift(ALL, [12, 19], 1)),
  'wheel-hub': P(5, ['rattle'], rattle(ALL, [12.5, 12], 0.8)),
}
