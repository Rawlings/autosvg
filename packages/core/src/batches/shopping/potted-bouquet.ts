// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, rattle, swing } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'potted-bouquet': 'shopping',
  'balloon-bouquet': 'shopping',
  'flower-cart': 'shopping',
  'flower-stand': 'shopping',
  'wrapping-paper-roll': 'shopping',
  'delivery-bike': 'shopping',
}

export const recipes: Record<string, Recipe> = {
  'potted-bouquet': (p) => [
    poly(
      [
        [5, 13],
        [19, 13],
        [19, 15.5],
        [5, 15.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
    poly(
      [
        [6.5, 15.5],
        [17.5, 15.5],
        [16, 21.5],
        [8, 21.5],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path(
      'M10.88 3.96 C10.11 2.23 13.89 2.23 13.12 3.96 C14.53 2.69 15.7 6.29 13.81 6.09 C15.45 7.04 12.4 9.26 12.0 7.4 C11.6 9.26 8.55 7.04 10.19 6.09 C8.3 6.29 9.47 2.69 10.88 3.96z',
    ),
    path(
      'M4.88 7.03 C4.25 5.61 7.35 5.61 6.72 7.03 C7.88 5.99 8.84 8.95 7.29 8.78 C8.64 9.56 6.12 11.39 5.8 9.86 C5.48 11.39 2.96 9.56 4.31 8.78 C2.76 8.95 3.72 5.99 4.88 7.03z',
    ),
    path(
      'M17.28 7.03 C16.65 5.61 19.75 5.61 19.12 7.03 C20.28 5.99 21.24 8.95 19.69 8.78 C21.04 9.56 18.52 11.39 18.2 9.86 C17.88 11.39 15.36 9.56 16.71 8.78 C15.16 8.95 16.12 5.99 17.28 7.03z',
    ),
    path('M12 9L12 13'),
  ],
  'balloon-bouquet': (p) => [
    round(6.5, 9, 3.5, p),
    round(17.5, 9, 3.5, p),
    round(12, 6, 3, p),
    path('M6.5 12.5C6.5 16.5 12 17 12 21.5'),
    path('M17.5 12.5C17.5 16.5 12 17 12 21.5'),
    path('M12 9L12 21.5'),
  ],
  'flower-cart': (p) => [
    poly(
      [
        [5.5, 11],
        [21.5, 11],
        [20, 15.5],
        [7, 15.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
    pline(
      [
        [2.5, 7.5],
        [4, 7.5],
        [6.08, 11.42],
      ],
      [0, 1, 0],
      p,
    ),
    round(9.5, 18, 2.5, p),
    round(17.5, 18, 2.5, p),
    path(
      'M9 5.62C8.31 4.08 11.69 4.08 11 5.62C12.26 4.49 13.3 7.7 11.62 7.53C13.08 8.37 10.35 10.36 10 8.7C9.65 10.36 6.92 8.37 8.38 7.53C6.7 7.7 7.74 4.49 9 5.62Z',
    ),
    path(
      'M15.68 4.46C14.91 2.73 18.69 2.73 17.92 4.46C19.33 3.19 20.5 6.79 18.61 6.59C20.25 7.54 17.2 9.76 16.8 7.9C16.4 9.76 13.35 7.54 14.99 6.59C13.1 6.79 14.27 3.19 15.68 4.46Z',
    ),
  ],
  'flower-stand': (p) => [
    path('M2.5 15.5L21.5 15.5'),
    path('M5.5 15.5L4 21.5M18.5 15.5L20 21.5'),
    poly(
      [
        [5, 10],
        [11, 10],
        [10, 15.5],
        [6, 15.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
    poly(
      [
        [13, 10],
        [19, 10],
        [18, 15.5],
        [14, 15.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path(
      'M6.88 4.76 C6.11 3.03 9.89 3.03 9.12 4.76 C10.53 3.49 11.7 7.09 9.81 6.89 C11.45 7.84 8.4 10.06 8.0 8.2 C7.6 10.06 4.55 7.84 6.19 6.89 C4.3 7.09 5.47 3.49 6.88 4.76z',
    ),
    path(
      'M14.88 4.76 C14.11 3.03 17.89 3.03 17.12 4.76 C18.53 3.49 19.7 7.09 17.81 6.89 C19.45 7.84 16.4 10.06 16.0 8.2 C15.6 10.06 12.55 7.84 14.19 6.89 C12.3 7.09 13.47 3.49 14.88 4.76z',
    ),
  ],
  'wrapping-paper-roll': (p) => [
    rect(2.5, 3, 19, 7, R(3, p, 3.5)),
    path('M17.5 3L17.5 10'),
    path('M5 10L5 21.5L17.5 21.5L17.5 10'),
    path('M5 16L10.5 10'),
    path('M7 21.5L17.5 10.5'),
  ],
  'delivery-bike': (p) => [
    round(6, 17, 3.5, p),
    round(18, 17, 3.5, p),
    path('M6 17L10 11.5L15.5 11.5L12 17Z'),
    path('M18 17L14.5 8L17 8'),
    rect(3.5, 4.5, 7, 5, R(1, p, 2.5)),
    path('M7 9.5L10 11.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'potted-bouquet': P(6, ['sway'], swing([2, 3, 4, 5], [12, 13], 4)),
  'balloon-bouquet': P(6, ['float'], lift(ALL, [12, 21.5], 1)),
  'flower-cart': P(6, ['roll'], rattle(ALL, [11.81, 20.5], 0.8)),
  'flower-stand': P(6, ['sway'], swing([4, 5], [12, 6.19], 6)),
  'wrapping-paper-roll': P(5, ['roll'], rattle(ALL, [12, 3], 0.8)),
  'delivery-bike': P(6, ['ride'], rattle(ALL, [12, 20.5], 0.8)),
}
