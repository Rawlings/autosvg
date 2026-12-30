// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, swing } from '../../poses/dsl.ts'
import { path, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'rescue-tube': 'safety',
}

export const recipes: Record<string, Recipe> = {
  'rescue-tube': (p) => [
    rect(3.5, 5.5, 13, 6, R(3, p, 3)),
    path('M16.5 8.5C20.5 8.5 21.5 10.5 20 13S14.5 16.5 9 16'),
    round(6.5, 16, 2.5, p),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'rescue-tube': P(3, ['swing'], swing(ALL, [12.08, 12], 5)),
}
