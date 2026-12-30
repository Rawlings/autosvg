// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, rattle } from '../../poses/dsl.ts'
import { path, type Recipe } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'pint-glass': 'drinks',
  'wheat-beer-glass': 'drinks',
}

export const recipes: Record<string, Recipe> = {
  'pint-glass': () => [
    path('M6 3L18 3C18 5 17.8 6 18 7.5C18.2 8.7 17.8 9 17.5 11L16 21L8 21L6.5 11C6.2 9 5.8 8.7 6 7.5C6.2 6 6 5 6 3Z'),
    path('M6 6.5C8 5.5 10 5.5 12 6.5S16 7.5 18 6.5'),
  ],
  'wheat-beer-glass': () => [
    path('M6.5 3L17.5 3C18.5 8 14.5 10 14.5 14.5C14.5 17 16 18 16 21L8 21C8 18 9.5 17 9.5 14.5C9.5 10 5.5 8 6.5 3Z'),
    path('M6.73 7C8.5 5.5 10 5.5 12 7S15.5 8.5 17.27 7'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'pint-glass': P(2, ['rattle'], rattle(ALL, [12, 21], 0.9)),
  'wheat-beer-glass': P(2, ['rattle'], rattle(ALL, [12, 21], 0.9)),
}
