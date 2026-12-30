// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { lift, P, type PoseSpec } from '../../poses/dsl.ts'
import { path, pline, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'salad-bar': 'food',
}

export const recipes: Record<string, Recipe> = {
  'salad-bar': (p) => [
    pline(
      [
        [3, 8.5],
        [6, 4.5],
        [18, 4.5],
        [21, 8.5],
      ],
      [0, 1, 1, 0],
      p,
    ),
    path('M12 4.5L12 15'),
    path('M4 11.5h5.5c0 2.2-1.2 3.5-2.75 3.5S4 13.7 4 11.5z'),
    path('M14.5 11.5H20c0 2.2-1.2 3.5-2.75 3.5s-2.75-1.3-2.75-3.5z'),
    rect(3, 15, 18, 5, R(1.5, p, 2.5)),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'salad-bar': P(5, ['lift'], lift([2, 3], [12, 15], 1)),
}
