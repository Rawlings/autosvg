// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, press } from '../../poses/dsl.ts'
import { path, poly, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'burn-gel-tube': 'safety',
  'grease-fire-lid': 'safety',
}

export const recipes: Record<string, Recipe> = {
  'burn-gel-tube': (p) => [
    poly(
      [
        [5.5, 3],
        [18.5, 3],
        [16, 17],
        [8, 17],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M6 6L18 6'),
    rect(9.5, 17, 5, 4.5, R(1, p, 2.25)),
    path(
      'M12.5 7.5C12.5 9.5 15.5 10.5 15.5 12.5A3.5 3 0 0 1 8.5 12.5C8.5 11.5 9 10.7 9.7 10.2C9.9 11.2 10.4 11.7 11 11.7C10.5 10.2 11 8.7 12.5 7.5Z',
    ),
  ],
  'grease-fire-lid': (p) => [
    path('M4 9.5C4.5 6.5 7.5 5 11 5S17.5 6.5 18 9.5Z'),
    path('M11 3L11 5'),
    poly(
      [
        [3, 17],
        [16, 17],
        [15, 21.5],
        [4, 21.5],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M15.63 18.5L20.5 18.5'),
    path('M9.5 17C7 15 10 14 10 11.5C12 13 13.5 15 11.5 17'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'burn-gel-tube': P(4, ['press'], press(ALL, [12, 3], 1)),
  'grease-fire-lid': P(5, ['press'], press([0, 1], [11, 9.5], 1.5)),
}
