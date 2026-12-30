// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'fabric-bolt': 'fashion',
  'fabric-swatch': 'fashion',
}

export const recipes: Record<string, Recipe> = {
  'fabric-bolt': (p) => [
    rect(2.5, 3.5, 19, 6, R(3, p, 3)),
    path('M5 9.5L5 20.5C7.3 18.7 9.7 22.3 12 20.5S16.7 22.3 19 20.5L19 9.5'),
    path('M9 9.5L9 17'),
  ],
  'fabric-swatch': (p) => [
    poly(
      [
        [5, 3],
        [19, 3],
        [19, 19.5],
        [16.7, 21.5],
        [14.3, 19.5],
        [12, 21.5],
        [9.7, 19.5],
        [7.3, 21.5],
        [5, 19.5],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M5 8L19 8'),
    dot(12, 5.5),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'fabric-bolt': P(3, ['unroll'], swing([1, 2], [12, 9.5], 4), rattle(0, [12, 6.5], 0.8)),
  'fabric-swatch': P(3, ['flutter'], swing(ALL, [12, 5.5], 8)),
}
