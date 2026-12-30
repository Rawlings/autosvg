// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, press } from '../../poses/dsl.ts'
import { dot, path, poly, type Recipe, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'roofing-nailer': 'tools',
}

export const recipes: Record<string, Recipe> = {
  'roofing-nailer': (p) => [
    poly(
      [
        [2.5, 4],
        [17, 4],
        [20.5, 7],
        [20.5, 10],
        [2.5, 10],
      ],
      [1.5, 1.5, 1.5, 1.5, 1.5],
      p,
    ),
    round(10, 14, 4, p),
    dot(10, 14),
    poly(
      [
        [16, 10],
        [19.5, 10],
        [21.5, 20.5],
        [18, 20.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M3.5 10L3.5 20'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'roofing-nailer': P(5, ['press'], press(ALL, [11.89, 20.5], 1)),
}
