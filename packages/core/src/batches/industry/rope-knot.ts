// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, pop } from '../../poses/dsl.ts'
import { path, type Recipe } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'rope-knot': 'industry',
}

export const recipes: Record<string, Recipe> = {
  'rope-knot': () => [path('M2.5 17C7 17 10 15 12 12S18 8 18 12S13 18 9 15S8 6 12 7S17 15 21.5 16')],
}

export const poses: Record<string, PoseSpec> = {
  'rope-knot': P(1, ['pop'], pop(ALL, [12, 11.94], 0.1)),
}
