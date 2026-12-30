// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, rattle } from '../../poses/dsl.ts'
import { path, type Recipe, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'quadcopter-controller': 'computing',
}

export const recipes: Record<string, Recipe> = {
  'quadcopter-controller': (p) => [
    path(
      'M7.5 8L16.5 8C19.5 8 21.5 11 21.5 15.5C21.5 18 20.5 19.5 19 19.5C17 19.5 16.5 17 15 17L9 17C7.5 17 7 19.5 5 19.5C3.5 19.5 2.5 18 2.5 15.5C2.5 11 4.5 8 7.5 8Z',
    ),
    round(8, 12.5, 1.5, p),
    round(16, 12.5, 1.5, p),
    path('M8 8L6 3.5'),
    path('M16 8L18 3.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'quadcopter-controller': P(5, ['rattle'], rattle(ALL, [12, 11.5], 1)),
}
