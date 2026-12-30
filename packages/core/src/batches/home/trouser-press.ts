// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { P, type PoseSpec, press } from '../../poses/dsl.ts'
import { path, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'trouser-press': 'home',
}

export const recipes: Record<string, Recipe> = {
  'trouser-press': (p) => [
    rect(6, 3, 12, 15, R(2, p, 6)),
    path('M9 6h6l.5 9h-2.5L12 9.5L11 15H8.5z'),
    path('M8 18L6.5 21'),
    path('M16 18L17.5 21'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'trouser-press': P(4, ['press'], press([0, 1], [12, 3], 1)),
}
