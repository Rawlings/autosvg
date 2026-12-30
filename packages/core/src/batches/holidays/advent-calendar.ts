// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, flicker, P, type PoseSpec, pop, rattle, swing } from '../../poses/dsl.ts'
import { path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'advent-calendar': 'holidays',
  'advent-wreath': 'holidays',
  'christmas-cracker': 'holidays',
  'christmas-lights': 'holidays',
  fruitcake: 'holidays',
  'eggnog-mug': 'holidays',
  'mulled-wine': 'holidays',
  'santa-sack': 'holidays',
}

export const recipes: Record<string, Recipe> = {
  'advent-calendar': (p) => [
    rect(3, 4, 18, 17, R(2.5, p, 8.5)),
    path('M3 9.5L21 9.5'),
    path('M9 9.5L9 21'),
    path('M15 9.5L15 21'),
    path('M3 15.25L21 15.25'),
    path('M12 5L12.6 6.3L14 6.5L13 7.4L13.3 8.7L12 8L10.7 8.7L11 7.4L10 6.5L11.4 6.3Z'),
  ],
  'advent-wreath': (p) => [
    rect(2.5, 14.5, 19, 7, R(3.5, p, 3.5)),
    path(
      'M4 8.5L6 8.5L6 14.5L4 14.5ZM8.67 7L10.67 7L10.67 14.5L8.67 14.5ZM13.33 7L15.33 7L15.33 14.5L13.33 14.5ZM18 8.5L20 8.5L20 14.5L18 14.5Z',
    ),
    path('M5 3.5L5 5.5M9.67 2.5L9.67 4.5M14.33 2.5L14.33 4.5M19 3.5L19 5.5'),
    path('M6 18C7.5 19.3 8.5 19.3 10 18S12.5 16.7 14 18S16.5 19.3 18 18'),
  ],
  'christmas-cracker': (p) => [
    poly(
      [
        [5.9, 12],
        [14.09, 6.27],
        [18.1, 12],
        [9.91, 17.73],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M7.04 13.64L2.62 14.3L5.86 16.3L6.64 20.03L8.76 16.1'),
    path('M15.24 7.9L17.36 3.97L18.14 7.7L21.38 9.7L16.96 10.36'),
    path('M8.35 10.28L12.37 16.01'),
    path('M11.63 7.99L15.65 13.72'),
  ],
  'christmas-lights': () => [
    path('M2.5 3.5C6.5 7 17.5 7 21.5 3.5'),
    path('M4.5 9L4.5 7L7.5 7L7.5 9M10.5 11L10.5 9L13.5 9L13.5 11M16.5 9L16.5 7L19.5 7L19.5 9'),
    path('M4.5 9C3.5 10.5 3 12 3 13.5C3 15.5 4.5 17 6 17S9 15.5 9 13.5C9 12 8.5 10.5 7.5 9Z'),
    path('M10.5 11C9.5 12.5 9 14.5 9.5 16.5C9.8 18.2 10.8 19.5 12 19.5S14.2 18.2 14.5 16.5C15 14.5 14.5 12.5 13.5 11Z'),
    path('M16.5 9C15.5 10.5 15 12 15 13.5C15 15.5 16.5 17 18 17S21 15.5 21 13.5C21 12 20.5 10.5 19.5 9Z'),
  ],
  fruitcake: (p) => [
    path('M3 20.5L3 12.5C3 9.5 7 7 12 7S21 9.5 21 12.5L21 20.5Z'),
    path('M3 12.5C4.5 15 6 14 7.5 13S10.5 16 12 15S15 12.5 16.5 13.5S19.5 15.5 21 12.5'),
    round(9, 18, 1, p),
    round(15.5, 17.5, 1, p),
    round(12, 5.5, 1.5, p),
  ],
  'eggnog-mug': () => [
    path('M4 8L16 8L16 18C16 19.7 14.7 21 13 21L7 21C5.3 21 4 19.7 4 18Z'),
    path('M16 10.5L17.5 10.5C21.5 10.5 21.5 17.5 17.5 17.5L16 17.5'),
    path('M4 12C6 13.5 8 13.5 10 12S14 10.5 16 12'),
    path('M10 8L15 2.5'),
  ],
  'mulled-wine': () => [
    path('M4 10L17 10L17 18C17 19.7 15.7 21 14 21L7 21C5.3 21 4 19.7 4 18Z'),
    path('M17 12L18 12C21.5 12 21.5 18 18 18L17 18'),
    path('M9.5 10C9.5 7 11.5 5 14 5S18.5 7 18.5 10L17 10M14 10L14 5'),
    path('M6 3C5 4.5 7 5.5 6 7.5M9.5 2.5C8.7 3.5 10 4.3 9.5 5.5'),
    path('M4 15L17 15'),
  ],
  'santa-sack': (p) => [
    path('M8.5 11C5 13 3 16.5 4 19.5C4.5 20.7 5.7 21 7 21L17 21C18.3 21 19.5 20.7 20 19.5C21 16.5 19 13 15.5 11Z'),
    path('M8.5 11L6.5 8L17.5 8L15.5 11'),
    rect(8, 3, 5, 5, R(1, p, 2.5)),
    path('M10.5 3L10.5 8'),
    path('M15 8L15 5C15 2.5 19 2.5 19 5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'advent-calendar': P(6, ['pop'], pop(5, [12, 6.85], 0.2)),
  'advent-wreath': P(4, ['flicker'], flicker(2, [12, 4])),
  'christmas-cracker': P(5, ['rattle'], rattle(ALL, [12, 12], 1)),
  'christmas-lights': P(5, ['pop'], pop([2, 3, 4], [12, 9], 0.1)),
  fruitcake: P(5, ['pop'], pop(4, [12, 7], 0.15)),
  'eggnog-mug': P(4, ['swing'], swing(3, [10, 8], 10)),
  'mulled-wine': P(5, ['swing'], swing(2, [14, 10], 10)),
  'santa-sack': P(5, ['rattle'], rattle(ALL, [12, 21], 1)),
}
