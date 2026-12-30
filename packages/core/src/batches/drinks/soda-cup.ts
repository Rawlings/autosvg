// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { P, type PoseSpec, swing } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'soda-cup': 'drinks',
  'soda-fountain-tap': 'drinks',
}

export const recipes: Record<string, Recipe> = {
  'soda-cup': (p) => [
    poly(
      [
        [6, 8.5],
        [18, 8.5],
        [16.5, 21.5],
        [7.5, 21.5],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    rect(4.5, 6, 15, 2.5, R(1, p, 1.25)),
    pline(
      [
        [12, 6],
        [13.5, 2.5],
        [17, 2.5],
      ],
      [0, 1, 0],
      p,
    ),
    path('M6.52 13L17.48 13'),
    path('M6.99 17L17.01 17'),
  ],
  'soda-fountain-tap': (p) => [
    path('M5.5 4L5.5 11'),
    path('M5.5 8L14.5 8A3 3 0 0 1 17.5 11L17.5 12.5L13.5 12.5L13.5 11L5.5 11'),
    path('M11.5 8L11.5 5.5'),
    round(11.5, 4, 1.5, p),
    poly(
      [
        [12, 15.5],
        [19, 15.5],
        [18, 21.5],
        [13, 21.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'soda-cup': P(5, ['swing'], swing(2, [12, 6], 8)),
  'soda-fountain-tap': P(5, ['press'], swing([2, 3], [11.5, 8], -15)),
}
