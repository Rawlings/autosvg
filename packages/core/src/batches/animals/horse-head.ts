// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, swing } from '../../poses/dsl.ts'
import { dot, path, type Recipe } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'horse-head': 'animals',
}

export const recipes: Record<string, Recipe> = {
  'horse-head': () => [
    path(
      'M5 21.5C5 17 6.5 14 9.5 12L5.5 13.5C3.5 14 2.5 11.5 4 10L10 5L10.5 2.5L13 5C17.5 6 20 10.5 20 15C20 18 19.5 20 19 21.5',
    ),
    dot(10, 8.5),
    path('M13 5C13.5 8 15 9.5 17.5 10M16 11C15.5 13.5 16 15.5 17.5 17'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'horse-head': P(3, ['swing'], swing(ALL, [11.64, 21.5], 5)),
}
