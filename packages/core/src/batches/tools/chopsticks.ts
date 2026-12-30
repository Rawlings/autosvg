// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { P, type PoseSpec, swing } from '../../poses/dsl.ts'
import { poly, type Recipe } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  chopsticks: 'tools',
}

export const recipes: Record<string, Recipe> = {
  chopsticks: (p) => [
    poly(
      [
        [4, 4.5],
        [6.5, 3],
        [16, 20.5],
        [15, 21],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    poly(
      [
        [10, 3],
        [12.5, 2.8],
        [19.5, 20],
        [18.5, 20.5],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
  ],
}

export const poses: Record<string, PoseSpec> = {
  chopsticks: P(2, ['pinch'], swing(0, [5, 3.5], -6), swing(1, [11, 3], 4)),
}
