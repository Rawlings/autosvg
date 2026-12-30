// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, press, rattle, swing } from '../../poses/dsl.ts'
import { path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'electric-sharpener': 'office',
  'geometry-set': 'office',
  't-square': 'office',
  'drafting-table': 'office',
  'scroll-paper': 'office',
  parchment: 'office',
}

export const recipes: Record<string, Recipe> = {
  'electric-sharpener': (p) => [
    rect(11, 4, 10, 17, R(3, p, 5)),
    poly(
      [
        [2.5, 10],
        [8, 10],
        [11, 12],
        [8, 14],
        [2.5, 14],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M5 10L5 14'),
    path('M11 16.5L21 16.5'),
    round(16, 9, 2, p),
  ],
  'geometry-set': (p) => [
    poly(
      [
        [3, 21],
        [3, 4],
        [15, 21],
      ],
      [1, 1, 1],
      p,
    ),
    poly(
      [
        [6, 18],
        [6, 13],
        [9.5, 18],
      ],
      [0.5, 0.5, 0.5],
      p,
    ),
    rect(16.5, 3, 4.5, 18, R(1, p, 2.25)),
    path('M16.5 8L18.5 8'),
    path('M16.5 12L18.5 12'),
    path('M16.5 16L18.5 16'),
  ],
  't-square': (p) => [
    rect(3.5, 3, 17, 4.5, R(1, p, 2.25)),
    rect(10, 7.5, 4.5, 13.5, R(1, p, 2.25)),
    path('M10 12L12 12'),
    path('M10 15L12 15'),
    path('M10 18L12 18'),
  ],
  'drafting-table': (p) => [
    poly(
      [
        [2.5, 10.5],
        [20, 3.5],
        [21.5, 7],
        [4, 14],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M8 12.4L5.5 21'),
    path('M17 8.8L19 21'),
    path('M6.3 18L18.5 18'),
  ],
  'scroll-paper': () => [
    path('M8 16L8 5.5C8 4.1 6.9 3 5.5 3S3 4.1 3 5.5L3 8L8 8'),
    path('M5.5 3L17 3C18.1 3 19 3.9 19 5L19 16'),
    path('M8 16L21 16L21 18.5C21 19.9 19.9 21 18.5 21L10.5 21C9.1 21 8 19.9 8 18.5Z'),
    path('M11 8L16 8'),
    path('M11 11.5L16 11.5'),
  ],
  parchment: (p) => [
    path(
      'M5 4C7 5 9 3 11.5 4S16 3 19 4C18 7 19.8 9 19 12S19.8 17 19 20C16.5 19 14.5 21 12 20S7.5 21 5 20C5.8 17 4.2 15 5 12S4.2 7 5 4Z',
    ),
    path('M9 8.5L15 8.5'),
    path('M9 12L15 12'),
    round(14, 16, 1.5, p),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'electric-sharpener': P(5, ['rattle'], rattle([1, 2], [10.61, 12], 1)),
  'geometry-set': P(6, ['lift'], lift([2, 3, 4, 5], [18.75, 3], 1.5)),
  't-square': P(5, ['lift'], lift(ALL, [12, 21], 1)),
  'drafting-table': P(4, ['press'], press(0, [2.82, 8.75], 1)),
  'scroll-paper': P(5, ['lift'], lift(ALL, [12, 21], 1)),
  parchment: P(4, ['swing'], swing(ALL, [12, 3.71], 5)),
}
