// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, swing } from '../../poses/dsl.ts'
import { path, type Recipe } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'ear-drops': 'health',
  'sign-language-hands': 'health',
}

export const recipes: Record<string, Recipe> = {
  'ear-drops': () => [
    path('M2.5 13.5A6 6 0 0 1 14.5 13.5C14.5 16.5 12 17 11 19S8.5 22 6.5 21.5'),
    path('M6 13.5A2.5 2.5 0 0 1 11 13.5C11 15 9.5 15 9 16.5'),
    path('M15.5 5.5L18 2.5A2 2 0 0 1 21 5.5L18 8Z'),
    path('M15 9C16 10.3 16.5 11 16.5 11.8A1.5 1.5 0 0 1 13.5 11.8C13.5 11 14 10.3 15 9Z'),
  ],
  'sign-language-hands': () => [
    path(
      'M7 21.5L7 18.5L3.5 14C2.5 12.5 4.3 11 5.5 12.2L7.5 14L7.5 4.5A1.5 1.5 0 0 1 10.5 4.5L10.5 12L14.5 12L14.5 7A1.5 1.5 0 0 1 17.5 7L17.5 16C17.5 18 16.5 19 15.5 19.5L15.5 21.5',
    ),
    path('M10.5 12L10.5 13.5'),
    path('M14.5 12L14.5 13.5'),
    path('M20 3.5C21 4.5 21.5 5.5 21.5 6.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'ear-drops': P(4, ['lift'], lift(3, [15, 9], -1.2)),
  'sign-language-hands': P(4, ['swing'], swing(ALL, [12.35, 21.5], 10)),
}
