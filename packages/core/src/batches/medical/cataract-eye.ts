// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { P, type PoseSpec, pop } from '../../poses/dsl.ts'
import { path, type Recipe, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'cataract-eye': 'medical',
}

export const recipes: Record<string, Recipe> = {
  'cataract-eye': (p) => [
    path('M2.5 12C5 7.5 8.5 5 12 5S19 7.5 21.5 12C19 16.5 15.5 19 12 19S5 16.5 2.5 12Z'),
    round(12, 12, 4.5, p),
    path('M9.5 13L13 9.5'),
    path('M11 14.5L14.5 11'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'cataract-eye': P(4, ['pop'], pop([1, 2, 3], [12, 12], 0.12)),
}
