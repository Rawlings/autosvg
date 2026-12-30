// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, rattle } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  canape: 'food',
  'charcuterie-board': 'food',
  'fruit-skewer': 'food',
  'boxed-lunch': 'food',
}

export const recipes: Record<string, Recipe> = {
  canape: (p) => [
    rect(3, 16, 18, 4.5, R(2, p, 2.25)),
    path('M5 16c0-6 14-6 14 0'),
    round(12, 9, 2.5, p),
    path('M12 6.5L17 2.5'),
  ],
  'charcuterie-board': (p) => [
    rect(2.5, 5.5, 16.5, 13, R(3, p, 6.5)),
    path('M19 10L20 10C22.2 10 22.2 14 20 14L19 14'),
    round(8, 12, 3, p),
    dot(8, 12),
    poly(
      [
        [12.5, 15.5],
        [16, 8.5],
        [16, 15.5],
      ],
      [0.5, 0.5, 0.5],
      p,
    ),
  ],
  'fruit-skewer': (p) => [
    path('M3 21L6.5 17.5'),
    round(9, 15, 3.5, p),
    poly(
      [
        [13.5, 6.26],
        [17.74, 10.5],
        [13.5, 14.74],
        [9.26, 10.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
    round(17, 7, 2.5, p),
    path('M18.77 5.23L21 3'),
  ],
  'boxed-lunch': (p) => [
    rect(3, 5, 18, 15, R(2.5, p, 7.5)),
    path('M12 5L12 20'),
    path('M12 12.5L21 12.5'),
    round(7.5, 12.5, 2, p),
    path('M15 17.5L17 15.5'),
    path('M17.5 18L19 16.5'),
    round(16.5, 9, 1.5, p),
  ],
}

export const poses: Record<string, PoseSpec> = {
  canape: P(4, ['serve'], lift(ALL, [12, 20.5], 1)),
  'charcuterie-board': P(5, ['serve'], lift(ALL, [12.07, 18.5], 1)),
  'fruit-skewer': P(5, ['serve'], rattle(ALL, [12, 12], 0.8)),
  'boxed-lunch': P(7, ['serve'], lift(ALL, [12, 20], 1)),
}
