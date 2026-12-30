// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, press, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'spoke-wrench': 'transport',
  'bike-repair-stand': 'transport',
  'floor-tire-pump': 'transport',
}

export const recipes: Record<string, Recipe> = {
  'spoke-wrench': (p) => [
    poly(
      [
        [4.5, 6.5],
        [14, 6.5],
        [20.5, 12],
        [14, 17.5],
        [4.5, 17.5],
        [4.5, 14.5],
        [9.5, 14.5],
        [9.5, 9.5],
        [4.5, 9.5],
      ],
      [1, 1, 1, 1, 1, 1, 1, 1, 1],
      p,
    ),
    rect(6, 9.5, 2.5, 5, R(0.5, p, 1.25)),
    path('M7 2.5L7 6.5'),
    path('M7 17.5L7 21.5'),
    dot(15, 12),
  ],
  'bike-repair-stand': (p) => [
    poly(
      [
        [2.5, 15],
        [6, 6],
        [15.5, 6],
        [11, 15],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M6 6L11 15'),
    path('M6 6L6 3M3.5 3L8.5 3'),
    rect(11.5, 9, 3.5, 3.5, R(0.5, p, 1.75)),
    pline(
      [
        [15, 10.75],
        [19, 10.75],
        [19, 21.5],
      ],
      [0, 1, 0],
      p,
    ),
    pline(
      [
        [16, 21.5],
        [19, 18.5],
        [22, 21.5],
      ],
      [0, 1, 0],
      p,
    ),
  ],
  'floor-tire-pump': (p) => [
    rect(8, 8.5, 5, 12, R(1, p, 2.5)),
    path('M10.5 8.5L10.5 3.5M7 3.5L14 3.5'),
    path('M4.5 21.5L16.5 21.5'),
    path('M13 18c5 0 6-2 6-5V10'),
    rect(17.5, 6.5, 3, 3.5, R(0.5, p, 1.5)),
    round(10.5, 14.5, 1, p),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'spoke-wrench': P(5, ['swing'], swing(ALL, [7, 12], 14)),
  'bike-repair-stand': P(6, ['rattle'], rattle([0, 1, 2], [13, 10.75], 0.8)),
  'floor-tire-pump': P(6, ['press'], press(1, [10.5, 3.5], 2)),
}
