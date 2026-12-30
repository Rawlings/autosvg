// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { P, type PoseSpec, pop } from '../../poses/dsl.ts'
import { path, poly, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'home-theater': 'photo',
}

export const recipes: Record<string, Recipe> = {
  'home-theater': (p) => [
    rect(7.5, 3, 9, 9, R(1.5, p, 4.5)),
    rect(2.5, 3, 2.5, 9, R(1, p, 1.25)),
    rect(19, 3, 2.5, 9, R(1, p, 1.25)),
    path('M3.5 16.5C3.5 15 6.5 15 6.5 16.5L6.5 18L17.5 18L17.5 16.5C17.5 15 20.5 15 20.5 16.5L20.5 21L3.5 21Z'),
    poly(
      [
        [10.5, 5.5],
        [14, 7.5],
        [10.5, 9.5],
      ],
      [0.5, 0.5, 0.5],
      p,
    ),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'home-theater': P(5, ['play'], pop(4, [11.99, 7.5], 0.15)),
}
