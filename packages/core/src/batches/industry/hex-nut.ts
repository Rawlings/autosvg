// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, swing } from '../../poses/dsl.ts'
import { poly, type Recipe, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'hex-nut': 'industry',
}

export const recipes: Record<string, Recipe> = {
  'hex-nut': (p) => [
    poly(
      [
        [7.2, 3.5],
        [16.8, 3.5],
        [21.5, 12],
        [16.8, 20.5],
        [7.2, 20.5],
        [2.5, 12],
      ],
      [1.5, 1.5, 1.5, 1.5, 1.5, 1.5],
      p,
    ),
    round(12, 12, 4.5, p),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'hex-nut': P(2, ['turn'], swing(ALL, [12, 12], 20)),
}
