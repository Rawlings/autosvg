// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { P, type PoseSpec, swing } from '../../poses/dsl.ts'
import { path, pline, poly, type Recipe } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'drinking-straw': 'food',
}

export const recipes: Record<string, Recipe> = {
  'drinking-straw': (p) => [
    poly(
      [
        [6, 9],
        [18, 9],
        [16.5, 21],
        [7.5, 21],
      ],
      [2, 2, 2, 2],
      p,
    ),
    pline(
      [
        [12, 17],
        [14.5, 3],
        [19, 3],
      ],
      [0, 1, 0],
      p,
    ),
    path('M4.5 9L19.5 9'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'drinking-straw': P(3, ['swing'], swing(1, [12, 17], 8)),
}
