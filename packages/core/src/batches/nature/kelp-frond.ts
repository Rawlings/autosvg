// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, swing } from '../../poses/dsl.ts'
import { path, type Recipe } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'kelp-frond': 'nature',
}

export const recipes: Record<string, Recipe> = {
  'kelp-frond': () => [
    path('M10 21.5C13 17.5 8 14.5 10 10.5S12 5 11 2.5C15 4.5 15 7.5 13.5 10.5S15.5 16.5 13 21.5Z'),
    path('M10 18C7 17 4.5 15 5.5 12S4 8 4.5 5C7.5 6.5 8.5 9 7.5 11.5S8 15 10 18Z'),
    path('M14 18C16 17 19 15.5 18.5 12S19.5 8 20.5 6C17 6.5 15.5 9 16 11.5S14 15 14 18Z'),
    path('M7 21.5L17 21.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'kelp-frond': P(4, ['swing'], swing(ALL, [12.47, 21.5], 5)),
}
