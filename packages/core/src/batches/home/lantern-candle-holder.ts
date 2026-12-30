// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, swing } from '../../poses/dsl.ts'
import { path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'lantern-candle-holder': 'home',
  'wall-hanging': 'home',
  'macrame-hanger': 'home',
  dreamcatcher: 'home',
  'dried-flower-bunch': 'home',
  'flower-bouquet': 'home',
  amphora: 'home',
  'ceramic-bowl': 'home',
  'decorative-tray': 'home',
}

export const recipes: Record<string, Recipe> = {
  'lantern-candle-holder': (p) => [
    round(12, 4, 1.5, p),
    poly(
      [
        [6, 9.5],
        [12, 5.5],
        [18, 9.5],
      ],
      [1, 1, 1],
      p,
    ),
    rect(7, 9.5, 10, 9, 0),
    path('M5.5 21L18.5 21'),
    path('M12 12C13.2 13.5 13.7 14.3 13.7 15.2A1.7 1.7 0 0 1 10.3 15.2C10.3 14.3 10.8 13.5 12 12Z'),
  ],
  'wall-hanging': () => [
    path('M3 7L21 7'),
    path('M5.5 7L12 2.5L18.5 7'),
    path('M6 7L6 14M9 7L9 17.5M12 7L12 20.5M15 7L15 17.5M18 7L18 14'),
    path('M6 11l6 5l6-5'),
  ],
  'macrame-hanger': (p) => [
    round(12, 4, 1.5, p),
    path('M12 5.5L7 13M12 5.5L17 13M12 5.5L12 13'),
    path('M6.5 13L17.5 13C17.5 16 15 18 12 18S6.5 16 6.5 13Z'),
    path('M12 18L12 19.5M12 19.5L9.5 21.5M12 19.5L12 21.5M12 19.5L14.5 21.5'),
  ],
  dreamcatcher: (p) => [
    round(12, 9, 6.5, p),
    round(12, 9, 2.5, p),
    path('M12 2.5L12 6.5M12 11.5L12 15.5M5.5 9L9.5 9M14.5 9L18.5 9'),
    path('M7 13.15L7 17C5.5 18.5 5.5 20 7 21.5C8.5 20 8.5 18.5 7 17'),
    path('M17 13.15L17 17C15.5 18.5 15.5 20 17 21.5C18.5 20 18.5 18.5 17 17'),
    path('M12 15.5L12 18.5C11 19.5 11 20.5 12 21.5C13 20.5 13 19.5 12 18.5'),
  ],
  'dried-flower-bunch': () => [
    path('M14.5 21.5L12 16L7.5 7.5M9.5 21.5L12 16L16.5 7.5M12 16L12 6.62'),
    path('M12 2.5C13.8 4 13.8 6 12 7C10.2 6 10.2 4 12 2.5Z'),
    path('M5 4C7.3 4 8.5 5.5 7.5 7.5C5.5 8 4.3 6.3 5 4ZM19 4C16.7 4 15.5 5.5 16.5 7.5C18.5 8 19.7 6.3 19 4Z'),
    path('M12 11L9.5 9M12 11L14.5 9'),
    path('M9.5 16L14.5 16'),
  ],
  'flower-bouquet': (p) => [
    poly(
      [
        [6, 12],
        [18, 12],
        [12, 21.5],
      ],
      [1, 1, 1],
      p,
    ),
    path('M9 3.5L10.5 5L12 3L13.5 5L15 3.5C15.8 7 14.5 9.5 12 9.5S8.2 7 9 3.5Z'),
    path('M12 9.5L12 12'),
    path('M10 12C6.5 12 4 9.5 3.5 6C7 6 9.5 8.5 10 12ZM14 12C17.5 12 20 9.5 20.5 6C17 6 14.5 8.5 14 12Z'),
  ],
  amphora: () => [
    path(
      'M10 3L14 3M10 3L10 7C10 8.5 6 10 6 14C6 17 9 19.5 10.5 21.5L13.5 21.5C15 19.5 18 17 18 14C18 10 14 8.5 14 7L14 3',
    ),
    path('M10 4.5C6 3.5 4.5 7 6.91 10.94'),
    path('M14 4.5C18 3.5 19.5 7 17.09 10.94'),
    path('M6 14L18 14'),
  ],
  'ceramic-bowl': () => [
    path('M2.5 6.5L21.5 6.5C21.5 11.5 18.5 14.5 15.5 16L15.5 18L8.5 18L8.5 16C5.5 14.5 2.5 11.5 2.5 6.5Z'),
    path('M3 9.9C4.5 11.4 6 11.4 7.5 9.9S10.5 8.4 12 9.9S15 11.4 16.5 9.9S19.5 8.4 21 9.9'),
  ],
  'decorative-tray': (p) => [
    path('M2.5 14L21.5 14L20 18A2 2 0 0 1 18 19.5L6 19.5A2 2 0 0 1 4 18Z'),
    rect(6, 7.5, 4, 6.5, R(1, p, 2)),
    path('M8 7.5C6.5 6.5 7.5 5 8 4C8.5 5 9.5 6.5 8 7.5Z'),
    path('M15 14C11 12 13 9 14.5 8L14.5 6L17.5 6L17.5 8C19 9 21 12 17 14Z'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'lantern-candle-holder': P(5, ['swing'], swing(ALL, [12, 2.5], 7)),
  'wall-hanging': P(4, ['sway'], swing(ALL, [12, 2.5], 5)),
  'macrame-hanger': P(4, ['swing'], swing(ALL, [12, 2.5], 8)),
  dreamcatcher: P(6, ['sway'], swing(ALL, [12, 2.5], 6)),
  'dried-flower-bunch': P(5, ['sway'], swing(ALL, [12, 21.5], 6)),
  'flower-bouquet': P(4, ['bounce'], lift(ALL, [12, 20.63], 1)),
  amphora: P(4, ['rock'], swing(ALL, [12, 21.5], 5)),
  'ceramic-bowl': P(2, ['bounce'], lift(ALL, [12, 18], 1)),
  'decorative-tray': P(4, ['serve'], lift(ALL, [12, 19.5], 1)),
}
