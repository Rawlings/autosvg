// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, swing } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'soup-tureen': 'food',
  'bread-plate': 'food',
  'cheese-board': 'food',
  'dessert-plate': 'food',
  'kids-meal': 'food',
  'appetizer-tray': 'food',
  'buffet-pan': 'food',
}

export const recipes: Record<string, Recipe> = {
  'soup-tureen': (p) => [
    path('M4.5 11L19.5 11C19.5 16 16 19.5 12 19.5S4.5 16 4.5 11Z'),
    path('M6 11C6 5 18 5 18 11'),
    round(12, 5, 1.5, p),
    path('M4.5 12L2.5 12L2.5 15L5.47 15'),
    path('M19.5 12L21.5 12L21.5 15L18.53 15'),
    path('M8 21.5L16 21.5'),
  ],
  'bread-plate': () => [
    path('M7.5 15L7.5 9.5C5 8.5 5.5 4 9.5 4L14.5 4C18.5 4 19 8.5 16.5 9.5L16.5 15Z'),
    path('M2.5 15.5L21.5 15.5C20 18.5 18 20 15.5 20L8.5 20C6 20 4 18.5 2.5 15.5Z'),
    path('M10 8.5L11.5 11'),
  ],
  'cheese-board': (p) => [
    poly(
      [
        [4, 15.5],
        [4, 9.5],
        [15, 4.5],
        [15, 15.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M4.16 9.5L15 9.5'),
    round(8, 12.5, 1, p),
    round(12, 13, 1, p),
    rect(2.5, 15.5, 15, 4, R(1.5, p, 2)),
    path('M17.5 17.5L21.5 17.5'),
  ],
  'dessert-plate': (p) => [
    poly(
      [
        [6, 16],
        [6, 11],
        [17, 7],
        [17, 16],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M6.18 11L17 11'),
    round(13, 6.5, 2, p),
    path('M2.5 16L21.5 16C20 19 18 20.5 15.5 20.5L8.5 20.5C6 20.5 4 19 2.5 16Z'),
    path('M6 13.5L17 13.5'),
  ],
  'kids-meal': (p) => [
    poly(
      [
        [4, 9.5],
        [20, 9.5],
        [18.5, 21],
        [5.5, 21],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M8 9.5L8 6.5C8 2.5 16 2.5 16 6.5L16 9.5'),
    dot(9.5, 13.5),
    dot(14.5, 13.5),
    path('M9 16C10.5 18 13.5 18 15 16'),
  ],
  'appetizer-tray': (p) => [
    rect(2.5, 16, 19, 4, R(1.5, p, 2)),
    rect(4, 11.5, 4.5, 4.5, R(1, p, 2.25)),
    rect(15.5, 11.5, 4.5, 4.5, R(1, p, 2.25)),
    poly(
      [
        [9.5, 16],
        [12, 11],
        [14.5, 16],
      ],
      [0.8, 0.8, 0.8],
      p,
    ),
    path('M6.25 11.5L6.25 6.5'),
    path('M12 11.98L12 4.5'),
    path('M17.75 11.5L17.75 6.5'),
  ],
  'buffet-pan': (p) => [
    rect(2.5, 10.5, 19, 4.5, R(1.5, p, 2.25)),
    path('M4.5 10.5C4.5 4 19.5 4 19.5 10.5'),
    path('M10 3.5L14 3.5'),
    path('M5 15L4 21'),
    path('M19 15L20 21'),
    path('M12 17C14 19 13.5 21 12 21S10 19 12 17Z'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'soup-tureen': P(6, ['lift'], lift([1, 2], [12, 7.25], 1)),
  'bread-plate': P(3, ['lift'], lift([0, 2], [12, 15], 1)),
  'cheese-board': P(6, ['lift'], lift([0, 1, 2, 3], [9.5, 15.5], 1)),
  'dessert-plate': P(5, ['lift'], lift(2, [13, 6.5], 1)),
  'kids-meal': P(5, ['swing'], swing(ALL, [12, 3.5], 7)),
  'appetizer-tray': P(7, ['lift'], lift([4, 5, 6], [12, 8.24], 1)),
  'buffet-pan': P(6, ['lift'], lift([1, 2], [12, 7], 1)),
}
