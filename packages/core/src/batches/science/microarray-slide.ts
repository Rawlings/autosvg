// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { P, type PoseSpec, pop } from '../../poses/dsl.ts'
import { dot, path, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'microarray-slide': 'science',
}

export const recipes: Record<string, Recipe> = {
  'microarray-slide': (p) => [
    rect(6, 3, 12, 18, R(2, p, 6)),
    path('M6 8L18 8'),
    dot(9.5, 12.5),
    dot(14.5, 12.5),
    dot(9.5, 16.5),
    dot(14.5, 16.5),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'microarray-slide': P(6, ['pop'], pop([2, 5], [12, 14.5], 0.12)),
}
