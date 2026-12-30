// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { P, type PoseSpec, swing } from '../../poses/dsl.ts'
import { path, pline, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'ground-marshaller': 'places',
}

export const recipes: Record<string, Recipe> = {
  'ground-marshaller': (p) => [
    round(12, 6, 2.5, p),
    path('M12 11.5L12 15.5'),
    path('M8.5 21L12 15.5L15.5 21'),
    pline(
      [
        [5, 8.5],
        [7.5, 11.5],
        [16.5, 11.5],
        [19, 8.5],
      ],
      [0, 1, 1, 0],
      p,
    ),
    rect(3, 2.5, 3.5, 6, R(1.75, p, 1.75)),
    rect(17.5, 2.5, 3.5, 6, R(1.75, p, 1.75)),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'ground-marshaller': P(6, ['wave'], swing([3, 4, 5], [12, 11.5], 6)),
}
