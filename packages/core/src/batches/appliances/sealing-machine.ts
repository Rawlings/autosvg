// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { P, type PoseSpec, press } from '../../poses/dsl.ts'
import { path, poly, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'sealing-machine': 'appliances',
}

export const recipes: Record<string, Recipe> = {
  'sealing-machine': (p) => [
    path('M5 21V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16'),
    rect(8, 7, 8, 3, R(1, p, 1.5)),
    poly(
      [
        [9, 13],
        [15, 13],
        [14, 21],
        [10, 21],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M3 21L21 21'),
    path('M12 3L12 7'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'sealing-machine': P(5, ['press'], press([1, 4], [12, 3], 1.2)),
}
