// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, rattle } from '../../poses/dsl.ts'
import { path, poly, type Recipe } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'crime-tape': 'people',
}

export const recipes: Record<string, Recipe> = {
  'crime-tape': (p) => [
    poly(
      [
        [2.5, 13.5],
        [21.5, 7.5],
        [21.5, 12.5],
        [2.5, 18.5],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M6.36 17.28L10.3 11'),
    path('M11.03 15.8L15 9.6'),
    path('M15.74 14.32L19.7 8.1'),
    path('M3.2 4.5L12.23 10.43'),
    path('M5.7 2.8L15 8.2'),
    path('M13.96 14.88L20.5 18.9'),
    path('M11.34 15.7L19 20.8'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'crime-tape': P(8, ['rattle'], rattle(ALL, [12, 11.8], 0.8)),
}
