// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { P, type PoseSpec, rattle } from '../../poses/dsl.ts'
import { path, pline, type Recipe } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'voting-booth': 'files',
}

export const recipes: Record<string, Recipe> = {
  'voting-booth': (p) => [
    path('M3.5 3.5L20.5 3.5'),
    path('M6 3.5L6 14C7.3 15.2 8.7 15.2 10 14C11.3 12.8 12.7 12.8 14 14C15.3 15.2 16.7 15.2 18 14L18 3.5'),
    pline(
      [
        [8.8, 8.5],
        [11, 10.7],
        [15.2, 6.5],
      ],
      [0, 1, 0],
      p,
    ),
    path('M3.5 3.5L3.5 21.5M20.5 3.5L20.5 21.5'),
    path('M10 17.5L10 21.5M14 17.5L14 21.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'voting-booth': P(5, ['rattle'], rattle([1, 2], [12, 3.5], 1)),
}
