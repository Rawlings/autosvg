// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, rattle, swing } from '../../poses/dsl.ts'
import { path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'dutch-oven': 'tools',
  'steamer-basket': 'tools',
  'double-boiler': 'tools',
  'pot-lid': 'tools',
  'pot-holder': 'tools',
  'oven-mitt': 'tools',
  'mixing-bowl': 'tools',
  'salad-spinner': 'tools',
  'box-grater': 'tools',
}

export const recipes: Record<string, Recipe> = {
  'dutch-oven': (p) => [
    path('M5 10.5L19 10.5L19 16.5C19 19 17.2 20.5 15 20.5L9 20.5C6.8 20.5 5 19 5 16.5Z'),
    path('M3.5 10.5L20.5 10.5'),
    path('M6 10.5C6.5 6.5 17.5 6.5 18 10.5'),
    rect(10, 4.5, 4, 3, R(1, p, 1.5)),
    path('M5 13C1.5 13 1.5 17 5 17'),
    path('M19 13C22.5 13 22.5 17 19 17'),
  ],
  'steamer-basket': (p) => [
    path('M3.5 9C3.5 2.5 20.5 2.5 20.5 9Z'),
    rect(3.5, 9, 17, 5.5, R(1.5, p, 2.75)),
    rect(3.5, 14.5, 17, 6, R(1.5, p, 3)),
    path('M12 4.2L12 2.8'),
  ],
  'double-boiler': () => [
    path('M5 11L5 4.5L16 4.5L16 11'),
    path('M16 7L21 7'),
    path('M3 11L18 11L18 18C18 19.2 17.2 20 16 20L5 20C3.8 20 3 19.2 3 18Z'),
    path('M18 13.5L21 13.5'),
    path('M6 15.5C7.5 14.3 9 14.3 10.5 15.5S13.5 16.7 15 15.5'),
  ],
  'pot-lid': (p) => [
    path('M3.5 15.5C4 8 20 8 20.5 15.5Z'),
    rect(2.5, 15.5, 19, 3, R(1.5, p, 1.5)),
    path('M10.5 10L10.5 7.5M13.5 10L13.5 7.5'),
    rect(9, 4.5, 6, 3, R(1.5, p, 1.5)),
  ],
  'pot-holder': (p) => [
    poly(
      [
        [12, 5.51],
        [20.49, 14],
        [12, 22.49],
        [3.51, 14],
      ],
      [2.5, 2.5, 2.5, 2.5],
      p,
    ),
    round(12, 4, 1.5, p),
    path('M9 11L15 17'),
    path('M15 11L9 17'),
  ],
  'oven-mitt': (p) => [
    path('M5 17L5 8.5C5 1 15.5 1 15.5 8.5L15.5 10.5L16.5 9C18 7 21 8.5 19.5 11L15.5 17Z'),
    rect(4.5, 17, 11.5, 4, R(1, p, 2)),
  ],
  'mixing-bowl': () => [
    path('M3 11L21 11C21 16 17.5 19.5 12 19.5S3 16 3 11Z'),
    path('M8.08 18.8L7.5 21L16.5 21L15.92 18.8'),
    path('M13 11L18.5 3'),
    path('M6 11c0-4 7-4 8 0'),
  ],
  'salad-spinner': (p) => [
    path('M4 10.5L20 10.5L18.5 19C18.3 20 17.5 20.5 16.5 20.5L7.5 20.5C6.5 20.5 5.7 20 5.5 19Z'),
    path('M4 10.5C4 5.5 20 5.5 20 10.5'),
    path('M12 6.8L12 3.5L16.5 3.5'),
    round(18, 4, 1.5, p),
    path('M9 13.5L9.5 17.5'),
    path('M15 13.5L14.5 17.5'),
  ],
  'box-grater': () => [
    path('M7.5 7L16.5 7L18.5 20.5L5.5 20.5Z'),
    path('M9 7V4c0-2 6-2 6 0v3'),
    path('M9.5 11.5C10 10.5 11 10.5 11.5 11.5'),
    path('M13 11.5C13.5 10.5 14.5 10.5 15 11.5'),
    path('M9.2 15.5C9.7 14.5 10.7 14.5 11.2 15.5'),
    path('M13 15.5C13.5 14.5 14.5 14.5 15 15.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'dutch-oven': P(6, ['lid'], lift([2, 3], [12, 10.5], 1.2)),
  'steamer-basket': P(4, ['steam'], lift([0, 3], [12, 9], 1.2)),
  'double-boiler': P(5, ['simmer'], rattle(4, [10.5, 15.5], 1)),
  'pot-lid': P(4, ['lid'], lift(ALL, [12, 18.5], 1.2)),
  'pot-holder': P(4, ['swing'], swing(ALL, [12, 2.5], 8)),
  'oven-mitt': P(2, ['grab'], swing(ALL, [12.2, 21], 8)),
  'mixing-bowl': P(4, ['stir'], swing(2, [13, 11], 10)),
  'salad-spinner': P(6, ['spin'], rattle([2, 3], [15.75, 4.65], 1.2)),
  'box-grater': P(6, ['grate'], rattle(ALL, [12, 20.5], 1)),
}
