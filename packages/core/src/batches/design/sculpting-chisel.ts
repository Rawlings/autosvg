// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { lift, P, type PoseSpec } from '../../poses/dsl.ts'
import { path, poly, type Recipe } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'sculpting-chisel': 'design',
}

export const recipes: Record<string, Recipe> = {
  'sculpting-chisel': (p) => [
    poly(
      [
        [3, 21],
        [4, 15],
        [8, 13],
        [13, 14],
        [16, 17],
        [18, 21],
      ],
      [1, 1, 1, 1, 1, 1],
      p,
    ),
    path('M10 13.5L14 9.5'),
    poly(
      [
        [12.5, 8],
        [15.5, 11],
        [21, 5.5],
        [18, 2.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M5 10.5L3.5 8.5M8 9L8 6.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'sculpting-chisel': P(4, ['carve'], lift([1, 2], [15.29, 8.21], 1.2)),
}
