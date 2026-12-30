// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, rattle } from '../../poses/dsl.ts'
import { path, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'catering-van': 'transport',
  'airline-trolley': 'transport',
  'meal-tray': 'transport',
}

export const recipes: Record<string, Recipe> = {
  'catering-van': (p) => [
    path('M5 17.5L3 17.5L3 6C3 5.4 3.4 5 4 5L14.5 5C15.1 5 15.5 5.4 15.5 6L15.5 17.5L9 17.5'),
    path('M15.5 8.5L18 8.5L21 12.5L21 16.5C21 17.1 20.6 17.5 20 17.5L19 17.5'),
    round(7, 17.5, 2, p),
    round(17, 17.5, 2, p),
    path('M6 12.5C6 8 12.5 8 12.5 12.5Z'),
    path('M9.25 9.1L9.25 8'),
  ],
  'airline-trolley': (p) => [
    rect(6, 3.5, 12, 15, R(2, p, 6)),
    path('M6 8.5L18 8.5'),
    path('M6 13.5L18 13.5'),
    path('M10 6L14 6'),
    round(8.5, 20, 1, p),
    round(15.5, 20, 1, p),
  ],
  'meal-tray': (p) => [
    rect(2.5, 6, 19, 13, R(2.5, p, 6.5)),
    rect(5.5, 9, 7, 7, R(1.5, p, 3.5)),
    round(16.5, 10.5, 2, p),
    path('M15 15.5L18.5 15.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'catering-van': P(6, ['drive'], rattle(ALL, [12, 19.5], 0.8)),
  'airline-trolley': P(6, ['roll'], rattle(ALL, [12, 21], 0.8)),
  'meal-tray': P(4, ['serve'], lift(ALL, [12, 19], 1)),
}
