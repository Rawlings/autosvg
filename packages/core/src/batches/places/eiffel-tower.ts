// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, pop } from '../../poses/dsl.ts'
import { path, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'eiffel-tower': 'places',
  'arc-de-triomphe': 'places',
}

export const recipes: Record<string, Recipe> = {
  'eiffel-tower': () => [
    path('M4 21.5C8.5 15.5 10.5 10.5 11 2.5L13 2.5C13.5 10.5 15.5 15.5 20 21.5'),
    path('M8.5 21.5C8.5 19 10 17 12 17S15.5 19 15.5 21.5'),
    path('M7.94 15L16.06 15'),
    path('M9.97 9.5L14.03 9.5'),
  ],
  'arc-de-triomphe': (p) => [
    rect(4, 3.5, 16, 17.5, R(1, p, 8)),
    path('M2.5 8L21.5 8'),
    path('M8.5 21L8.5 15C8.5 10.3 15.5 10.3 15.5 15L15.5 21'),
    path('M8 3.5L8 8'),
    path('M16 3.5L16 8'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'eiffel-tower': P(4, ['shine'], pop(ALL, [12, 21.5], 0.06)),
  'arc-de-triomphe': P(5, ['rise'], pop(ALL, [12, 21], 0.06)),
}
