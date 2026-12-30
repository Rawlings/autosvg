// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, press } from '../../poses/dsl.ts'
import { path, type Recipe, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'baseball-glove': 'health',
}

export const recipes: Record<string, Recipe> = {
  'baseball-glove': (p) => [
    path(
      'M8 21C4.5 21 3 15.5 3 12L3 8.5C3 6.5 6.5 6.5 6.5 8.5C6.5 3.5 10.5 3.5 10.5 6C11 3 15 3.5 15 6.5C16 4.5 19 5 19 7.5L19 10C20 8.5 22 9.5 21.5 12C20.9 15 17 21 12 21Z',
    ),
    round(12, 13, 4.5, p),
    path('M9.5 9.34C11.5 11.5 11.5 14.5 9.5 16.66'),
    path('M14.5 9.34C12.5 11.5 12.5 14.5 14.5 16.66'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'baseball-glove': P(4, ['press'], press(ALL, [12.29, 21], 1)),
}
