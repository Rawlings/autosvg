// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, on, P, type PoseSpec, pop, pulse, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'sliding-bevel': 'tools',
  'combination-square': 'tools',
  'try-square': 'tools',
  'framing-square': 'tools',
  'coping-saw': 'tools',
  'japanese-pull-saw': 'tools',
  'dovetail-saw': 'tools',
  'miter-saw': 'tools',
}

export const recipes: Record<string, Recipe> = {
  'sliding-bevel': (p) => [
    rect(2.5, 15, 14, 6, R(2.5, p, 3)),
    poly(
      [
        [5.5, 15],
        [16.5, 3.5],
        [21.5, 3.5],
        [10.5, 15],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    dot(8, 18),
  ],
  'combination-square': (p) => [
    rect(15, 2.5, 5, 19, R(1, p, 2.5)),
    poly(
      [
        [15, 10],
        [15, 18],
        [4.5, 18],
        [4.5, 15.5],
        [10, 10],
      ],
      [1, 1, 1, 1, 1],
      p,
    ),
    round(10.5, 14.5, 1.5, p),
    path('M20 5.5L17.5 5.5'),
    path('M20 8.5L18 8.5'),
  ],
  'try-square': (p) => [
    rect(3, 15, 17, 6, R(1.5, p, 3)),
    rect(5.5, 3, 4.5, 12, R(0.5, p, 2.25)),
    dot(6.5, 18),
    dot(10.5, 18),
    path('M10 6L8 6'),
    path('M10 9.5L8 9.5'),
  ],
  'framing-square': (p) => [
    poly(
      [
        [3.5, 3],
        [8.5, 3],
        [8.5, 16.5],
        [21, 16.5],
        [21, 21.5],
        [3.5, 21.5],
      ],
      [1, 1, 1, 1, 1, 1],
      p,
    ),
    path('M8.5 6.5L6.5 6.5'),
    path('M8.5 11.5L6.5 11.5'),
    path('M12.5 16.5L12.5 18.5'),
    path('M16.5 16.5L16.5 18.5'),
  ],
  'coping-saw': (p) => [
    pline(
      [
        [9.5, 18],
        [9.5, 4.5],
        [21.5, 4.5],
        [21.5, 18],
      ],
      [0, 3, 3, 0],
      p,
    ),
    path('M9.5 18L21.5 18'),
    rect(2.5, 16.5, 7, 3.5, R(1.75, p, 1.75)),
    dot(12, 18),
    dot(19, 18),
  ],
  'japanese-pull-saw': (p) => [
    poly(
      [
        [2.01, 19.36],
        [9.09, 12.29],
        [11.56, 14.77],
        [4.49, 21.84],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M9.09 12.29L15.1 2.75L21.46 9.11L18.63 9.11L18.63 11.94L15.8 11.94L15.8 14.77L12.97 14.77L12.27 15.47Z'),
  ],
  'dovetail-saw': (p) => [
    path('M9.5 7C6.5 5.5 2.5 6 2.5 9.5S3.5 18.5 6 18.5S9.5 17 9.5 14Z'),
    path('M5.5 10L5.5 13.5'),
    rect(9.5, 8, 12, 3, R(1, p, 1.5)),
    path('M9.5 11L21.5 11L21.5 17.5L19.5 15L17.5 17.5L15.5 15L13.5 17.5L11.5 15L9.5 15.5Z'),
  ],
  'miter-saw': (p) => [
    rect(2.5, 17.5, 19, 4, R(1, p, 2)),
    round(9.5, 11.5, 6, p),
    dot(9.5, 11.5),
    pline(
      [
        [17.5, 17.5],
        [17.5, 10],
        [12.59, 6.35],
      ],
      [0, 2, 0],
      p,
    ),
    path('M14 7.5L18.5 3.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'sliding-bevel': P(3, ['swing'], swing(1, [8, 18], -10)),
  'combination-square': P(
    5,
    ['slide'],
    on([1, 2], [9.75, 14], pulse(1, { t: 0, w: 0.6, y: -1.2 }), pulse(1, { t: 0.5, w: 0.5, y: 1 })),
  ),
  'try-square': P(6, ['pop'], pop(ALL, [3, 21], 0.1)),
  'framing-square': P(5, ['pop'], pop(ALL, [3.5, 21.5], 0.1)),
  'coping-saw': P(
    5,
    ['slide'],
    on(ALL, [12, 12.25], pulse(1, { t: 0, w: 0.6, x: 0.8 }), pulse(1, { t: 0.5, w: 0.5, x: -0.8 })),
  ),
  'japanese-pull-saw': P(
    2,
    ['slide'],
    on(ALL, [12.05, 11.98], pulse(1, { t: 0, w: 0.6, x: -1, y: 1 }), pulse(1, { t: 0.5, w: 0.5, x: 0.8, y: -0.8 })),
  ),
  'dovetail-saw': P(
    4,
    ['slide'],
    on(ALL, [12, 12.35], pulse(1, { t: 0, w: 0.6, x: 1 }), pulse(1, { t: 0.5, w: 0.5, x: -0.8 })),
  ),
  'miter-saw': P(
    5,
    ['press'],
    on([1, 2, 3, 4], [18.5, 17.5], pulse(1, { t: 0, w: 0.6, r: -8 }), pulse(1, { t: 0.5, w: 0.5, r: 4 })),
  ),
}
