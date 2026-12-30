// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { P, type PoseSpec, press } from '../../poses/dsl.ts'
import { path, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'stitching-pony': 'fashion',
}

export const recipes: Record<string, Recipe> = {
  'stitching-pony': (p) => [
    path('M7 17.5C5.5 12.5 6 7.5 9 3C10.5 3 11.5 4 11.5 5.5L11.5 17.5'),
    path('M17 17.5C18.5 12.5 18 7.5 15 3C13.5 3 12.5 4 12.5 5.5L12.5 17.5'),
    rect(3, 17.5, 18, 4, R(1.5, p, 2)),
    path('M3.5 12L20.5 12'),
    path('M3.5 10L3.5 14'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'stitching-pony': P(5, ['press'], press(0, [8.84, 17.5], 1)),
}
