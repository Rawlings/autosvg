// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, flicker, lift, P, type PoseSpec, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'watch-glass': 'science',
  'evaporating-dish': 'science',
  'crucible-tongs': 'science',
  'test-tube-holder': 'science',
  'test-tube-brush': 'science',
  'stirring-rod': 'science',
  scoopula: 'science',
  'weighing-boat': 'science',
  'filter-paper': 'science',
  'litmus-paper': 'science',
}

export const recipes: Record<string, Recipe> = {
  'watch-glass': () => [
    path('M2.5 10.5C2.5 8.8 6.8 7.5 12 7.5S21.5 8.8 21.5 10.5S17.2 16.5 12 16.5S2.5 12.2 2.5 10.5Z'),
    path('M2.5 10.5C2.5 12.2 6.8 13.5 12 13.5S21.5 12.2 21.5 10.5'),
    dot(10, 10.5),
    dot(13, 10),
    dot(14.5, 11),
  ],
  'evaporating-dish': () => [
    path('M2.5 11.5C4 11.5 5 12 5.1 13.3C5.7 17.1 8.4 19.5 12 19.5S18.5 17 19 13L20.5 11.5Z'),
    path('M8 21.5L16 21.5'),
    path('M9 8.5C7.5 6.5 10.5 5 9 3'),
    path('M15 8.5C13.5 6.5 16.5 5 15 3'),
  ],
  'crucible-tongs': (p) => [
    round(6.5, 19, 2.5, p),
    round(17.5, 19, 2.5, p),
    path('M8 17L16 7.5C17 6.3 16.3 5.3 13.9 5.24'),
    path('M16 17L8 7.5C7 6.3 7.7 5.3 10.1 5.24'),
    poly(
      [
        [9.7, 2.5],
        [14.3, 2.5],
        [13.5, 8],
        [10.5, 8],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
  ],
  'test-tube-holder': (p) => [
    path('M5.5 2.5L10.5 2.5'),
    path('M5.5 2.5L5.5 18.5C5.5 20.2 6.5 21.5 8 21.5S10.5 20.2 10.5 18.5L10.5 2.5'),
    rect(3.5, 8, 9, 4, R(1, p, 2)),
    path('M12.5 9L20.5 9M12.5 11L20.5 11'),
    path('M5.5 16L10.5 16'),
  ],
  'test-tube-brush': (p) => [
    path('M8.82 15.18L19.07 4.93'),
    path('M15.89 3.87L20.13 8.11'),
    path('M13.77 5.99L18.01 10.23'),
    path('M11.65 8.11L15.89 12.35'),
    path('M9.53 10.23L13.77 14.47'),
    poly(
      [
        [7.05, 13.41],
        [10.59, 16.95],
        [7.05, 20.49],
        [3.51, 16.95],
      ],
      [2.5, 2.5, 2.5, 2.5],
      p,
    ),
  ],
  'stirring-rod': () => [
    path('M4 6.5L5.5 6.5L5.5 19.5C5.5 20.6 6.4 21.5 7.5 21.5L16.5 21.5C17.6 21.5 18.5 20.6 18.5 19.5L18.5 6.5L20 6.5'),
    path('M16.5 2.5L9.5 18'),
    path('M5.5 12.5C7.7 11.5 9.8 11.5 12 12.5S16.3 13.5 18.5 12.5'),
  ],
  scoopula: () => [
    path(
      'M17.87 4.43L19.57 6.13L13.56 12.14C13.91 13.91 13.41 15.54 12 16.95L10.23 18.72C8.82 20.13 6.7 20.13 5.28 18.72S3.87 15.18 5.28 13.77L7.05 12C8.46 10.59 10.09 10.09 11.86 10.44Z',
    ),
    path('M10.94 13.06L7.4 16.6'),
  ],
  'weighing-boat': (p) => [
    poly(
      [
        [2.5, 12.5],
        [21.5, 12.5],
        [17.5, 20],
        [6.5, 20],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M6 12.5C9.5 12 10 7.5 12 7.5S14.5 12 18 12.5'),
    dot(12, 4),
    dot(14.5, 6),
  ],
  'filter-paper': (p) => [
    path('M3 5.5C3 4 7 3 12 3S21 4 21 5.5L12 17.5Z'),
    path('M3 5.5C3 7 7 8 12 8S21 7 21 5.5'),
    path('M15.48 7.82L12 17.5'),
    round(12, 20.5, 1, p),
  ],
  'litmus-paper': (p) => [
    rect(5, 2.5, 6, 19, R(1.5, p, 3)),
    path('M5 9L11 9'),
    path('M5 15.5L11 15.5'),
    path(
      'M17 11.5C18.5 13.5 19.5 14.7 19.5 16C19.5 17.4 18.4 18.5 17 18.5S14.5 17.4 14.5 16C14.5 14.7 15.5 13.5 17 11.5Z',
    ),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'watch-glass': P(5, ['rattle'], rattle(ALL, [12, 16.5], 0.8)),
  'evaporating-dish': P(4, ['flicker'], flicker([2, 3], [12, 5.75])),
  'crucible-tongs': P(5, ['swing'], swing([1, 3], [12, 12.3], 8)),
  'test-tube-holder': P(5, ['lift'], lift([1, 4], [8, 12], 1)),
  'test-tube-brush': P(6, ['rattle'], rattle(ALL, [12.34, 11.66], 0.8)),
  'stirring-rod': P(3, ['swing'], swing(1, [12.5, 11], 10)),
  scoopula: P(2, ['lift'], lift(ALL, [11.89, 12.1], 1)),
  'weighing-boat': P(4, ['rattle'], rattle([2, 3], [13.25, 5], 1)),
  'filter-paper': P(4, ['lift'], lift(3, [12, 20.5], 1)),
  'litmus-paper': P(4, ['lift'], lift(3, [17, 15], 1.2)),
}
