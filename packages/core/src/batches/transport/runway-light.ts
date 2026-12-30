// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { P, type PoseSpec, pop } from '../../poses/dsl.ts'
import { path, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'runway-light': 'transport',
}

export const recipes: Record<string, Recipe> = {
  'runway-light': (p) => [
    path('M7 15.5L7 13.5C7 7 17 7 17 13.5L17 15.5Z'),
    rect(5, 15.5, 14, 3.5, R(1, p, 1.75)),
    path('M2.5 21.5L21.5 21.5'),
    path('M12 19L12 21.5'),
    path('M12 3L12 5.5'),
    path('M4 6.5L6 8M20 6.5L18 8'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'runway-light': P(6, ['flash'], pop([4, 5], [12, 12], 0.15)),
}
