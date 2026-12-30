// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { lift, P, type PoseSpec } from '../../poses/dsl.ts'
import { path, type Recipe } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'ayran-glass': 'drinks',
}

export const recipes: Record<string, Recipe> = {
  'ayran-glass': () => [
    path('M6.5 9.5L8 20A1.5 1.5 0 0 0 9.5 21.5L14.5 21.5A1.5 1.5 0 0 0 16 20L17.5 9.5Z'),
    path('M6.5 9.5C4.5 8.5 5.5 5.5 8 6C8.5 3.5 13 3 14 5.5C16.5 4.5 19 7.5 17.5 9.5'),
    path('M14.5 5.5C14.5 3.5 16 2.5 18.5 2.5C18.5 4.5 17 6 14.5 5.5Z'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'ayran-glass': P(3, ['lift'], lift(2, [14.5, 5.6], 0.8)),
}
