// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { P, type PoseSpec, press } from '../../poses/dsl.ts'
import { path, type Recipe } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'sheep-shear': 'animals',
}

export const recipes: Record<string, Recipe> = {
  'sheep-shear': () => [
    path('M11 2.5L11 13L7.5 13C7.5 8.5 8.5 5 11 2.5Z'),
    path('M13 2.5L13 13L16.5 13C16.5 8.5 15.5 5 13 2.5Z'),
    path('M9 13C9 15 6 15.5 6 18C6 20 8.5 21.5 12 21.5S18 20 18 18C18 15.5 15 15 15 13'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'sheep-shear': P(3, ['press'], press(0, [9.25, 13], 0.8)),
}
