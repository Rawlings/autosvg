// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, press, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'medicine-ball': 'health',
  'step-platform': 'health',
  'wobble-cushion': 'health',
  'massage-gun': 'health',
  'massage-ball': 'health',
  'acupuncture-needle': 'health',
  'cupping-jar': 'health',
  'gua-sha-stone': 'health',
  'kinesiology-tape': 'health',
  'hand-exercise-web': 'health',
}

export const recipes: Record<string, Recipe> = {
  'medicine-ball': (p) => [
    round(12, 12, 9, p),
    path('M3.3 9.5C8 12 16 12 20.7 9.5'),
    path('M3.3 14.5C8 17 16 17 20.7 14.5'),
    path('M8 4C9 5 10 6 12 6S15 5 16 4'),
  ],
  'step-platform': (p) => [
    rect(2.5, 6.5, 19, 4.5, R(1.5, p, 2.25)),
    path('M4.5 11L4.5 18L9 18L9 11M15 11L15 18L19.5 18L19.5 11'),
    path('M4.5 14.5L9 14.5M15 14.5L19.5 14.5'),
    path('M8 8.8L16 8.8'),
  ],
  'wobble-cushion': () => [
    path('M3 16.5C3 11.5 7 9.5 12 9.5S21 11.5 21 16.5C21 19.5 3 19.5 3 16.5Z'),
    dot(8, 13.5),
    dot(12, 12.5),
    dot(16, 13.5),
    path('M3.5 8.5C3 7 3.5 5.5 5 5M20.5 8.5C21 7 20.5 5.5 19 5'),
  ],
  'massage-gun': (p) => [
    path('M8.5 4L15.5 4C18.5 4 20.5 5.5 20.5 8.5S18.5 13 15.5 13L15 13L14 20L9.5 20L11 13L8.5 13Z'),
    rect(6, 6.5, 2.5, 4, R(0.5, p, 1.25)),
    round(4.5, 8.5, 1, p),
    path('M15.5 8.5L17.5 8.5'),
  ],
  'massage-ball': (p) => [
    round(12, 12, 7, p),
    path(
      'M12.00 5.00L12.00 2.80M15.50 5.94L16.60 4.03M18.06 8.50L19.97 7.40M19.00 12.00L21.20 12.00M18.06 15.50L19.97 16.60M15.50 18.06L16.60 19.97M12.00 19.00L12.00 21.20M8.50 18.06L7.40 19.97M5.94 15.50L4.03 16.60M5.00 12.00L2.80 12.00M5.94 8.50L4.03 7.40M8.50 5.94L7.40 4.03',
    ),
    dot(9.5, 10),
    dot(13.5, 9),
    dot(14.5, 13.5),
    dot(10.5, 14.5),
  ],
  'acupuncture-needle': (p) => [
    poly(
      [
        [13.61, 7.77],
        [19.27, 2.11],
        [21.39, 4.23],
        [15.73, 9.89],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M5.81 18.01L14.67 8.83'),
    path('M15.19 6.19L17.31 8.31M16.5 4.5L18.81 6.81'),
    path('M2.5 16C5 16 5 18.5 6.5 18S9 20.5 12 20.5S18 19 21.5 19'),
  ],
  'cupping-jar': () => [
    path('M5 19.5C5 17.5 6.5 17 6.5 14.5L6.5 12C6.5 5 17.5 5 17.5 12L17.5 14.5C17.5 17 19 17.5 19 19.5'),
    path('M2.5 19.5L7 19.5C9 19.5 9 14 12 14S15 19.5 17 19.5L21.5 19.5'),
    path('M12 6.8L12 4.5'),
    path('M10 4.5L14 4.5'),
  ],
  'gua-sha-stone': () => [
    path(
      'M6 5C9 2.5 12 4 12 6.5C12 4 16.5 2.5 19 5.5C22 9.5 19 15 15 18C12 20.3 8 22 5.5 20C3 18 6 16 6.5 13.5C7 11 3 8 6 5Z',
    ),
    dot(14.5, 8.5),
  ],
  'kinesiology-tape': (p) => [
    round(9, 9.5, 6.5, p),
    round(9, 9.5, 2.5, p),
    path('M9 16H19C21 16 21.5 17 21.5 18.5S21 21 19 21H9C5 21 2.5 16 2.5 9.5'),
    path('M12 18.5L13.5 18.5'),
    path('M16.5 18.5L18 18.5'),
  ],
  'hand-exercise-web': (p) => [
    round(12, 12, 9.5, p),
    round(12, 12, 7, p),
    path('M9 5.7V18.3M15 5.7V18.3'),
    path('M5.7 9H18.3M5.7 15H18.3'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'medicine-ball': P(4, ['bounce'], lift(ALL, [12, 21], 1)),
  'step-platform': P(4, ['press'], press([0, 3], [12, 11], 1)),
  'wobble-cushion': P(5, ['wobble'], swing([0, 1, 2, 3], [12, 18.75], 7)),
  'massage-gun': P(4, ['thump'], rattle([1, 2], [6, 8.5], 0.8)),
  'massage-ball': P(6, ['roll'], swing(ALL, [12, 12], 30)),
  'acupuncture-needle': P(4, ['press'], press([0, 1, 2], [5.81, 18.01], 1)),
  'cupping-jar': P(4, ['pulse'], pop(1, [12, 19.5], 0.1)),
  'gua-sha-stone': P(2, ['glide'], rattle(ALL, [12.37, 12.3], 0.8)),
  'kinesiology-tape': P(5, ['peel'], swing(ALL, [12, 12], 6)),
  'hand-exercise-web': P(4, ['stretch'], pop([1, 2, 3], [12, 12], 0.08)),
}
