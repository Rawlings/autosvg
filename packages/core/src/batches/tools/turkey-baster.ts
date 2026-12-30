// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { P, type PoseSpec, pop, press } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'turkey-baster': 'tools',
  'dumpling-mold': 'tools',
  'sushi-mold': 'tools',
  'scouring-pad': 'tools',
}

export const recipes: Record<string, Recipe> = {
  'turkey-baster': (p) => [
    poly(
      [
        [16.19, 2.62],
        [20.02, 5.83],
        [15.84, 10.81],
        [12.01, 7.59],
      ],
      [2.5, 2.5, 2.5, 2.5],
      p,
    ),
    poly(
      [
        [11.25, 6.95],
        [16.61, 11.45],
        [15, 13.37],
        [9.64, 8.87],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    pline(
      [
        [11.17, 10.15],
        [6.96, 16.41],
        [8.04, 17.31],
        [13.47, 12.08],
      ],
      [0, 0.5, 0.5, 0],
      p,
    ),
    dot(5.5, 20),
  ],
  'dumpling-mold': () => [
    path(
      'M3 15.5C2.5 12.5 4 10.5 6 10.5C5.5 7.5 8 6 10 7C10.5 4.5 13.5 4.5 14 7C16 6 18.5 7.5 18 10.5C20 10.5 21.5 12.5 21 15.5Z',
    ),
    path('M7.5 15.5C7.5 10 16.5 10 16.5 15.5'),
    path('M3 19L21 19'),
  ],
  'sushi-mold': (p) => [
    rect(3, 13, 18, 7, R(2, p, 3.5)),
    path('M9 13L9 20'),
    path('M15 13L15 20'),
    rect(3, 6, 18, 3.5, R(1.5, p, 1.75)),
    pline(
      [
        [8, 6],
        [8, 3.5],
        [16, 3.5],
        [16, 6],
      ],
      [0, 1, 1, 0],
      p,
    ),
  ],
  'scouring-pad': (p) => [
    rect(3, 11, 18, 9, R(3, p, 4.5)),
    path('M3 14.5L21 14.5'),
    dot(7, 17.5),
    dot(12, 17.5),
    dot(17, 17.5),
    round(8, 6, 2, p),
    round(14.5, 4.5, 1.5, p),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'turkey-baster': P(4, ['pop'], pop(0, [16.02, 6.71], 0.15)),
  'dumpling-mold': P(3, ['press'], press([0, 1], [12, 15.5], 1.2)),
  'sushi-mold': P(5, ['press'], press([3, 4], [12, 3.5], 1.5)),
  'scouring-pad': P(7, ['pop'], pop([5, 6], [11, 5.5], 0.2)),
}
