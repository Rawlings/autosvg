// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { P, type PoseSpec, swing } from '../../poses/dsl.ts'
import { path, type Recipe, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'spring-caliper': 'instruments',
}

export const recipes: Record<string, Recipe> = {
  'spring-caliper': (p) => [
    round(12, 5, 2.5, p),
    path('M10.5 7C6 10 5 15 9 21'),
    path('M13.5 7C18 10 19 15 15 21'),
    path('M6.49 14L17.51 14'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'spring-caliper': P(4, ['press'], swing(1, [12, 5], -6), swing(2, [12, 5], 6)),
}
