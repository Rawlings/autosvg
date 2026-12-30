// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, rattle } from '../../poses/dsl.ts'
import { path, poly, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'chemical-storage-cabinet': 'safety',
}

export const recipes: Record<string, Recipe> = {
  'chemical-storage-cabinet': (p) => [
    rect(4, 3, 16, 16, R(2, p, 8)),
    poly(
      [
        [12, 5.5],
        [15, 8.5],
        [12, 11.5],
        [9, 8.5],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M12 11.29L12 19'),
    path('M9 14L9 16'),
    path('M15 14L15 16'),
    path('M7 19L7 21.5'),
    path('M17 19L17 21.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'chemical-storage-cabinet': P(7, ['rattle'], rattle(ALL, [12, 21.5], 0.8)),
}
