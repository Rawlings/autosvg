// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { lift, P, type PoseSpec } from '../../poses/dsl.ts'
import { dot, path, pline, type Recipe, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'fruit-salad-cup': 'food',
}

export const recipes: Record<string, Recipe> = {
  'fruit-salad-cup': (p) => [
    pline(
      [
        [5, 11],
        [7, 21],
        [17, 21],
        [19, 11],
      ],
      [0, 1.5, 1.5, 0],
      p,
    ),
    path('M3.5 11L20.5 11'),
    path('M5.5 11C5.5 6 12.5 6 12.5 11'),
    path('M12.5 11C13 8 17.5 7.5 18.5 11'),
    round(14.5, 6, 2.5, p),
    dot(9, 9.5),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'fruit-salad-cup': P(6, ['bounce'], lift([2, 3, 4, 5], [12, 11], 1)),
}
