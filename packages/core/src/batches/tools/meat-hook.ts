// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, press, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'meat-hook': 'tools',
  'butcher-block': 'tools',
  'meat-grinder': 'tools',
  'meat-slicer': 'tools',
}

export const recipes: Record<string, Recipe> = {
  'meat-hook': () => [
    path('M11.5 8C8.5 2 19 0.5 18 7C17.5 10.5 14 11 14 14.5L14 16C14 23 5 22 6.5 15'),
    path('M6.5 15L9 17'),
  ],
  'butcher-block': (p) => [
    rect(2.5, 13, 19, 4.5, R(1.5, p, 2.25)),
    path('M5.5 17.5L5.5 21'),
    path('M18.5 17.5L18.5 21'),
    poly(
      [
        [5, 3.5],
        [15, 3.5],
        [15, 13],
        [5, 13],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M15 6L20.5 6'),
    dot(7.5, 6),
  ],
  'meat-grinder': (p) => [
    poly(
      [
        [6, 3],
        [17, 3],
        [14.5, 8],
        [8.5, 8],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    rect(4, 8, 13, 6.5, R(2, p, 3.25)),
    path('M7.5 8L7.5 14.5'),
    pline(
      [
        [17, 11],
        [20.5, 11],
        [20.5, 17],
      ],
      [0, 1, 0],
      p,
    ),
    path('M11 14.5L11 20.5'),
    path('M6.5 20.5L15.5 20.5'),
  ],
  'meat-slicer': (p) => [
    round(9.5, 10, 7, p),
    round(9.5, 10, 1.5, p),
    path('M4 20.5L20.5 20.5L20.5 16.5L8.5 16.5Z'),
    path('M14 16.5L14 12L20.5 12L20.5 16.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'meat-hook': P(2, ['swing'], swing(ALL, [14, 3.5], 10)),
  'butcher-block': P(6, ['press'], press([3, 4, 5], [12.75, 13], 0.9)),
  'meat-grinder': P(6, ['swing'], swing(3, [17, 11], 25)),
  'meat-slicer': P(4, ['swing'], swing([0, 1], [9.5, 10], 30)),
}
