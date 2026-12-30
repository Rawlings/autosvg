// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { P, type PoseSpec, press, swing } from '../../poses/dsl.ts'
import { pline, type Recipe, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'cycling-figure': 'health',
}

export const recipes: Record<string, Recipe> = {
  'cycling-figure': (p) => [
    round(6, 17, 3.5, p),
    round(18, 17, 3.5, p),
    pline(
      [
        [12, 19],
        [12, 15.5],
        [9.5, 12],
        [13, 8.5],
        [15.5, 11.5],
        [18.5, 11.5],
      ],
      [0, 1, 1, 1, 1, 0],
      p,
    ),
    round(16, 5, 2, p),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'cycling-figure': P(4, ['ride'], swing(0, [6, 17], 30), press([2, 3], [14.15, 19], 1)),
}
