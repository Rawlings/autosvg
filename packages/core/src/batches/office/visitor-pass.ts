// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, swing } from '../../poses/dsl.ts'
import { path, pline, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'visitor-pass': 'office',
}

export const recipes: Record<string, Recipe> = {
  'visitor-pass': (p) => [
    rect(5, 10, 14, 11.5, R(2.5, p, 5.75)),
    pline(
      [
        [7, 2.5],
        [10.75, 7],
        [10.75, 10],
      ],
      [0, 0.5, 0],
      p,
    ),
    pline(
      [
        [17, 2.5],
        [13.25, 7],
        [13.25, 10],
      ],
      [0, 0.5, 0],
      p,
    ),
    round(12, 14.5, 1.5, p),
    path('M8.5 19C8.5 16 15.5 16 15.5 19'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'visitor-pass': P(5, ['dangle'], swing(ALL, [12, 2.5], 6)),
}
