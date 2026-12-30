// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { lift, P, type PoseSpec } from '../../poses/dsl.ts'
import { path, pline, poly, type Recipe } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  trawler: 'transport',
  'fishing-boat': 'transport',
}

export const recipes: Record<string, Recipe> = {
  trawler: (p) => [
    path('M2.5 13L21.5 13L18.5 18L5.5 18Z'),
    pline(
      [
        [5, 13],
        [5, 7.5],
        [10, 7.5],
        [10, 13],
      ],
      [0, 1, 1, 0],
      p,
    ),
    path('M14 13L14 3.5'),
    path('M14 3.5L20 8.77'),
    poly(
      [
        [20, 8],
        [21.5, 11.5],
        [18.5, 11.5],
      ],
      [0.5, 0.5, 0.5],
      p,
    ),
    path('M2.5 21L21.5 21'),
  ],
  'fishing-boat': (p) => [
    path('M2.5 13L17.5 13C17 16 14.5 18 10 18S3 16 2.5 13Z'),
    pline(
      [
        [5, 13],
        [5, 9],
        [10, 9],
        [10, 13],
      ],
      [0, 1, 1, 0],
      p,
    ),
    path('M13 13L20 2.5'),
    path('M20 2.5L20 16.5'),
    path('M2.5 20.5C4.5 19.5 5.5 19.5 7.5 20.5S10.5 21.5 12.5 20.5S15.5 19.5 17.5 20.5S20.5 21.5 21.5 20.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  trawler: P(6, ['bob'], lift([0, 1, 2, 3, 4], [12, 10.75], 1)),
  'fishing-boat': P(5, ['bob'], lift([0, 1, 2, 3], [11.25, 10.25], 1)),
}
