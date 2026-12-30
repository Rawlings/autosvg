// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, swing } from '../../poses/dsl.ts'
import { path, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'artist-easel': 'design',
}

export const recipes: Record<string, Recipe> = {
  'artist-easel': (p) => [
    rect(5, 5, 14, 10, R(1.5, p, 5)),
    path('M12 2.5L12 5'),
    path('M8 15L5 21.5'),
    path('M16 15L19 21.5'),
    path('M12 15L12 19'),
    path('M8 12L11 9L13 11L14.5 9.5L16 11'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'artist-easel': P(6, ['swing'], swing(ALL, [12, 21.5], 4)),
}
