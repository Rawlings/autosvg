// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { P, type PoseSpec, swing } from '../../poses/dsl.ts'
import { dot, path, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'alarm-panel': 'people',
}

export const recipes: Record<string, Recipe> = {
  'alarm-panel': (p) => [
    rect(3.5, 4, 17, 16, R(2.5, p, 8)),
    path('M6.5 13.5C7.5 12.7 7.5 12 7.5 10.5A2.5 2.5 0 0 1 12.5 10.5C12.5 12 12.5 12.7 13.5 13.5Z'),
    path('M9 16L11 16'),
    dot(17, 9),
    dot(17, 12.5),
    dot(17, 16),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'alarm-panel': P(6, ['rattle'], swing([1, 2], [10, 8], 8)),
}
