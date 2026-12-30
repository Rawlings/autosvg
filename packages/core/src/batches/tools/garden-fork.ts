// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, pop, press, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'garden-fork': 'tools',
  'garden-spade': 'tools',
  'leaf-rake': 'tools',
  'edging-knife': 'tools',
  'wheeled-seeder': 'tools',
  'garden-sieve': 'tools',
  'twine-reel': 'tools',
  'plant-label': 'tools',
  'seed-packet': 'tools',
  'seed-tray': 'tools',
  'potting-bench': 'tools',
  'kneeling-pad': 'tools',
  'garden-glove': 'tools',
  'garden-clog': 'tools',
  'rain-boot': 'tools',
}

export const recipes: Record<string, Recipe> = {
  'garden-fork': (p) => [
    rect(9, 2.5, 6, 4, R(2, p, 2)),
    path('M12 6.5L12 12.5'),
    pline(
      [
        [6.5, 21.5],
        [6.5, 12.5],
        [17.5, 12.5],
        [17.5, 21.5],
      ],
      [0, 2, 2, 0],
      p,
    ),
    path('M10.2 12.5L10.2 21.5'),
    path('M13.8 12.5L13.8 21.5'),
  ],
  'garden-spade': (p) => [
    rect(9, 2.5, 6, 4, R(2, p, 2)),
    path('M12 6.5L12 12.5'),
    path('M7 12.5L17 12.5L17 18C17 20 14.5 21.5 12 21.5S7 20 7 18Z'),
  ],
  'leaf-rake': (p) => [
    path('M21.5 2.5L12 11.5'),
    pline(
      [
        [12, 11.5],
        [11.22, 20.47],
        [12.58, 21.1],
      ],
      [0, 0.8, 0],
      p,
    ),
    pline(
      [
        [12, 11.5],
        [8.2, 19.66],
        [9.26, 20.72],
      ],
      [0, 0.8, 0],
      p,
    ),
    pline(
      [
        [12, 11.5],
        [5.64, 17.86],
        [6.27, 19.22],
      ],
      [0, 0.8, 0],
      p,
    ),
    pline(
      [
        [12, 11.5],
        [3.84, 15.3],
        [3.97, 16.8],
      ],
      [0, 0.8, 0],
      p,
    ),
    pline(
      [
        [12, 11.5],
        [3.03, 12.28],
        [2.65, 13.73],
      ],
      [0, 0.8, 0],
      p,
    ),
    path('M11.56 16.48L7.02 11.94'),
    path('M15.5 20.5C15 17.5 17 15.5 21 15.5C21 19 19 21 15.5 20.5ZM15.5 20.5L18.5 17.8'),
  ],
  'edging-knife': () => [
    path('M8.5 2.5L15.5 2.5'),
    path('M12 2.5L12 12'),
    path('M5 12L19 12C18.5 17.5 15.8 21.5 12 21.5S5.5 17.5 5 12Z'),
    path('M2.5 18.5L6.79 18.5M17.9 18.5L21.5 18.5'),
    path('M2.5 16L4 18.5L5.75 15.75M21.5 16L20 18.5L18.25 15.75'),
  ],
  'wheeled-seeder': (p) => [
    round(8, 17.5, 3.5, p),
    round(18.5, 18.5, 2.5, p),
    poly(
      [
        [9.5, 7],
        [20.5, 7],
        [18.5, 13],
        [11.5, 13],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M10.65 10.45L3.5 3.5'),
    path('M8 17.5L11.63 12.81'),
    path('M18.5 18.5L17 13'),
  ],
  'garden-sieve': () => [
    path('M3 8C3 5.5 7 3.5 12 3.5S21 5.5 21 8S17 12.5 12 12.5S3 10.5 3 8Z'),
    path('M3 8L3 11C3 13.5 7 15.5 12 15.5S21 13.5 21 11L21 8'),
    path('M9 3.76L9 12.24'),
    path('M15 3.76L15 12.24'),
    path('M3 8L21 8'),
    dot(8, 19),
    dot(12, 20.5),
    dot(16, 19),
  ],
  'twine-reel': (p) => [
    round(10.5, 10.5, 8, p),
    path('M5.36 4.37C11 6 16 11 15.64 16.63'),
    path('M2.98 7.76C8 9 11.5 13 11.89 18.38'),
    path('M18.5 10.5C13 11 8 13.5 5.36 16.63'),
    path('M17.43 6.5C14 6.5 12 7.5 10.8 8.5'),
    path('M10.5 18.5C12 21.5 15.5 22 17 20S19.5 18 21.5 20'),
  ],
  'plant-label': (p) => [
    rect(4.5, 4, 15, 8.5, R(2, p, 4.25)),
    poly(
      [
        [10, 12.5],
        [14, 12.5],
        [12, 21.5],
      ],
      [0.5, 0.5, 0.5],
      p,
    ),
    path('M8 8.2L16 8.2'),
  ],
  'seed-packet': (p) => [
    rect(5, 2.5, 14, 19, R(2, p, 7)),
    path('M5 6.5L19 6.5'),
    path('M12 17.5L12 13.5'),
    path('M12 13.5C9.5 13.5 8.5 12 8.5 10C10.8 10 12 11.5 12 13.5Z'),
    path('M12 13.5C14.5 13.5 15.5 12 15.5 10C13.2 10 12 11.5 12 13.5Z'),
  ],
  'seed-tray': (p) => [
    poly(
      [
        [2.5, 14],
        [21.5, 14],
        [20, 20],
        [4, 20],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M9 14L9 20'),
    path('M15 14L15 20'),
    path('M6 14L6 10L3.8 8M6 10L8.2 8'),
    path('M12 14L12 7L9.5 4.5M12 7L14.5 4.5'),
    path('M18 14L18 10L15.8 8M18 10L20.2 8'),
  ],
  'potting-bench': () => [
    path('M4.5 3.5L19.5 3.5'),
    path('M2.5 13L21.5 13'),
    path('M4.5 3.5L4.5 21.5M19.5 3.5L19.5 21.5M4.5 18.5L19.5 18.5'),
    path('M7 8.5L12 8.5L11 13L8 13Z'),
    path('M7 8.5L12 8.5'),
    path('M16 3.5L16 7M14.5 7L17.5 7C17.5 9.5 16.8 10.5 16 11C15.2 10.5 14.5 9.5 14.5 7Z'),
  ],
  'kneeling-pad': (p) => [
    path(
      'M6 2.5C6.5 6.5 9 10 10.5 13.5L6.5 13.5C4.5 13.5 4 14.5 3.8 15.5L2.8 20.5L5.8 20.5L7.5 17L14 17C16.5 17 17.5 15.5 17.5 13.5C17.5 9.5 12.5 6 10.5 2.5Z',
    ),
    rect(9.5, 17, 12, 4, R(2, p, 2)),
    path('M17.5 19L19.5 19'),
  ],
  'garden-glove': (p) => [
    path(
      'M8 17.5L4.5 13C3 11 5.5 9 7 11L8 12.5L8 5.5C8 3.5 11 3.5 11 5.5L11 4C11 2 14 2 14 4L14 5.5C14 3.5 17 3.5 17 5.5L17 7.5C17 6 19.5 6 19.5 8L19.5 13C19.5 15 18.5 16 17.5 17.5Z',
    ),
    rect(8, 17.5, 9.5, 4, R(1, p, 2)),
    path('M14.5 10.5C11.5 10.5 10.5 12 10.5 14.5C13 14.5 14.5 13 14.5 10.5Z'),
  ],
  'garden-clog': () => [
    path('M3 17L3 14C3 10.5 7 9 12.5 8.5C13 12 17 13.5 20 11C21.5 12.5 21.5 15 21 17Z'),
    path('M12.5 8.5C15 5.5 20 6.5 20 11'),
    dot(6.5, 13),
    dot(9.5, 12.5),
    path('M3 15L21.29 15'),
  ],
  'rain-boot': () => [
    path('M5 3L13 3L13 12C13 13.5 14 14.5 16 15C18 15.5 19 17 19 19L19 21L5 21Z'),
    path('M5 6.5L13 6.5'),
    path('M5 18L19 18'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'garden-fork': P(5, ['dig'], press(ALL, [12, 21.5], 1.5)),
  'garden-spade': P(3, ['dig'], press(ALL, [12, 21.5], 1.5)),
  'leaf-rake': P(8, ['rake'], swing([0, 1, 2, 3, 4, 5, 6], [12.08, 2.5], 8)),
  'edging-knife': P(5, ['cut'], press([0, 1, 2], [12, 21.5], 1.5)),
  'wheeled-seeder': P(6, ['roll'], rattle(ALL, [12.25, 21], 0.8)),
  'garden-sieve': P(8, ['shake'], rattle([0, 1, 2, 3, 4], [12, 9.5], 1), rattle([5, 6, 7], [12, 19.75], -1)),
  'twine-reel': P(6, ['unwind'], swing(5, [10.5, 18.5], 8)),
  'plant-label': P(3, ['sway'], swing(ALL, [12, 19.7], 6)),
  'seed-packet': P(5, ['rattle'], rattle(ALL, [12, 21.5], 1)),
  'seed-tray': P(6, ['grow'], pop(3, [6, 14], 0.15), pop(4, [12, 14], 0.15), pop(5, [18, 14], 0.15)),
  'potting-bench': P(6, ['rattle'], rattle([3, 4], [9.5, 13], 0.8)),
  'kneeling-pad': P(3, ['press'], press(0, [10.15, 20.5], 1.2)),
  'garden-glove': P(3, ['wave'], swing(ALL, [11.77, 21.5], 7)),
  'garden-clog': P(5, ['step'], swing(ALL, [21.3, 17], 6)),
  'rain-boot': P(3, ['step'], swing(ALL, [12, 21], 6)),
}
