// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec } from '../../poses/dsl.ts'
import { path, type Recipe, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'cherry-tomato': 'produce',
}

export const recipes: Record<string, Recipe> = {
  'cherry-tomato': (p) => [
    round(12, 14, 7.5, p),
    path('M7.5 10C10.5 10.5 11.5 9 12 6.5C12.5 9 13.5 10.5 16.5 10'),
    path('M12 6.5L12 11.5'),
    path('M12 6.5C12 4 13 3 15 3'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'cherry-tomato': P(4, ['bounce'], lift(ALL, [12, 21.5], 1)),
}
