// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { flicker, P, type PoseSpec } from '../../poses/dsl.ts'
import { path, poly, type Recipe } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'work-light': 'tools',
}

export const recipes: Record<string, Recipe> = {
  'work-light': (p) => [
    poly(
      [
        [3, 6.5],
        [13, 3.5],
        [13, 14.5],
        [3, 11.5],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M8 13L8 21'),
    path('M4 21L12 21'),
    path('M17 5L20.5 3.5'),
    path('M17 9L21 9'),
    path('M17 13L20.5 14.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'work-light': P(6, ['flicker'], flicker([3, 4, 5], [13, 9])),
}
