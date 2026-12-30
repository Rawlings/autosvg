// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, pop, press, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'champagne-cage': 'tools',
  'swizzle-stick': 'tools',
  'bar-mat': 'tools',
  'bung-mallet': 'tools',
  'keg-coupler': 'tools',
  'bar-counter': 'tools',
}

export const recipes: Record<string, Recipe> = {
  'champagne-cage': (p) => [
    path('M4.5 9.5C4.5 1.3 16.5 1.3 16.5 9.5Z'),
    poly(
      [
        [7.5, 9.5],
        [13.5, 9.5],
        [14.5, 20.5],
        [6.5, 20.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M4.5 9.5L4.5 15.5'),
    path('M16.5 9.5L16.5 15.5'),
    path('M4.5 15.5L16.5 15.5'),
    round(18, 15.5, 1.5, p),
    path('M10.5 3.35L10.5 9.5'),
  ],
  'swizzle-stick': (p) => [
    poly(
      [
        [6, 9],
        [18, 9],
        [16.5, 21],
        [7.5, 21],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M11 17L16 5'),
    round(17, 4, 1.5, p),
    path('M9.5 15.5L12.5 18.5'),
    path('M9.5 18.5L11.75 15.19'),
  ],
  'bar-mat': (p) => [
    poly(
      [
        [8, 3],
        [16, 3],
        [15, 13],
        [9, 13],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    rect(2.5, 15, 19, 6, R(2, p, 3)),
    dot(6, 18),
    dot(10, 18),
    dot(14, 18),
    dot(18, 18),
    path('M8.4 7L15.6 7'),
  ],
  'bung-mallet': (p) => [
    poly(
      [
        [4.55, 6.64],
        [16.77, 2.19],
        [19.16, 8.77],
        [6.95, 13.21],
      ],
      [2, 2, 2, 2],
      p,
    ),
    path('M13.61 10.79L17.5 20.5'),
    poly(
      [
        [5.5, 16],
        [11.5, 16],
        [10.5, 21],
        [6.5, 21],
      ],
      [1, 1, 1, 1],
      p,
    ),
  ],
  'keg-coupler': (p) => [
    rect(5, 12, 14, 9, R(3, p, 4.5)),
    path('M5 16.5L19 16.5'),
    rect(9, 8, 6, 4, R(1, p, 2)),
    path('M12 8L12 4'),
    path('M12 4L17 3'),
    path('M15 10h2a3 3 0 0 1 3 3'),
  ],
  'bar-counter': (p) => [
    rect(3, 10, 18, 3, R(1, p, 1.5)),
    path('M5 13L5 21'),
    path('M19 13L19 21'),
    path('M9 10V5.5a2 2 0 0 1 4 0V7'),
    poly(
      [
        [15, 5],
        [19, 5],
        [18.5, 10],
        [15.5, 10],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M5 17L19 17'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'champagne-cage': P(7, ['rattle'], rattle(ALL, [12, 20.5], 0.8)),
  'swizzle-stick': P(5, ['swing'], swing([1, 2, 3, 4], [12, 15], 8)),
  'bar-mat': P(7, ['press'], press([0, 6], [12, 13], 1)),
  'bung-mallet': P(3, ['press'], swing([0, 1], [17.5, 20], 10)),
  'keg-coupler': P(6, ['swing'], swing([3, 4], [12, 8], 14)),
  'bar-counter': P(6, ['pop'], pop(4, [17, 10], 0.12)),
}
