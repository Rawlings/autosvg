// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { P, type PoseSpec, press, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, type Recipe, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  doormat: 'home',
  'key-ring': 'home',
}

export const recipes: Record<string, Recipe> = {
  doormat: (p) => [
    pline(
      [
        [6.5, 15],
        [6.5, 3],
        [17.5, 3],
        [17.5, 15],
      ],
      [0, 2, 2, 0],
      p,
    ),
    dot(14.5, 9.5),
    poly(
      [
        [5, 17.5],
        [19, 17.5],
        [21.5, 21],
        [2.5, 21],
      ],
      [1, 1, 1, 1],
      p,
    ),
  ],
  'key-ring': (p) => [
    round(9, 8, 5, p),
    path('M12.5 11.5L20.5 19.5'),
    path('M18 17L15.5 19.5'),
    path('M9 13L9 21'),
    path('M9 18L12 18'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  doormat: P(3, ['press'], press(2, [12, 19.25], 0.8)),
  'key-ring': P(5, ['swing'], swing([1, 2, 3, 4], [9, 4], 6)),
}
