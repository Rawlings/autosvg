// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, rattle } from '../../poses/dsl.ts'
import { path, poly, type Recipe, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'nail-grinder': 'tools',
  'bridle-bit': 'tools',
}

export const recipes: Record<string, Recipe> = {
  'nail-grinder': (p) => [
    poly(
      [
        [11.23, 7.82],
        [16.18, 12.77],
        [6.99, 21.96],
        [2.04, 17.01],
      ],
      [3, 3, 3, 3],
      p,
    ),
    poly(
      [
        [14.41, 6.76],
        [17.24, 9.59],
        [15.12, 11.71],
        [12.29, 8.88],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M15.12 7.46L18.66 3.93C19.58 3.01 20.99 4.42 20.07 5.34L16.54 8.88'),
    path('M11.59 12.41L9.46 14.54'),
  ],
  'bridle-bit': (p) => [
    path('M8 6.5C1.5 6.5 1.5 17.5 8 17.5Z'),
    path('M16 6.5C22.5 6.5 22.5 17.5 16 17.5Z'),
    round(12, 12, 1.5, p),
    path('M8 12L10.5 12'),
    path('M13.5 12L16 12'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'nail-grinder': P(4, ['rattle'], rattle(2, [17.74, 8.88], 0.8)),
  'bridle-bit': P(5, ['rattle'], rattle(ALL, [12, 12], 0.8)),
}
