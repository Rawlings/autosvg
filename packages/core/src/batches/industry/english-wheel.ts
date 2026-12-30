// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, press, swing } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'english-wheel': 'industry',
  'planishing-hammer': 'industry',
  'hand-seamer': 'industry',
  'stud-welder': 'industry',
  'spot-welder': 'industry',
}

export const recipes: Record<string, Recipe> = {
  'english-wheel': (p) => [
    pline(
      [
        [20, 3],
        [4.5, 3],
        [4.5, 19],
        [20, 19],
      ],
      [0, 2.5, 2.5, 0],
      p,
    ),
    round(16.5, 8, 3, p),
    round(16.5, 15, 2.5, p),
    path('M16.5 3L16.5 5'),
    path('M16.5 17.5L16.5 19'),
    path('M8 19L6.5 21.5'),
    path('M12 19L13.5 21.5'),
  ],
  'planishing-hammer': (p) => [
    path('M4 4C6 3 7.5 3.5 8 5.5L16 5.5C16.5 3.5 18 3 20 4L20 12C18 13 16.5 11.5 16 9.5L8 9.5C7.5 11.5 6 13 4 12Z'),
    rect(10.5, 10, 3, 11.5, R(1.5, p, 1.5)),
  ],
  'hand-seamer': (p) => [
    rect(3, 2.5, 18, 5, R(1, p, 2.5)),
    round(12, 11.5, 2, p),
    path('M8 7.5L10.5 10.2M16 7.5L13.5 10.2'),
    path('M10.8 13.2C8 15.5 6.5 18 7.5 21.5'),
    path('M13.2 13.2C16 15.5 17.5 18 16.5 21.5'),
  ],
  'stud-welder': (p) => [
    rect(9, 2.5, 8, 11, R(2, p, 4)),
    path('M9 4.5L5.5 4.5A1.5 1.5 0 0 0 4 6L4 11.5L7 11.5L7 8L9 8'),
    path('M13 13.5L13 19'),
    path('M11 16.5L15 16.5'),
    path('M4 21L21 21'),
    path('M17 18.5L19 17'),
    path('M9 18.5L7 17'),
  ],
  'spot-welder': (p) => [
    rect(2.5, 3, 5, 18, R(1.5, p, 2.5)),
    path('M7.5 5.5L15 5.5'),
    path('M7.5 18.5L15 18.5'),
    poly(
      [
        [13, 5.5],
        [17, 5.5],
        [15, 10.5],
      ],
      [0.5, 0.5, 0.5],
      p,
    ),
    poly(
      [
        [13, 18.5],
        [17, 18.5],
        [15, 13.5],
      ],
      [0.5, 0.5, 0.5],
      p,
    ),
    path('M10.5 12L21.5 12'),
    path('M19 9L21 7'),
    path('M19 15L21 17'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'english-wheel': P(7, ['roll'], swing(1, [16.5, 8], 20), swing(2, [16.5, 14.75], -20)),
  'planishing-hammer': P(2, ['tap'], swing(ALL, [12, 21.5], 10)),
  'hand-seamer': P(5, ['squeeze'], swing(3, [12, 11.5], -5), swing(4, [12, 11.5], 5)),
  'stud-welder': P(7, ['press'], press([0, 1, 2, 3], [10.5, 10.75], 1.2)),
  'spot-welder': P(8, ['press'], press([1, 3], [12.13, 7.57], 1), press([2, 4], [12.13, 16.43], -1)),
}
