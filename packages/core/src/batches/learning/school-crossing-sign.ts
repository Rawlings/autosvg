// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { P, type PoseSpec, press, swing } from '../../poses/dsl.ts'
import { path, pline, poly, type Recipe, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'school-crossing-sign': 'learning',
  'monkey-bars': 'learning',
  'sandbox-bucket': 'learning',
  tetherball: 'learning',
}

export const recipes: Record<string, Recipe> = {
  'school-crossing-sign': (p) => [
    poly(
      [
        [12, 2.5],
        [20.5, 9],
        [20.5, 21.5],
        [3.5, 21.5],
        [3.5, 9],
      ],
      [1.5, 1.5, 1.5, 1.5, 1.5],
      p,
    ),
    round(8.5, 11, 1.5, p),
    pline(
      [
        [8.5, 12.5],
        [8.5, 16],
        [7, 19],
      ],
      [0, 0.5, 0],
      p,
    ),
    path('M8.5 16L10 19'),
    round(15.5, 11, 1.5, p),
    pline(
      [
        [15.5, 12.5],
        [15.5, 16],
        [14, 19],
      ],
      [0, 0.5, 0],
      p,
    ),
  ],
  'monkey-bars': (p) => [
    pline(
      [
        [3, 21],
        [3, 4],
        [21, 4],
        [21, 21],
      ],
      [0, 2, 2, 0],
      p,
    ),
    round(12, 9.5, 2, p),
    pline(
      [
        [7.5, 4],
        [7.5, 9],
        [12, 14],
        [16.5, 9],
        [16.5, 4],
      ],
      [0, 2, 2, 2, 0],
      p,
    ),
    path('M12 13.02L12 17.11'),
    pline(
      [
        [10, 20.5],
        [12, 16.5],
        [14, 20.5],
      ],
      [0, 0.5, 0],
      p,
    ),
  ],
  'sandbox-bucket': () => [
    path('M4 9.5L16 9.5L14.5 20.5L5.5 20.5Z'),
    path('M4 9.5C4 2 16 2 16 9.5'),
    path('M19 7.5L19 15.5'),
    path('M17.5 15.5L20.5 15.5L20.5 18C20.5 19.5 19.8 20.5 19 20.5S17.5 19.5 17.5 18Z'),
    path('M17.5 5L20.5 5'),
    path('M19 5L19 7.5'),
  ],
  tetherball: (p) => [
    path('M6 4L6 21'),
    path('M3 21L9 21'),
    path('M6 4C11 5 14 7.5 15.4 11.15'),
    round(16.5, 15, 4, p),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'school-crossing-sign': P(6, ['press'], press([1, 2, 3], [8.5, 14.25], 1)),
  'monkey-bars': P(5, ['swing'], swing([1, 2, 3, 4], [12, 4], 7)),
  'sandbox-bucket': P(6, ['swing'], swing(1, [10, 9.5], 8)),
  tetherball: P(4, ['swing'], swing([2, 3], [6, 4], 8)),
}
