// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, press, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  vise: 'tools',
  pliers: 'tools',
  'tape-measure': 'tools',
  'spirit-level': 'tools',
  'plumb-bob': 'tools',
  'set-square': 'tools',
  'utility-knife': 'tools',
  'allen-key': 'tools',
}

export const recipes: Record<string, Recipe> = {
  vise: (p) => [
    poly(
      [
        [3, 4],
        [9, 4],
        [9, 13],
        [3, 13],
      ],
      [1, 1, 1, 1],
      p,
    ),
    poly(
      [
        [12, 4],
        [17, 4],
        [17, 13],
        [12, 13],
      ],
      [1, 1, 1, 1],
      p,
    ),
    poly(
      [
        [3, 13],
        [17, 13],
        [17, 17],
        [14, 17],
        [15, 21],
        [5, 21],
        [6, 17],
        [3, 17],
      ],
      [1, 1, 1, 1, 1, 1, 1, 1],
      p,
    ),
    path('M17 15L21 15'),
    path('M21 12L21 18'),
  ],
  pliers: (p) => [
    poly(
      [
        [8.5, 3],
        [11, 3],
        [11, 10],
        [8, 10],
        [8, 7],
      ],
      [1.5, 1.5, 1.5, 1.5, 1.5],
      p,
    ),
    poly(
      [
        [15.5, 3],
        [13, 3],
        [13, 10],
        [16, 10],
        [16, 7],
      ],
      [1.5, 1.5, 1.5, 1.5, 1.5],
      p,
    ),
    round(12, 12, 2, p),
    path('M10.59 13.41C9.5 16.5 6 17.5 7 21'),
    path('M13.41 13.41C14.5 16.5 18 17.5 17 21'),
  ],
  'tape-measure': (p) => [
    rect(2.5, 4, 13, 14, R(4, p, 6.5)),
    round(9, 11, 3, p),
    path('M15.5 14L21 14'),
    path('M9 18L21 18'),
    path('M21 12.5L21 19.5'),
    path('M17 18L17 16M19 18L19 16.5'),
  ],
  'spirit-level': (p) => [
    rect(2.5, 8, 19, 8, R(1.5, p, 4)),
    rect(9, 10.5, 6, 3, R(1.5, p, 1.5)),
    path('M11 10.5L11 13.5'),
    path('M13 10.5L13 13.5'),
    dot(5.5, 12),
    dot(18.5, 12),
  ],
  'plumb-bob': (p) => [
    path('M7 2.7L17 2.7'),
    path('M12 2.7L12 7.5'),
    rect(10, 7.5, 4, 3, R(0.75, p, 1.5)),
    path('M9 10.3L15 10.3C18 10.3 19 12.8 17.5 14.8L12 21.5L6.5 14.8C5 12.8 6 10.3 9 10.3Z'),
    path('M6.5 14.8L17.5 14.8'),
  ],
  'set-square': (p) => [
    poly(
      [
        [4, 3],
        [21, 20],
        [4, 20],
      ],
      [1, 1, 1],
      p,
    ),
    path('M8 12.5L12.5 16.5L8 16.5Z'),
  ],
  'utility-knife': (p) => [
    poly(
      [
        [3.45, 16.6],
        [11.94, 8.11],
        [14.06, 8.11],
        [16.89, 10.94],
        [16.89, 13.06],
        [8.4, 21.55],
      ],
      [2, 2, 2, 2, 2, 2],
      p,
    ),
    path('M13.71 7.76L18.66 2.81L20.07 8.46L17.24 11.29Z'),
    path('M17.03 4.43L18.44 10.09'),
    poly(
      [
        [7.7, 15.18],
        [11.59, 11.29],
        [13.71, 13.41],
        [9.82, 17.3],
      ],
      [1, 1, 1, 1],
      p,
    ),
  ],
  'allen-key': (p) => [
    poly(
      [
        [4, 3.5],
        [8, 3.5],
        [8, 16.5],
        [20, 16.5],
        [20, 20.5],
        [4, 20.5],
      ],
      [2, 2, 2, 2, 2, 2],
      p,
    ),
  ],
}

export const poses: Record<string, PoseSpec> = {
  vise: P(5, ['press'], press([1, 3, 4], [12, 11], 1.5)),
  pliers: P(5, ['press'], press(0, [8, 6.5], 0.8)),
  'tape-measure': P(6, ['rattle'], rattle([2, 3, 4, 5], [15, 16], 1)),
  'spirit-level': P(6, ['swing'], swing(ALL, [12, 12], 6)),
  'plumb-bob': P(5, ['swing'], swing(ALL, [12, 2.7], 12)),
  'set-square': P(2, ['swing'], swing(ALL, [4, 20], 5)),
  'utility-knife': P(4, ['press'], press([1, 2], [13.71, 11.29], 1.2)),
  'allen-key': P(1, ['swing'], swing(ALL, [4, 3.5], 10)),
}
