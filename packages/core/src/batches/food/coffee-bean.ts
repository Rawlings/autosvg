// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, rattle } from '../../poses/dsl.ts'
import { path, type Recipe } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'coffee-bean': 'food',
}

export const recipes: Record<string, Recipe> = {
  'coffee-bean': () => [
    path('M17 3.5C21 6.5 20.5 13 16.5 17.5C12.5 21.5 8 22 6 19.5C3 16 4 10.5 8 6.5C11 3.5 14.5 2.5 17 3.5Z'),
    path('M16 4.5C15.5 9 13 10.5 11 12.5C9 14.5 7.5 16 6.54 20.05'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'coffee-bean': P(2, ['rattle'], rattle(ALL, [12.01, 12.08], 0.8)),
}
