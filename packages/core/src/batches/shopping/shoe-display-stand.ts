// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, rattle, swing } from '../../poses/dsl.ts'
import { path, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'shoe-display-stand': 'shopping',
  'shoe-cabinet': 'shopping',
  'shoe-bag': 'shopping',
}

export const recipes: Record<string, Recipe> = {
  'shoe-display-stand': (p) => [
    path('M4 4C5.5 6 8 6 9.5 4.5L13 8C15.5 9 19.5 9.5 20 12.5L4 12.5Z'),
    path('M12 12.5L12 18.5'),
    path('M7 21L17 21'),
    rect(8, 18.5, 8, 2.5, R(1, p, 1.25)),
  ],
  'shoe-cabinet': (p) => [
    rect(3.5, 3, 17, 16.5, R(2, p, 8.25)),
    path('M3.5 11.2L20.5 11.2'),
    path('M7 6C8 7.5 9.5 7.5 10.5 6.5L12.5 8C14.5 8.5 16.5 8.5 17 9.5L7 9.5Z'),
    path('M7 14C8 15.5 9.5 15.5 10.5 14.5L12.5 16C14.5 16.5 16.5 16.5 17 17.5L7 17.5Z'),
    path('M6 19.5L6 21.5'),
    path('M18 19.5L18 21.5'),
  ],
  'shoe-bag': () => [
    path('M8 7C6 10 4.5 13 4.5 16.5C4.5 20 7 21.5 12 21.5C17 21.5 19.5 20 19.5 16.5C19.5 13 18 10 16 7Z'),
    path('M8 7L7 3.5C10 5 14 5 17 3.5L16 7Z'),
    path('M16 7C19 7.5 20 9 20 11'),
    path('M7.5 13C8.5 14.5 10 14.5 11 13.5L13 15.5C15 16 16.5 16 16.5 17.5L7.5 17.5Z'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'shoe-display-stand': P(4, ['lift'], lift(0, [12, 8.25], 1.2)),
  'shoe-cabinet': P(6, ['rattle'], rattle(ALL, [12, 21.5], 0.8)),
  'shoe-bag': P(4, ['swing'], swing(ALL, [12.25, 3.5], 4)),
}
