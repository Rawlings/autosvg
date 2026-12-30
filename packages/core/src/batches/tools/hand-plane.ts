// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, on, P, type PoseSpec, pulse } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'hand-plane': 'tools',
  'block-plane': 'tools',
  spokeshave: 'tools',
  rasp: 'tools',
  'wood-file': 'tools',
  'mortise-gauge': 'tools',
  'marking-gauge': 'tools',
  'marking-knife': 'tools',
}

export const recipes: Record<string, Recipe> = {
  'hand-plane': (p) => [
    poly(
      [
        [2.5, 14.5],
        [21.5, 14.5],
        [21.5, 19],
        [2.5, 19],
      ],
      [1, 1, 1, 1],
      p,
    ),
    round(5.5, 10, 2, p),
    path('M5.5 12L5.5 14.5'),
    pline(
      [
        [9.5, 14.5],
        [13, 7],
        [14.5, 8],
        [12.5, 14.5],
      ],
      [0, 0.5, 0.5, 0],
      p,
    ),
    path('M16.5 14.5L18 6.5C18.4 4.5 21.5 5 21 7L19.5 14.5'),
  ],
  'block-plane': (p) => [
    poly(
      [
        [2.5, 13],
        [21.5, 13],
        [21.5, 18],
        [2.5, 18],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M11.5 13C11.5 9 13.5 6.5 16 6.5S20.5 9.5 20.5 13'),
    path('M8 13L11.5 6'),
    round(4.5, 8.5, 2, p),
    path('M4.5 10.5L4.5 13'),
  ],
  spokeshave: (p) => [
    rect(7.5, 11, 9, 6, R(2, p, 3)),
    path('M10 11L10 7.5'),
    path('M14 11L14 7.5'),
    path('M7.5 12.5C6 12.5 4.8 10.5 3.5 11S3 14 4.3 14.8S6.1 15.5 7.5 15.5'),
    path('M16.5 12.5C18 12.5 19.2 10.5 20.5 11S21 14 19.7 14.8S17.9 15.5 16.5 15.5'),
  ],
  rasp: (p) => [
    path('M7.76 12.71L15.54 4.93C16.95 3.51 18.72 3.16 19.78 4.22S20.49 7.05 19.07 8.46L11.29 16.24Z'),
    poly(
      [
        [8.11, 13.06],
        [10.94, 15.89],
        [5.28, 21.55],
        [2.45, 18.72],
      ],
      [2, 2, 2, 2],
      p,
    ),
    dot(13, 11),
    dot(15, 9),
    dot(17, 7),
  ],
  'wood-file': (p) => [
    path('M7.76 12.71L15.54 4.93L19.78 4.22L19.07 8.46L11.29 16.24Z'),
    poly(
      [
        [8.11, 13.06],
        [10.94, 15.89],
        [5.28, 21.55],
        [2.45, 18.72],
      ],
      [2, 2, 2, 2],
      p,
    ),
    path('M13.06 7.4L18.01 9.53'),
    path('M10.94 9.53L15.89 11.65'),
    path('M8.82 11.65L13.77 13.77'),
  ],
  'mortise-gauge': (p) => [
    rect(5.5, 4.5, 7, 15, R(1.5, p, 3.5)),
    pline(
      [
        [5.5, 10],
        [2.5, 10],
        [2.5, 14],
        [5.5, 14],
      ],
      [0, 0.5, 0.5, 0],
      p,
    ),
    pline(
      [
        [12.5, 10],
        [21.5, 10],
        [21.5, 14],
        [12.5, 14],
      ],
      [0, 0.5, 0.5, 0],
      p,
    ),
    path('M15.5 14L15.5 18'),
    path('M19 14L19 18'),
    round(9, 12, 1.5, p),
  ],
  'marking-gauge': (p) => [
    rect(6, 6.5, 6, 13, R(1.5, p, 3)),
    pline(
      [
        [6, 11],
        [2.5, 11],
        [2.5, 15],
        [6, 15],
      ],
      [0, 0.5, 0.5, 0],
      p,
    ),
    pline(
      [
        [12, 11],
        [21.5, 11],
        [21.5, 15],
        [12, 15],
      ],
      [0, 0.5, 0.5, 0],
      p,
    ),
    path('M18.5 15L18.5 19.5'),
    path('M9 6.5L9 4.5'),
    path('M7 4.5L11 4.5'),
  ],
  'marking-knife': (p) => [
    poly(
      [
        [12.09, 10.09],
        [18.45, 3.72],
        [18.1, 9.73],
        [14.91, 12.91],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    poly(
      [
        [11.73, 9.73],
        [15.27, 13.27],
        [8.2, 20.34],
        [4.66, 16.8],
      ],
      [2, 2, 2, 2],
      p,
    ),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'hand-plane': P(
    5,
    ['slide'],
    on(ALL, [12, 12.11], pulse(1, { t: 0, w: 0.6, x: -1 }), pulse(1, { t: 0.5, w: 0.5, x: 0.8 })),
  ),
  'block-plane': P(
    5,
    ['slide'],
    on(ALL, [12, 12], pulse(1, { t: 0, w: 0.6, x: -1 }), pulse(1, { t: 0.5, w: 0.5, x: 0.8 })),
  ),
  spokeshave: P(
    5,
    ['slide'],
    on(ALL, [12, 12.25], pulse(1, { t: 0, w: 0.6, y: 1 }), pulse(1, { t: 0.5, w: 0.5, y: -0.8 })),
  ),
  rasp: P(
    5,
    ['slide'],
    on(ALL, [11.84, 12.16], pulse(1, { t: 0, w: 0.6, x: 1, y: -1 }), pulse(1, { t: 0.5, w: 0.5, x: -0.8, y: 0.8 })),
  ),
  'wood-file': P(
    5,
    ['slide'],
    on(ALL, [11.53, 12.47], pulse(1, { t: 0, w: 0.6, x: 1, y: -1 }), pulse(1, { t: 0.5, w: 0.5, x: -0.8, y: 0.8 })),
  ),
  'mortise-gauge': P(
    6,
    ['slide'],
    on([0, 5], [9, 12], pulse(1, { t: 0, w: 0.6, x: 1.2 }), pulse(1, { t: 0.5, w: 0.5, x: -0.8 })),
  ),
  'marking-gauge': P(
    6,
    ['slide'],
    on([0, 4, 5], [9, 12], pulse(1, { t: 0, w: 0.6, x: 1.2 }), pulse(1, { t: 0.5, w: 0.5, x: -0.8 })),
  ),
  'marking-knife': P(
    2,
    ['slide'],
    on(ALL, [11.93, 12.01], pulse(1, { t: 0, w: 0.6, x: -1, y: 1 }), pulse(1, { t: 0.5, w: 0.5, x: 0.8, y: -0.8 })),
  ),
}
