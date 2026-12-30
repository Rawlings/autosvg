// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec } from '../../poses/dsl.ts'
import { path, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'ankle-weight': 'health',
}

export const recipes: Record<string, Recipe> = {
  'ankle-weight': (p) => [
    path('M7 2.5L7 9M14.5 2.5L14.5 9'),
    rect(5.5, 9, 11, 6.5, R(2, p, 3.25)),
    path('M9 9L9 15.5M13 9L13 15.5'),
    path('M7 15.5L7 19.5C7 20.6 7.9 21.5 9 21.5L17.5 21.5C19 21.5 19 18.5 17 18L14.5 17L14.5 15.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'ankle-weight': P(4, ['lift'], lift(ALL, [12.03, 2.5], 1)),
}
