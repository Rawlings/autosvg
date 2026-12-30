// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { P, type PoseSpec, press } from '../../poses/dsl.ts'
import { path, poly, type Recipe } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'fire-starter': 'tools',
  'flint-steel': 'tools',
}

export const recipes: Record<string, Recipe> = {
  'fire-starter': (p) => [
    poly(
      [
        [2.48, 18.24],
        [8.49, 12.23],
        [12.02, 15.76],
        [6.01, 21.77],
      ],
      [2, 2, 2, 2],
      p,
    ),
    path('M10.13 13.87L20.5 3.5'),
    poly(
      [
        [12.5, 5],
        [14.5, 3],
        [19, 12],
        [17, 13.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M8.5 4L10 6'),
    path('M5.5 8.5L8 9'),
  ],
  'flint-steel': (p) => [
    path('M6.5 5C5 3 3 4 3 6S4.5 9.5 7 9.5L15 9.5C17.5 9.5 19 8 19 6S17 3 15.5 5'),
    poly(
      [
        [6, 17],
        [11, 14],
        [17, 15.5],
        [16, 20],
        [8.5, 20.5],
      ],
      [1, 1, 1, 1, 1],
      p,
    ),
    path('M16 12.5L18 11'),
    path('M18.5 15L21 15'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'fire-starter': P(5, ['press'], press(2, [15.73, 8.35], 1.2)),
  'flint-steel': P(4, ['press'], press(0, [11, 6.7], 1.5)),
}
