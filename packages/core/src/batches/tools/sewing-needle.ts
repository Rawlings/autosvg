// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { P, type PoseSpec, press } from '../../poses/dsl.ts'
import { path, poly, type Recipe } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'sewing-needle': 'tools',
}

export const recipes: Record<string, Recipe> = {
  'sewing-needle': (p) => [
    poly(
      [
        [19.49, 2.29],
        [21.96, 4.76],
        [17.01, 9.71],
        [14.54, 7.24],
      ],
      [1.75, 1.75, 1.75, 1.75],
      p,
    ),
    path('M15.8 8.5L3 21'),
    path('M18 6C21.5 10 17.5 12 14.5 13.5S11 19 16.5 20.5C18.5 21 19.5 20 20 19.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'sewing-needle': P(3, ['stitch'], press([0, 1, 2], [12.12, 12], 1)),
}
