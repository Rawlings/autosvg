// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, press, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'tea-tray': 'tools',
  'tea-cake-brick': 'tools',
  'yixing-pot': 'tools',
  'tea-scoop': 'tools',
  'honey-dipper': 'tools',
  'citrus-reamer': 'tools',
  'straw-dispenser': 'tools',
  'cup-sealer': 'tools',
  'jigger-cup': 'tools',
  'boba-scoop': 'tools',
}

export const recipes: Record<string, Recipe> = {
  'tea-tray': (p) => [
    rect(2.5, 14.5, 19, 4, R(1.5, p, 2)),
    path('M6 18.5L6 20.5'),
    path('M18 18.5L18 20.5'),
    path('M5.5 8.5C5.5 7 7 6 9 6S12.5 7 12.5 8.5L12.5 10C12.5 11.5 11 12 10 12L8 12C7 12 5.5 11.5 5.5 10Z'),
    path('M12.5 9.5L15.5 7'),
    path('M9 6L9 4'),
    poly(
      [
        [16, 10.5],
        [20.5, 10.5],
        [20, 14.5],
        [16.5, 14.5],
      ],
      [0.8, 0.8, 0.8, 0.8],
      p,
    ),
  ],
  'tea-cake-brick': (p) => [
    poly(
      [
        [3, 9],
        [7.5, 5],
        [21, 5],
        [21, 15],
        [16.5, 19],
        [3, 19],
      ],
      [1, 1, 1, 1, 1, 1],
      p,
    ),
    pline(
      [
        [3, 9],
        [16.5, 9],
        [16.5, 19],
      ],
      [0, 1, 0],
      p,
    ),
    path('M16.21 9.29L20.71 5.29'),
    path('M9.8 11C13 12.5 13 15.5 9.8 17C6.6 15.5 6.6 12.5 9.8 11Z'),
  ],
  'yixing-pot': (p) => [
    path('M7 11L17 11C19.5 13.5 19.5 17.5 16.5 20L7.5 20C4.5 17.5 4.5 13.5 7 11Z'),
    path('M8 11C8 7.5 16 7.5 16 11'),
    round(12, 6.5, 2, p),
    path('M5.23 16.04C3.5 15 3.5 12 2.5 10L4.5 9.5C5 11 5.5 12 5.91 12.45'),
    path('M18.19 12.65C22.5 12 22.5 18 18.11 18.06'),
  ],
  'tea-scoop': () => [
    path('M10.5 11L13.5 14C11 18.5 8 21 5.5 20.5C3 20 3 17.5 4 16C6 13 8 12 10.5 11Z'),
    path('M12 12.5L20.5 4'),
    path('M4 9C4 5.5 6.5 4 10 4C10 7.5 7.5 9 4 9Z'),
    dot(8, 16.5),
  ],
  'honey-dipper': (p) => [
    path('M19.22 4.28L14.62 8.88'),
    poly(
      [
        [12.15, 6.4],
        [17.1, 11.35],
        [14.97, 13.47],
        [10.03, 8.53],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    poly(
      [
        [8.96, 7.46],
        [16.04, 14.54],
        [13.91, 16.66],
        [6.84, 9.59],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    poly(
      [
        [7.9, 10.65],
        [12.85, 15.6],
        [10.73, 17.72],
        [5.78, 12.77],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M5.5 17C7 19 6.7 20.2 5.5 20.2S4 19 5.5 17Z'),
  ],
  'citrus-reamer': () => [
    path('M20.49 3.51C19.78 7.05 21.19 12.71 15.18 16.6L7.4 8.82C11.29 2.81 16.95 4.22 20.49 3.51Z'),
    path('M20.13 3.87C15.89 5.28 12.35 8.11 9.53 10.94'),
    path('M20.13 3.87C18.72 8.11 15.89 11.65 13.06 14.47'),
    path(
      'M9.88 11.29C7.76 13.41 4.93 13.41 3.51 16.24C1.96 18.93 5.07 22.04 7.76 20.49C10.59 19.07 10.59 16.24 12.71 14.12',
    ),
  ],
  'straw-dispenser': (p) => [
    rect(6, 11, 12, 10, R(2, p, 5)),
    pline(
      [
        [9, 11],
        [9, 5],
        [6, 3],
      ],
      [0, 1, 0],
      p,
    ),
    path('M12 11L12 2.5'),
    pline(
      [
        [15, 11],
        [15, 5],
        [18, 3],
      ],
      [0, 1, 0],
      p,
    ),
    path('M6 14.5L18 14.5'),
  ],
  'cup-sealer': (p) => [
    rect(3.5, 3, 17, 6, R(2, p, 3)),
    path('M5 9L5 21'),
    path('M19 9L19 21'),
    poly(
      [
        [8.5, 13],
        [15.5, 13],
        [14.3, 21],
        [9.7, 21],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M7.5 13L16.5 13'),
    path('M3 21L21 21'),
    dot(16.5, 6),
  ],
  'jigger-cup': (p) => [
    poly(
      [
        [6, 3],
        [18, 3],
        [13.5, 11.5],
        [18, 21],
        [6, 21],
        [10.5, 11.5],
      ],
      [1, 1, 1, 1, 1, 1],
      p,
    ),
    path('M10.38 11.5L13.62 11.5'),
    path('M7.89 6.5L16.11 6.5'),
  ],
  'boba-scoop': (p) => [
    path('M3 14L14 14C14 18 11.5 20.5 8.5 20.5S3 18 3 14Z'),
    path('M13 14L21 4'),
    round(6, 11.5, 1.5, p),
    round(10, 11.5, 1.5, p),
    dot(7, 17),
    dot(10, 17),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'tea-tray': P(7, ['rattle'], rattle(ALL, [12, 20.5], 0.9)),
  'tea-cake-brick': P(4, ['lift'], lift(ALL, [12, 19], 1)),
  'yixing-pot': P(5, ['swing'], swing(ALL, [2.5, 20], -8)),
  'tea-scoop': P(4, ['swing'], swing([0, 1, 3], [20.5, 4], 6)),
  'honey-dipper': P(5, ['lift'], lift(4, [5.5, 18.6], 1)),
  'citrus-reamer': P(4, ['swing'], swing(ALL, [11.79, 12.21], 10)),
  'straw-dispenser': P(5, ['lift'], lift([1, 2, 3], [12, 6.75], 1)),
  'cup-sealer': P(7, ['press'], press([0, 6], [12, 6], 1)),
  'jigger-cup': P(3, ['swing'], swing(ALL, [12, 12], 10)),
  'boba-scoop': P(6, ['swing'], swing(ALL, [21, 4], 6)),
}
