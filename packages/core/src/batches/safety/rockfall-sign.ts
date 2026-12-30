// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { lift, P, type PoseSpec } from '../../poses/dsl.ts'
import { pline, poly, type Recipe } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'rockfall-sign': 'safety',
}

export const recipes: Record<string, Recipe> = {
  'rockfall-sign': (p) => [
    poly(
      [
        [12, 2],
        [22, 20],
        [2, 20],
      ],
      [2, 2, 2],
      p,
    ),
    pline(
      [
        [10.8, 9],
        [9.8, 12],
        [11, 13.5],
        [10, 17],
      ],
      [0, 0.5, 0.5, 0],
      p,
    ),
    poly(
      [
        [13, 11],
        [15, 10.5],
        [15.5, 12.5],
        [13.5, 13],
      ],
      [0.3, 0.3, 0.3, 0.3],
      p,
    ),
    poly(
      [
        [13.5, 15.5],
        [16, 15],
        [17, 17],
        [14, 17.5],
      ],
      [0.3, 0.3, 0.3, 0.3],
      p,
    ),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'rockfall-sign': P(4, ['tumble'], lift([2, 3], [14.96, 14.01], 1)),
}
