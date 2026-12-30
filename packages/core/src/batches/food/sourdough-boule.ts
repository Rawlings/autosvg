// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, press, swing } from '../../poses/dsl.ts'
import { dot, path, type Recipe } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'sourdough-boule': 'food',
  'sandwich-loaf': 'food',
  'rye-loaf': 'food',
  'bread-slice': 'food',
}

export const recipes: Record<string, Recipe> = {
  'sourdough-boule': () => [
    path('M3 15C3 9.5 7 5.5 12 5.5S21 9.5 21 15C21 17.2 19.5 18.5 17.5 18.5L6.5 18.5C4.5 18.5 3 17.2 3 15Z'),
    path('M8 10.5C11.5 11 14.5 12.5 16 15'),
    path('M15.5 10C14 12.5 11.5 14.3 8 15'),
  ],
  'sandwich-loaf': () => [
    path('M4 18.5L4 11.5C3 11 2.5 10 2.5 9C2.5 7 4.5 5.5 7 5.5S11.5 7 11.5 9C11.5 10 11 11 10 11.5L10 18.5Z'),
    path('M7 5.5L17 5.5C19.5 5.5 21.5 7 21.5 9C21.5 10 21 11 20 11.5L20 18.5L10 18.5'),
  ],
  'rye-loaf': () => [
    path('M2.5 14C2.5 9.5 7 6.5 12 6.5S21.5 9.5 21.5 14C21.5 16.5 19.5 17.5 17 17.5L7 17.5C4.5 17.5 2.5 16.5 2.5 14Z'),
    path('M7 13L9.5 10'),
    path('M11.5 13L14 10'),
    path('M16 13L18.5 10.5'),
  ],
  'bread-slice': () => [
    path('M5.5 21L5.5 11C4 10.5 3 9 3 7.5C3 4.8 5.5 3 8.5 3L15.5 3C18.5 3 21 4.8 21 7.5C21 9 20 10.5 18.5 11L18.5 21Z'),
    dot(9, 13),
    dot(14.5, 11),
    dot(14, 16.5),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'sourdough-boule': P(3, ['rise'], pop(ALL, [12, 18.5], 0.1)),
  'sandwich-loaf': P(2, ['slice'], press(0, [7, 12], 1), lift(1, [14.25, 12], 0.8)),
  'rye-loaf': P(4, ['rise'], pop(ALL, [12, 17.5], 0.1)),
  'bread-slice': P(4, ['flip'], swing(ALL, [12, 21], 7)),
}
