// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, swing } from '../../poses/dsl.ts'
import { path, poly, type Recipe } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'line-array': 'sound',
}

export const recipes: Record<string, Recipe> = {
  'line-array': (p) => [
    path('M11.5 4.5L11.5 2.5M16.5 4.5L16.5 2.5'),
    poly(
      [
        [9.5, 4.5],
        [19.5, 4.5],
        [19.5, 9],
        [9.5, 9],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    poly(
      [
        [9.5, 9],
        [19.5, 9],
        [18, 13.5],
        [8.5, 12.5],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    poly(
      [
        [8.5, 12.5],
        [18, 13.5],
        [15, 18],
        [6, 15.5],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    poly(
      [
        [6, 15.5],
        [15, 18],
        [11, 21.5],
        [4.5, 18],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'line-array': P(5, ['swing'], swing(ALL, [12.1, 2.5], 5)),
}
