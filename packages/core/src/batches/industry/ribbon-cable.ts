// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, flicker, lift, P, type PoseSpec, press, swing } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'ribbon-cable': 'industry',
  'crocodile-clip': 'industry',
  'test-probe': 'industry',
  'coaxial-cable': 'industry',
  'track-light': 'industry',
  downlight: 'industry',
  'wall-sconce': 'industry',
  'pendant-shade': 'industry',
  'batten-fitting': 'industry',
  'area-light-pole': 'industry',
}

export const recipes: Record<string, Recipe> = {
  'ribbon-cable': (p) => [
    rect(4.5, 3, 14, 5, R(1, p, 2.5)),
    path('M7 8L7 12L11 16.5L11 21.5M11.5 8L11.5 12L15.5 16.5L15.5 21.5M16 8L16 12L20 16.5L20 21.5'),
    dot(8, 5.5),
  ],
  'crocodile-clip': (p) => [
    path('M2.5 5.5L12 8C14 6.8 16 6.7 18 8l3.5 2.5-2 2-2-2-2 2-2-2-2 2L2.5 8.5z'),
    path('M2.5 18.5L12 16C14 17.2 16 17.3 18 16L21.5 13.5M2.5 18.5L2.5 15.5L11.5 12.5'),
    round(8, 12, 1.5, p),
  ],
  'test-probe': (p) => [
    path('M20.07 3.93L16.54 7.46'),
    path('M13 6.05L17.95 11'),
    poly(
      [
        [14.06, 7.11],
        [16.89, 9.94],
        [9.82, 17.01],
        [6.99, 14.18],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M7.34 16.66C5.84 18.16 6.34 20.16 4 20'),
  ],
  'coaxial-cable': (p) => [
    path('M3.6 14.04L10.67 6.96L17.04 13.33L9.96 20.4'),
    poly(
      [
        [15.62, 5.55],
        [18.45, 8.38],
        [15.27, 11.56],
        [12.44, 8.73],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M17.04 6.96L20.57 3.43'),
    path('M6.08 11.56L15.27 15.1'),
  ],
  'track-light': (p) => [
    path('M2.5 3.5L21.5 3.5'),
    path('M7 3.5v4M17 3.5v4'),
    poly(
      [
        [5.5, 7.5],
        [8.5, 7.5],
        [10.5, 15],
        [3.5, 15],
      ],
      [1, 1, 1, 1],
      p,
    ),
    poly(
      [
        [15.5, 7.5],
        [18.5, 7.5],
        [20.5, 15],
        [13.5, 15],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M7 18v3M17 18v3'),
  ],
  downlight: (p) => [
    path('M2.5 9L21.5 9'),
    poly(
      [
        [7, 9],
        [9, 3.5],
        [15, 3.5],
        [17, 9],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M12 13v7M8 12.5l-3 6M16 12.5l3 6'),
  ],
  'wall-sconce': () => [
    path('M4 2.5L4 21.5'),
    path('M9 10.5L20.5 10.5A5.75 5.75 0 0 1 9 10.5Z'),
    path('M4 19L11 19C13.5 19 14.75 18 14.75 16.25'),
    path('M14.75 7L14.75 3M11 7.5L9 5M18.5 7.5L20.5 5'),
  ],
  'pendant-shade': () => [
    path('M12 4L12 9.5'),
    path('M3.5 18A8.5 8.5 0 0 1 20.5 18Z'),
    path('M9.5 18A2.5 2.5 0 0 0 14.5 18'),
  ],
  'batten-fitting': (p) => [
    rect(2.5, 7, 19, 4, R(1, p, 2)),
    path('M4 11c0 2 1.5 3.5 3.5 3.5h9c2 0 3.5-1.5 3.5-3.5'),
    path('M7 7V3M17 7V3'),
    path('M12 17.5v3.5M7 17l-1.5 3M17 17l1.5 3'),
  ],
  'area-light-pole': (p) => [
    rect(2.5, 3, 6.5, 3.5, R(1, p, 1.75)),
    rect(15, 3, 6.5, 3.5, R(1, p, 1.75)),
    path('M9 4.5h6M12 4.5v17'),
    path('M8 21.5L16 21.5'),
    path('M5.5 9.5v3M18.5 9.5v3'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'ribbon-cable': P(3, ['sway'], swing(1, [13.5, 8], 5)),
  'crocodile-clip': P(3, ['snap'], swing(0, [8, 12], -8), swing(1, [8, 12], 8)),
  'test-probe': P(4, ['press'], press(ALL, [12.04, 11.97], 1)),
  'coaxial-cable': P(4, ['pulse'], lift(2, [18.8, 3.43], 1)),
  'track-light': P(5, ['sway'], swing(2, [7, 7.5], 8), swing(3, [17, 7.5], -8)),
  downlight: P(3, ['flicker'], flicker(2, [12, 16])),
  'wall-sconce': P(4, ['flicker'], flicker(3, [14.75, 5])),
  'pendant-shade': P(3, ['swing'], swing(ALL, [12, 4], 8)),
  'batten-fitting': P(4, ['flicker'], flicker(3, [12, 19])),
  'area-light-pole': P(5, ['flicker'], flicker(4, [12, 11])),
}
