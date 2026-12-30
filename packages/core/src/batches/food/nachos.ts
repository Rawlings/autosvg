// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { lift, P, type PoseSpec } from '../../poses/dsl.ts'
import { path, poly, type Recipe } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  nachos: 'food',
}

export const recipes: Record<string, Recipe> = {
  nachos: (p) => [
    path('M3 15.5L21 15.5C21 18.5 17 20 12 20S3 18.5 3 15.5Z'),
    poly(
      [
        [4, 15.5],
        [6, 5.5],
        [11.5, 11.5],
      ],
      [1, 1, 1],
      p,
    ),
    poly(
      [
        [8.5, 10.5],
        [14.5, 2.5],
        [16.5, 11.5],
      ],
      [1, 1, 1],
      p,
    ),
    poly(
      [
        [12.5, 15.5],
        [19.5, 7.5],
        [20.5, 15.5],
      ],
      [1, 1, 1],
      p,
    ),
  ],
}

export const poses: Record<string, PoseSpec> = {
  nachos: P(4, ['bounce'], lift([1, 2, 3], [12.38, 15.5], 1)),
}
