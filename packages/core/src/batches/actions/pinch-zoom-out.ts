// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { lift, P, type PoseSpec } from '../../poses/dsl.ts'
import { path, type Recipe, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'pinch-zoom-out': 'actions',
}

export const recipes: Record<string, Recipe> = {
  'pinch-zoom-out': (p) => [
    round(5, 19, 2.5, p),
    round(19, 5, 2.5, p),
    path('M7.5 16.5L11 13M7.5 13L11 13L11 16.5'),
    path('M16.5 7.5L13 11M16.5 11L13 11L13 7.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'pinch-zoom-out': P(4, ['pinch'], lift(0, [5, 19], 1)),
}
