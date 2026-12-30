// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, press } from '../../poses/dsl.ts'
import { path, poly, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'pastry-tongs': 'tools',
  'display-dome': 'tools',
  'proofing-basket': 'tools',
  'recipe-card': 'tools',
}

export const recipes: Record<string, Recipe> = {
  'pastry-tongs': () => [
    path('M7 16L10 4.5C10.5 2 13.5 2 14 4.5L17 16'),
    path('M7 16L10.5 19.5C9 22 4.5 22 3.5 20Z'),
    path('M17 16L13.5 19.5C15 22 19.5 22 20.5 20Z'),
    path('M9 8.5L15 8.5'),
  ],
  'display-dome': (p) => [
    path('M5 16V11.5C5 7.5 8 5 12 5s7 2.5 7 6.5V16'),
    path('M12 5L12 3'),
    path('M2.5 16L21.5 16'),
    poly(
      [
        [10, 16.5],
        [14, 16.5],
        [15, 20.5],
        [9, 20.5],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    rect(8.5, 11, 7, 5, R(1, p, 2.5)),
  ],
  'proofing-basket': (p) => [
    path('M6.5 9C6.5 2.5 17.5 2.5 17.5 9'),
    rect(2.5, 9, 19, 3, R(1.5, p, 1.5)),
    path('M4 12C4.8 17 7.8 19.5 12 19.5S19.2 17 20 12'),
    path('M5.15 15.5L18.85 15.5'),
  ],
  'recipe-card': (p) => [
    rect(4, 2.5, 16, 19, R(2.5, p, 8)),
    path('M9.5 11V9.3C7 9 7.5 5.8 10 6.5c.5-2 3.5-2 4 0c2.5-.7 3 2.5.5 2.8V11Z'),
    path('M8 14.5L16 14.5'),
    path('M8 18L13 18'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'pastry-tongs': P(4, ['press'], press(1, [7, 18.72], 0.9), press(2, [17, 18.72], 0.9)),
  'display-dome': P(5, ['lift'], lift([0, 1], [12, 3], 1)),
  'proofing-basket': P(4, ['pop'], pop(0, [12, 9], 0.12)),
  'recipe-card': P(4, ['lift'], lift(ALL, [12, 21.5], 0.9)),
}
