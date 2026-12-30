// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { lift, P, type PoseSpec, swing } from '../../poses/dsl.ts'
import { path, poly, type Recipe, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'red-ribbon-cutting': 'places',
  'trophy-shelf': 'places',
}

export const recipes: Record<string, Recipe> = {
  'red-ribbon-cutting': (p) => [
    round(7.5, 7, 2.5, p),
    round(16.5, 7, 2.5, p),
    path('M9 9L14.5 19.5'),
    path('M15 9L9.5 19.5'),
    poly(
      [
        [2.5, 13.5],
        [8.5, 15],
        [8.5, 19],
        [2.5, 17.5],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    poly(
      [
        [21.5, 13.5],
        [15.5, 15],
        [15.5, 19],
        [21.5, 17.5],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
  ],
  'trophy-shelf': (p) => [
    path('M8 3.5h8v4a4 4 0 0 1-8 0z'),
    path('M8 5L5.5 5L5.5 6A2.5 2.5 0 0 0 8.15 8.6M16 5L18.5 5L18.5 6A2.5 2.5 0 0 1 15.85 8.6'),
    path('M12 11.5L12 16.5'),
    path('M2.5 16.5L21.5 16.5'),
    poly(
      [
        [5, 16.5],
        [8, 16.5],
        [5, 21],
      ],
      [0.5, 0.5, 0.5],
      p,
    ),
    poly(
      [
        [19, 16.5],
        [16, 16.5],
        [19, 21],
      ],
      [0.5, 0.5, 0.5],
      p,
    ),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'red-ribbon-cutting': P(6, ['snip'], swing([0, 2], [12, 14.5], 6), swing([1, 3], [12, 14.5], -6)),
  'trophy-shelf': P(6, ['shine'], lift([0, 1, 2], [12, 10], 1)),
}
