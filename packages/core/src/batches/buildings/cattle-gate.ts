// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { P, type PoseSpec, swing } from '../../poses/dsl.ts'
import { path, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'cattle-gate': 'buildings',
}

export const recipes: Record<string, Recipe> = {
  'cattle-gate': (p) => [
    rect(2.5, 6.5, 19, 11, R(1, p, 5.5)),
    path('M2.5 12L21.5 12'),
    path('M2.5 17.5L12 6.5'),
    path('M12 6.5L21.5 17.5'),
    path('M2.5 3.5L2.5 21'),
    path('M21.5 3.5L21.5 21'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'cattle-gate': P(6, ['swing'], swing([0, 1, 2, 3], [2.5, 12], 4)),
}
