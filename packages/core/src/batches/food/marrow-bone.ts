// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, press, swing } from '../../poses/dsl.ts'
import { dot, path, type Recipe, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'marrow-bone': 'food',
  'liver-pate-tin': 'food',
  'black-pudding': 'food',
  'quail-egg': 'food',
  'burger-patty': 'food',
  'roast-ham': 'food',
}

export const recipes: Record<string, Recipe> = {
  'marrow-bone': () => [
    path(
      'M9.5 6.5C8.5 2.5 13.5 2 15 4.5C19 2.5 23 7.5 19.5 10C18.5 11.5 17 11.5 16 11L11 16C11.5 17 11.5 18.5 10 19.5C8.5 23 2.5 21.5 4.5 17C1.5 15.5 3 11 6.5 11.5C7.5 12 8.5 12 9 11.5L11.5 9C11.5 8.5 10 8 9.5 6.5Z',
    ),
    path('M9.5 14.25L14.25 9.5'),
  ],
  'liver-pate-tin': (p) => [
    path('M3 9C3 3.5 21 3.5 21 9C21 14.5 3 14.5 3 9Z'),
    path('M3 9L3 16C3 21.5 21 21.5 21 16L21 9'),
    round(14.5, 9, 1.5, p),
    path('M13 9L7.5 9.5'),
  ],
  'black-pudding': () => [
    path('M15.5 5.5L8 5.5C2 5.5 2 18.5 8 18.5L15.5 18.5'),
    path('M15.5 5.5C9.5 5.5 9.5 18.5 15.5 18.5S21.5 5.5 15.5 5.5Z'),
    dot(14, 9.5),
    dot(17, 11),
    dot(15, 14.5),
  ],
  'quail-egg': (p) => [
    path('M12 3C16.5 3 19.5 10 19.5 14C19.5 18.5 16.5 21 12 21S4.5 18.5 4.5 14C4.5 10 7.5 3 12 3Z'),
    round(10, 9.5, 1, p),
    round(14.5, 13, 1.5, p),
    dot(9, 14.5),
    round(11, 17, 1, p),
    dot(14, 7.5),
  ],
  'burger-patty': () => [
    path('M3 10C3 3.5 21 3.5 21 10C21 16.5 3 16.5 3 10Z'),
    path('M3 10L3 13C3 21 21 21 21 13L21 10'),
    path('M7 9L10 12.5'),
    path('M11 7L16 12.5'),
    path('M15 7L17 9'),
  ],
  'roast-ham': () => [
    path(
      'M3 14.5C3 9 7.5 7 11.5 7C13 7 14 6.5 15 5.5L18 8.5C17 9.5 16.5 10.5 16.5 12C16.5 17 13.5 21 9.5 21S3 18.5 3 14.5Z',
    ),
    path('M16 6.5L18.5 4C18 2 21 2.5 20 4C22 4 21.5 7 19.5 5.5L17 7.5'),
    path('M5.5 12L13.09 19.78M9 9.5L15.87 15.81M12.5 11L5.5 18'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'marrow-bone': P(2, ['swing'], swing(ALL, [11.87, 12.2], 10)),
  'liver-pate-tin': P(4, ['lift'], lift([2, 3], [11.75, 9], 1)),
  'black-pudding': P(5, ['press'], press(ALL, [11.75, 18.5], 0.9)),
  'quail-egg': P(6, ['swing'], swing(ALL, [12, 21], 8)),
  'burger-patty': P(5, ['press'], press(ALL, [12, 19], 0.9)),
  'roast-ham': P(3, ['swing'], swing(ALL, [12.14, 11.84], 8)),
}
