// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, press, swing } from '../../poses/dsl.ts'
import { path, poly, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'cut-glove': 'safety',
  'temperature-probe': 'safety',
}

export const recipes: Record<string, Recipe> = {
  'cut-glove': (p) => [
    path(
      'M8 18L4.5 13.5C3.5 12 5.5 10.5 7 12L8 13L8 6C8 4 11 4 11 6L11 4.5C11 2.5 14 2.5 14 4.5L14 6C14 4 17 4 17 6L17 8C17 6 20 6 20 8L20 15C20 16.5 19 17.5 18 18Z',
    ),
    rect(8, 18, 10, 3.5, R(1, p, 1.75)),
    path('M11 11.5L15 15.5'),
    path('M15 11.5L11 15.5'),
  ],
  'temperature-probe': (p) => [
    poly(
      [
        [15.24, 2.39],
        [21.61, 8.76],
        [15.24, 15.12],
        [8.88, 8.76],
      ],
      [2.5, 2.5, 2.5, 2.5],
      p,
    ),
    path('M13.83 7.34L16.66 10.17'),
    poly(
      [
        [11, 10.88],
        [13.12, 13],
        [11, 15.12],
        [8.88, 13],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M9.94 14.06L3.22 20.78'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'cut-glove': P(4, ['swing'], swing(ALL, [12.12, 21.5], 8)),
  'temperature-probe': P(4, ['press'], press(ALL, [3.22, 20.78], 1.2)),
}
