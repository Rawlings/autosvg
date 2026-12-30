// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, swing } from '../../poses/dsl.ts'
import { path, type Recipe } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'weekender-bag': 'shopping',
}

export const recipes: Record<string, Recipe> = {
  'weekender-bag': () => [
    path('M3 12a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z'),
    path('M8 9L8 7.5A3 3 0 0 1 11 4.5L13 4.5A3 3 0 0 1 16 7.5L16 9'),
    path('M7.5 9L7.5 20'),
    path('M16.5 9L16.5 20'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'weekender-bag': P(4, ['swing'], swing(ALL, [12, 4.5], 5)),
}
