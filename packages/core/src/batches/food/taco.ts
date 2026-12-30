// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, rattle, swing } from '../../poses/dsl.ts'
import { path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  taco: 'food',
  burrito: 'food',
  sushi: 'food',
  'noodle-bowl': 'food',
  'soup-bowl': 'food',
  salad: 'food',
  cheese: 'food',
  butter: 'food',
  'milk-carton': 'food',
  'yogurt-cup': 'food',
}

export const recipes: Record<string, Recipe> = {
  taco: () => [
    path('M5.67 18.09C4.13 14.29 6.01 9.86 9.81 8.33S18.04 8.67 19.58 12.47Z'),
    path(
      'M5.67 18.09C2.24 19.48 1.71 12.57 5.32 13.49C1.71 12.57 5.37 6.67 7.83 9.56C5.37 6.67 11.86 4.05 12.1 7.84C11.86 4.05 18.59 5.75 16.63 8.92C18.59 5.75 23.01 11.09 19.58 12.47',
    ),
  ],
  burrito: () => [
    path(
      'M8.93 7.2L9.24 10.72L13.14 10.73L13.83 14.58L17.36 14.27L12.54 20.01C11.25 21.55 8.52 21.22 6.07 19.16S2.82 14.48 4.11 12.94Z',
    ),
    path('M9.05 8.61L12.27 4.78C12.13 7.27 16.73 11.13 19.16 10.56L15.95 14.39'),
    path(
      'M12.27 4.78C12.91 2.45 15.28 2.74 15.6 4.7C17.52 2.4 20.59 4.97 18.66 7.27C20.64 7.24 21.34 9.52 19.16 10.56',
    ),
  ],
  sushi: () => [
    path(
      'M3 11.5C4 7 8.5 5.5 13 6C16 6.5 18 8 18.5 10L21.3 7.5C21.6 9.7 21.2 11.5 20.5 12.7L18.5 12.5C16 10.5 8 10.5 3 11.5Z',
    ),
    path('M5 11.18L5 15.5C5 17.2 6 18 7.5 18L16 18C17.5 18 18.5 17.2 18.5 15.5L18.5 12.5'),
    path('M7.82 6.42L9.62 10.85M11 5.91L12.75 10.9M15.05 6.55L16.64 11.6'),
  ],
  'noodle-bowl': () => [
    path('M3 11.5h18C21 16.5 17 20 12 20S3 16.5 3 11.5z'),
    path('M9 11.5C8 10 10 8.5 9 7'),
    path('M13 11.5C12 10 14 8.5 13 7'),
    path('M15 11.5L21 4'),
  ],
  'soup-bowl': () => [
    path('M3.5 11L20.5 11C20.5 15.5 17 19 12 19S3.5 15.5 3.5 11Z'),
    path('M8 21L16 21'),
    path('M9 8C8 6.5 10 5 9 3.5'),
    path('M12 8C11 6.5 13 5 12 3.5'),
    path('M15 8C14 6.5 16 5 15 3.5'),
  ],
  salad: (p) => [
    path('M3 11.5L21 11.5C21 16.5 17 20 12 20S3 16.5 3 11.5Z'),
    path('M6 11.5C3.5 7.5 7 4.5 10 6.5C10.5 3.5 15 3 15.11 6.42'),
    round(16.5, 8.5, 2.5, p),
    path('M10 11.5C9.5 9.5 10.5 8 12 7.5'),
  ],
  cheese: (p) => [
    path('M3 11L15 5C18.5 5.5 21 8 21 11z'),
    path('M3 11h18v8.5H3z'),
    round(8, 15.5, 1.5, p),
    round(15.5, 14.5, 1, p),
  ],
  butter: (p) => [
    path('M3 15.5L21 15.5C20 18 18 18.5 16 18.5L8 18.5C6 18.5 4 18 3 15.5Z'),
    poly(
      [
        [4.5, 9.5],
        [8, 6],
        [19.5, 6],
        [19.5, 12],
        [16, 15.5],
        [4.5, 15.5],
      ],
      [1, 1, 1, 1, 1, 1],
      p,
    ),
    path('M4.5 9.5L16 9.5L16 15.5M16 9.5L19.21 6.29'),
    path('M9 9.5L12.5 6'),
  ],
  'milk-carton': (p) => [
    path('M6 9L9 5h6l3 4v12H6z'),
    path('M6 9h12'),
    path('M9 5V3h6v2'),
    rect(9, 12.5, 6, 4, R(1, p, 2)),
  ],
  'yogurt-cup': () => [
    path('M2.7 7L14.2 7L13 19C12.9 20.2 12 21 10.9 21L6 21C4.9 21 4 20.2 3.9 19Z'),
    path('M2.7 7C3.2 4.5 5.5 3.5 8.5 3.5S13.7 4.5 14.2 7'),
    path(
      'M8.5 11.5C10.3 10.6 11.2 12 10.8 13.5C10.3 15.5 9.5 16.5 8.5 17C7.5 16.5 6.7 15.5 6.2 13.5C5.8 12 6.7 10.6 8.5 11.5ZM8.5 11.5L7.3 10M8.5 11.5L9.7 10',
    ),
    path('M19 3.5C20.5 3.5 21.3 5.2 21.3 7S20.5 10.5 19 10.5S16.7 8.8 16.7 7S17.5 3.5 19 3.5ZM19 10.5L19 20.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  taco: P(2, ['rock'], swing(ALL, [11.84, 18.28], 8)),
  burrito: P(3, ['roll'], swing(ALL, [12, 12.05], 8)),
  sushi: P(3, ['bounce'], lift([0, 2], [12.2, 12.7], 1)),
  'noodle-bowl': P(4, ['boil'], rattle([1, 2], [11, 9.25], 0.9)),
  'soup-bowl': P(5, ['steam'], lift([2, 3, 4], [12, 5.75], 1)),
  salad: P(4, ['toss'], lift([1, 2, 3], [12.07, 7.77], 1)),
  cheese: P(4, ['bounce'], lift(ALL, [12, 19.5], 1)),
  butter: P(4, ['slide'], swing(ALL, [12, 12.25], 6)),
  'milk-carton': P(4, ['wobble'], swing(ALL, [12, 21], 6)),
  'yogurt-cup': P(4, ['scoop'], lift(3, [19, 20.5], 0.9)),
}
