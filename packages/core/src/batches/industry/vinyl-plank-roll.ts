// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, flicker, lift, P, type PoseSpec, pop, press, rattle } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'vinyl-plank-roll': 'industry',
  'carpet-roll': 'industry',
  'underlay-roll': 'industry',
  'mosaic-sheet': 'industry',
  'hex-tile': 'industry',
  'subway-tile': 'industry',
  'threshold-strip': 'industry',
  'skirting-board': 'industry',
  'grout-bag': 'industry',
  'adhesive-trowel-bucket': 'industry',
}

export const recipes: Record<string, Recipe> = {
  'vinyl-plank-roll': (p) => [
    rect(3.5, 2.5, 17, 7, R(3.5, p, 3.5)),
    path('M17 2.5C14.5 3.5 14.5 8.5 17 9.5'),
    poly(
      [
        [5.5, 9.5],
        [18.5, 9.5],
        [21.5, 21.5],
        [2.5, 21.5],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M9.5 9.5L9.5 21.5M14.5 9.5L14.5 21.5'),
    path('M3.5 17.5L9.5 17.5M9.5 13.5L14.5 13.5M14.5 15.5L20 15.5'),
  ],
  'carpet-roll': (p) => [
    path(
      'M7 7.5C8.5 7.5 8.5 9.5 6.5 9.5S4 7.5 5 6S9 4 10 6.5S9.5 12 6.5 12S2.5 10 2.5 7.5S4.5 3 7 3L18 3C21.5 3 21.5 12 18 12L7.37 12',
    ),
    pline(
      [
        [7.5, 12],
        [5, 18.5],
        [18, 18.5],
        [19.74, 10.98],
      ],
      [0, 0.5, 0.5, 0],
      p,
    ),
    path('M6.5 18.5L6.5 21.5M10 18.5L10 21.5M13.5 18.5L13.5 21.5M17 18.5L17 21.5'),
  ],
  'underlay-roll': () => [
    path('M5 6.5C5 2 19 2 19 6.5S5 11 5 6.5Z'),
    path('M5 6.5L5 17.5C5 22 19 22 19 17.5L19 6.5'),
    path('M10 6.5C10 5 14 5 14 6.5'),
    path('M5 13C6.75 11.5 8.5 14.5 10.25 13S13.75 14.5 15.5 13S18 12 19 13'),
    path('M5 17C6.75 15.5 8.5 18.5 10.25 17S13.75 18.5 15.5 17S18 16 19 17'),
  ],
  'mosaic-sheet': (p) => [
    rect(3, 3, 18, 18, R(2, p, 9)),
    path('M3 10L9 8.5L11 3M9 8.5L12 15L9.5 21M12 15L17 13L21 15.5M17 13L15 7.5L17 3M15 7.5L9 8.5'),
  ],
  'hex-tile': (p) => [
    poly(
      [
        [12, 2.5],
        [16.5, 5],
        [16.5, 10.2],
        [12, 12.8],
        [7.5, 10.2],
        [7.5, 5],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    pline(
      [
        [7.5, 10.2],
        [3, 12.8],
        [3, 18],
        [7.5, 20.6],
        [12, 18],
        [12, 12.8],
      ],
      [0, 0.5, 0.5, 0.5, 0.5, 0],
      p,
    ),
    pline(
      [
        [16.5, 10.2],
        [21, 12.8],
        [21, 18],
        [16.5, 20.6],
        [12, 18],
      ],
      [0, 0.5, 0.5, 0.5, 0],
      p,
    ),
  ],
  'subway-tile': (p) => [
    rect(2.5, 4.5, 19, 15, R(1.5, p, 7.5)),
    path('M2.5 9.5L21.5 9.5M2.5 14.5L21.5 14.5'),
    path('M12 4.5L12 9.5M7.5 9.5L7.5 14.5M16.5 9.5L16.5 14.5M12 14.5L12 19.5'),
    path('M4.75 7L6.5 7'),
  ],
  'threshold-strip': (p) => [
    rect(2.5, 2.5, 19, 19, R(1, p, 9.5)),
    path('M9.5 2.5L9.5 21.5M14.5 2.5L14.5 21.5'),
    path('M2.5 9L9.5 9M2.5 15.5L9.5 15.5'),
    path('M14.5 11L21.5 5M14.5 18.5L21.5 12.5'),
    dot(12, 7),
    dot(12, 17),
  ],
  'skirting-board': (p) => [
    path('M8 2.5L8 11'),
    pline(
      [
        [2.5, 14.5],
        [8, 11],
        [21.5, 11],
      ],
      [0, 0.5, 0],
      p,
    ),
    pline(
      [
        [2.5, 17],
        [8, 13.5],
        [21.5, 13.5],
      ],
      [0, 0.5, 0],
      p,
    ),
    pline(
      [
        [2.5, 21.5],
        [8, 18],
        [21.5, 18],
      ],
      [0, 0.5, 0],
      p,
    ),
    path('M12.5 18L14.5 21.5M17.5 18L20.5 21.5'),
  ],
  'grout-bag': (p) => [
    path('M9.17 12.29L10.03 4.96C10.69 6.64 15.6 10.08 17.41 10.12L10.81 13.44Z'),
    path('M11.39 6.52L12.86 2.67C13.93 4.63 17.53 4.72 18.6 6.68L15.48 9.39'),
    poly(
      [
        [9.17, 12.29],
        [10.81, 13.44],
        [7.98, 15.73],
      ],
      [0.5, 0.5, 0.5],
      p,
    ),
    pline(
      [
        [2.5, 18],
        [6, 18],
        [6, 21.5],
      ],
      [0, 0.5, 0],
      p,
    ),
    pline(
      [
        [21.5, 18],
        [11, 18],
        [11, 21.5],
      ],
      [0, 0.5, 0],
      p,
    ),
  ],
  'adhesive-trowel-bucket': (p) => [
    poly(
      [
        [2.5, 11.5],
        [11.5, 11.5],
        [10.5, 21.5],
        [3.5, 21.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M3.5 11.5C3.5 6 10.5 6 10.5 11.5'),
    poly(
      [
        [14, 9],
        [21.5, 9],
        [21.5, 19],
        [19.63, 17],
        [17.75, 19],
        [15.88, 17],
        [14, 19],
      ],
      [0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3],
      p,
    ),
    path('M15.75 9L15.75 3.5L19.75 3.5L19.75 9'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'vinyl-plank-roll': P(5, ['lift'], lift([2, 3, 4], [12, 9.5], 0.9)),
  'carpet-roll': P(3, ['rattle'], rattle(ALL, [11.56, 12.25], 0.8)),
  'underlay-roll': P(5, ['rattle'], rattle(2, [12, 6], 0.9)),
  'mosaic-sheet': P(2, ['rattle'], rattle(1, [12, 12], 0.8)),
  'hex-tile': P(3, ['pop'], pop(0, [12, 7.5], 0.08)),
  'subway-tile': P(4, ['flicker'], flicker(3, [5.5, 7])),
  'threshold-strip': P(6, ['lift'], lift([1, 4, 5], [12, 21.5], 1)),
  'skirting-board': P(5, ['rattle'], rattle(ALL, [12, 21.5], 0.8)),
  'grout-bag': P(5, ['press'], press([0, 1, 2], [13.56, 14.74], 1)),
  'adhesive-trowel-bucket': P(4, ['rattle'], rattle([2, 3], [17.5, 10], 0.9)),
}
