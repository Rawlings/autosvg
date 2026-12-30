// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, rattle } from '../../poses/dsl.ts'
import { dot, path, type Recipe } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'salon-trolley': 'office',
}

export const recipes: Record<string, Recipe> = {
  'salon-trolley': () => [
    path('M5 7.5L5 18.5M19 7.5L19 18.5'),
    path('M5 9L19 9M5 14L19 14M5 18.5L19 18.5'),
    path('M7.5 9L7.5 5L8.5 5L8.5 3L10.5 3L10.5 5L11.5 5L11.5 9M13.5 9L14 4L15.5 4L16 9'),
    dot(5, 21),
    dot(19, 21),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'salon-trolley': P(5, ['rattle'], rattle(ALL, [12, 21.5], 0.8)),
}
