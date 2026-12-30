// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { P, type PoseSpec, rattle } from '../../poses/dsl.ts'
import { path, poly, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  griddle: 'appliances',
}

export const recipes: Record<string, Recipe> = {
  griddle: (p) => [
    poly(
      [
        [4.5, 11],
        [19.5, 11],
        [21.5, 16],
        [2.5, 16],
      ],
      [1, 1, 1, 1],
      p,
    ),
    rect(2.5, 16, 19, 4.5, R(1.5, p, 2.25)),
    path('M7 13.5C7 12 11 12 11 13.5S7 15 7 13.5Z'),
    path('M13 13.5C13 12 17 12 17 13.5S13 15 13 13.5Z'),
    path('M9 8C7.5 6.5 10.5 5.5 9 3.5'),
    path('M15 8C13.5 6.5 16.5 5.5 15 3.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  griddle: P(6, ['boil'], rattle([4, 5], [12, 8], 0.8)),
}
