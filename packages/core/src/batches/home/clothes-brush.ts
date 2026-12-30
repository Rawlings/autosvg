// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, press, rattle } from '../../poses/dsl.ts'
import { path, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'clothes-brush': 'home',
  'shoe-rack-bench': 'home',
}

export const recipes: Record<string, Recipe> = {
  'clothes-brush': (p) => [
    path('M6 10C6 3.5 18 3.5 18 10'),
    rect(2.5, 10, 19, 4, R(2, p, 2)),
    path('M5.5 14L5.5 18'),
    path('M9.8 14L9.8 18'),
    path('M14.2 14L14.2 18'),
    path('M18.5 14L18.5 18'),
  ],
  'shoe-rack-bench': (p) => [
    rect(3, 4, 18, 4, R(2, p, 2)),
    path('M4.5 8L4.5 20'),
    path('M19.5 8L19.5 20'),
    path('M4.5 17L19.5 17'),
    path('M7.5 17L7.5 12L10 12C10.5 14 13 14 15 14.5C16 14.8 16.5 15.5 16.5 17'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'clothes-brush': P(6, ['rattle'], rattle(ALL, [12, 11.56], 1)),
  'shoe-rack-bench': P(5, ['press'], press(0, [12, 8], 1)),
}
