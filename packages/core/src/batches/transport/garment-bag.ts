// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, swing } from '../../poses/dsl.ts'
import { path, type Recipe } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'garment-bag': 'transport',
  'vanity-case': 'transport',
}

export const recipes: Record<string, Recipe> = {
  'garment-bag': () => [
    path('M10 5C10 2.5 14 2.5 14 5C14 6.2 12 6.3 12 7.8'),
    path('M9.5 7.8L14.5 7.8L19 11L19 20.5C19 21.1 18.6 21.5 18 21.5L6 21.5C5.4 21.5 5 21.1 5 20.5L5 11Z'),
    path('M12 11L12 18.5'),
  ],
  'vanity-case': () => [
    path('M3 12C3 9 5.2 7 8 7L16 7C18.8 7 21 9 21 12L21 19C21 19.9 20.4 20.5 19.5 20.5L4.5 20.5C3.6 20.5 3 19.9 3 19Z'),
    path('M8.5 7L8.5 5.5C8.5 4.5 9.2 4 10 4L14 4C14.8 4 15.5 4.5 15.5 5.5L15.5 7'),
    path('M3 12.5L21 12.5'),
    path('M12 11L12 14.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'garment-bag': P(3, ['swing'], swing(ALL, [12, 3.13], 6)),
  'vanity-case': P(4, ['bounce'], lift(ALL, [12, 20.5], 1)),
}
