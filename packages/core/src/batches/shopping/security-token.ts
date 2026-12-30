// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { P, type PoseSpec, press } from '../../poses/dsl.ts'
import { path, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'security-token': 'shopping',
}

export const recipes: Record<string, Recipe> = {
  'security-token': (p) => [
    rect(9, 2.5, 6, 5, R(1, p, 2.5)),
    rect(6, 7.5, 12, 14, R(3, p, 6)),
    rect(9.5, 14.5, 5, 4, R(1, p, 2)),
    path('M10.5 14.5L10.5 12.5C10.5 10.5 13.5 10.5 13.5 12.5L13.5 14.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'security-token': P(4, ['press'], press([2, 3], [12, 14.75], 0.8)),
}
