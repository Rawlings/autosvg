// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { P, type PoseSpec, pop, press } from '../../poses/dsl.ts'
import { path, poly, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'doppler-probe': 'instruments',
  'sphygmomanometer-mercury': 'instruments',
}

export const recipes: Record<string, Recipe> = {
  'doppler-probe': (p) => [
    poly(
      [
        [15.62, 4.34],
        [19.51, 8.23],
        [11.73, 16.01],
        [7.84, 12.12],
      ],
      [2.5, 2.5, 2.5, 2.5],
      p,
    ),
    path('M17.1 5.86C18.5 4 19.5 3 21.5 3'),
    path('M2.5 15C2.5 18.5 5.5 21.5 9 21.5'),
    path('M6 14c0 2 2 4 4 4'),
  ],
  'sphygmomanometer-mercury': (p) => [
    rect(3, 16, 18, 5.5, R(1.5, p, 2.75)),
    rect(4.5, 2.5, 8, 13.5, R(1.5, p, 4)),
    path('M7.5 13.5L7.5 7'),
    path('M10 6L12.5 6'),
    path('M10 9.5L12.5 9.5'),
    path('M18 4C19.5 4 20.5 5.5 20.5 7.5S19.5 11 18 11S15.5 9.5 15.5 7.5S16.5 4 18 4Z'),
    path('M18 11v5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'doppler-probe': P(4, ['pulse'], pop([2, 3], [10, 14], 0.15)),
  'sphygmomanometer-mercury': P(7, ['press'], press(5, [18, 7.5], 1)),
}
