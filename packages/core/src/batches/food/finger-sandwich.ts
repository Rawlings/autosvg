// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { lift, P, type PoseSpec } from '../../poses/dsl.ts'
import { path, poly, type Recipe } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'finger-sandwich': 'food',
}

export const recipes: Record<string, Recipe> = {
  'finger-sandwich': (p) => [
    poly(
      [
        [3, 18.5],
        [3, 6],
        [15.5, 18.5],
      ],
      [1.5, 1.5, 1.5],
      p,
    ),
    poly(
      [
        [8.5, 5.5],
        [21, 5.5],
        [21, 18],
      ],
      [1.5, 1.5, 1.5],
      p,
    ),
    path('M3 12.5L9 18.5'),
    path('M14.5 5.5L21 12'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'finger-sandwich': P(4, ['bite'], lift([1, 3], [15.81, 15.88], 1), lift([0, 2], [8.19, 18.5], 0.8)),
}
