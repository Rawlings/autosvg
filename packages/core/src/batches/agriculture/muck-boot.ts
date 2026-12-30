// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec } from '../../poses/dsl.ts'
import { path, type Recipe } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'muck-boot': 'agriculture',
}

export const recipes: Record<string, Recipe> = {
  'muck-boot': () => [
    path(
      'M5 3L13 3L13 12.5L17 14C19 14.8 19.5 16 19.5 18L19.5 21L17 21L17 19.5L14.5 19.5L14.5 21L12 21L12 19.5L9.5 19.5L9.5 21L5 21Z',
    ),
    path('M5 6L13 6'),
    path('M5 17L19.44 17'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'muck-boot': P(3, ['lift'], lift(ALL, [12.25, 21], 1)),
}
