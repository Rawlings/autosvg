// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { P, type PoseSpec, pop, swing } from '../../poses/dsl.ts'
import { path, poly, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'belt-rack': 'shopping',
  'scarf-ring': 'shopping',
  'mirror-booth': 'shopping',
}

export const recipes: Record<string, Recipe> = {
  'belt-rack': (p) => [
    path('M2.5 3.5L21.5 3.5'),
    rect(4.5, 6, 6, 5, R(1, p, 2.5)),
    poly(
      [
        [5.8, 11],
        [9.2, 11],
        [9.2, 19],
        [7.5, 21],
        [5.8, 19],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    rect(13.5, 6, 6, 5, R(1, p, 2.5)),
    poly(
      [
        [14.8, 11],
        [18.2, 11],
        [18.2, 19],
        [16.5, 21],
        [14.8, 19],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M7.5 3.5L7.5 8.5M16.5 3.5L16.5 8.5'),
  ],
  'scarf-ring': (p) => [
    path('M8 2.5C8 5.5 10 7 11 9M16 2.5C16 5.5 14 7 13 9'),
    rect(8.5, 9, 7, 5, R(2.5, p, 2.5)),
    path('M10.5 14C10.5 17 7.5 18.5 6.5 21.5L12 21.5'),
    path('M13.5 14C13.5 17 16.5 18.5 17.5 21.5L12 21.5'),
  ],
  'mirror-booth': (p) => [
    rect(6, 2.5, 12, 17, R(2, p, 6)),
    path('M9.5 9.5L12.5 6.5'),
    path('M11.5 13.5L14.5 10.5'),
    path('M8 19.5L7 21.5'),
    path('M16 19.5L17 21.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'belt-rack': P(6, ['swing'], swing([1, 2], [7.5, 3.5], 5), swing([3, 4], [16.5, 3.5], 5)),
  'scarf-ring': P(4, ['swing'], swing([2, 3], [12, 14], 6)),
  'mirror-booth': P(5, ['pop'], pop([1, 2], [12, 10], 0.15)),
}
