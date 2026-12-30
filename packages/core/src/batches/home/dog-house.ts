// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, press } from '../../poses/dsl.ts'
import { path, pline, poly, type Recipe } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'dog-house': 'home',
  'pet-bed': 'home',
}

export const recipes: Record<string, Recipe> = {
  'dog-house': (p) => [
    poly(
      [
        [3, 11],
        [12, 4],
        [21, 11],
      ],
      [1, 1, 1],
      p,
    ),
    pline(
      [
        [6, 11],
        [6, 20],
        [18, 20],
        [18, 11],
      ],
      [0, 1, 1, 0],
      p,
    ),
    path('M9 20V16a3 3 0 0 1 6 0v4'),
  ],
  'pet-bed': () => [
    path(
      'M2.5 12C2.5 10 4 9 5.5 9.5C7 10 7 13 12 13s5-3 6.5-3.5C20 9 21.5 10 21.5 12V15.5C21.5 18.5 17.5 20.5 12 20.5S2.5 18.5 2.5 15.5z',
    ),
    path('M2.5 13.5C4 16.5 8 17 12 17s8-.5 9.5-3.5'),
    path(
      'M9.5 4.5H14.5C14.3 2.3 17.5 2.3 17 4.8C18.5 6 16.5 8.5 14.5 7H9.5C7.5 8.5 5.5 6 7 4.8C6.5 2.3 9.7 2.3 9.5 4.5z',
    ),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'dog-house': P(3, ['settle'], press(ALL, [12, 20], 0.8)),
  'pet-bed': P(3, ['breathe'], press(2, [12, 7.47], 1)),
}
