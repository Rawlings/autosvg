// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { lift, P, type PoseSpec } from '../../poses/dsl.ts'
import { path, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'zip-file': 'files',
}

export const recipes: Record<string, Recipe> = {
  'zip-file': (p) => [
    path('M14 3H8C6.3 3 5 4.3 5 6v12c0 1.7 1.3 3 3 3h8c1.7 0 3-1.3 3-3V8z'),
    path('M14 3v3.5c0 .8.7 1.5 1.5 1.5H19'),
    path('M9.5 5.5h2M11.5 8h2M9.5 10.5h2'),
    rect(10, 13, 3, 4.5, R(1, p, 1.5)),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'zip-file': P(4, ['press'], lift(3, [11.5, 15.25], 1)),
}
