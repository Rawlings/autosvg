// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, press, swing } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'makeup-brush': 'fashion',
  'face-cream': 'fashion',
  'lotion-pump': 'fashion',
  'soap-bar': 'fashion',
  'shampoo-bottle': 'fashion',
  'spray-bottle': 'fashion',
  'hand-mirror': 'fashion',
  'vanity-mirror': 'fashion',
  'salon-chair': 'fashion',
}

export const recipes: Record<string, Recipe> = {
  'makeup-brush': (p) => [
    path(
      'M11.35 9.82C12.06 7.7 11.35 4.87 14.18 2.75C14.82 4.51 17.01 4.44 18.28 5.72S19.49 9.18 21.25 9.82C19.13 12.65 16.3 11.94 14.18 12.65Z',
    ),
    poly(
      [
        [11.35, 9.82],
        [14.18, 12.65],
        [11.71, 15.12],
        [8.88, 12.29],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M9.59 13L3.58 17.6C1.45 19.43 4.57 22.55 6.4 20.42L11 14.41'),
    path('M15.24 8.76L12.77 11.23'),
  ],
  'face-cream': (p) => [
    rect(4, 13, 16, 8.5, R(3, p, 4.25)),
    path(
      'M6.05 13.15C4.8 10.5 6.2 8.5 8.8 8.5C8.5 6.5 10 5 12.5 5C14 5 14.8 3.8 14 2.5C17 3 18 5.8 16.5 8C18.8 8.5 19.5 10.8 17.95 13.15',
    ),
    path('M9 10.8C11 11.6 14 11.2 16.2 9.2'),
    path('M9.5 17.2L14.5 17.2'),
  ],
  'lotion-pump': (p) => [
    rect(6.5, 11, 11, 10, R(3, p, 5)),
    rect(9.5, 8, 5, 3, 0),
    path('M12 8L12 4'),
    path('M7.5 4L14 4'),
    path('M7.5 4L7.5 6'),
  ],
  'soap-bar': (p) => [
    rect(3, 12, 18, 9, R(4.5, p, 4.5)),
    round(8, 6.5, 2.5, p),
    round(14.5, 4.5, 1.5, p),
    round(16, 8.5, 1, p),
  ],
  'shampoo-bottle': (p) => [
    rect(4.5, 9, 10, 11.5, R(3, p, 5)),
    rect(7.5, 6.5, 4, 2.5, R(0.5, p, 1.25)),
    path('M9.5 6.5L9.5 3.5'),
    pline(
      [
        [6, 3.5],
        [12, 3.5],
        [14, 5],
      ],
      [0, 0.5, 0],
      p,
    ),
    round(18, 9.5, 2, p),
    round(18, 15.5, 1, p),
  ],
  'spray-bottle': (p) => [
    path('M6 21.5L6 14.5C6 12 8 11.5 9 10.5L13 10.5C14 11.5 16 12 16 14.5L16 21.5Z'),
    path('M9 10.5L9 6.5L13 6.5L13 10.5Z'),
    poly(
      [
        [5, 6.5],
        [5, 3.5],
        [14, 3.5],
        [14, 6.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M17 4L19.5 3'),
    path('M17 7L19.5 8'),
  ],
  'hand-mirror': (p) => [round(12, 9, 6.5, p), round(12, 9, 4, p), rect(10.5, 15.5, 3, 6, R(1.5, p, 1.5))],
  'vanity-mirror': (p) => [
    round(12, 10, 6, p),
    path('M3.5 10c0 11 17 11 17 0'),
    path('M12 18.25L12 21'),
    path('M8 21L16 21'),
  ],
  'salon-chair': (p) => [
    poly(
      [
        [5.5, 3.5],
        [8.5, 3.5],
        [9.5, 12],
        [18.5, 12],
        [18.5, 15],
        [6.5, 15],
      ],
      [1.5, 1.5, 1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M9 8L16.5 8'),
    path('M13.5 15L13.5 21'),
    path('M8.5 21L18.5 21'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'makeup-brush': P(4, ['swing'], swing(ALL, [2.86, 21.14], 10)),
  'face-cream': P(4, ['bounce'], lift([1, 2], [12.18, 13.15], 1)),
  'lotion-pump': P(5, ['press'], press([2, 3, 4], [10.75, 4], 1.2)),
  'soap-bar': P(4, ['lift'], lift([1, 2, 3], [11.25, 6.25], 1)),
  'shampoo-bottle': P(6, ['press'], press([2, 3], [10, 3.5], 1.2)),
  'spray-bottle': P(5, ['press'], press(2, [9.5, 5], 1)),
  'hand-mirror': P(3, ['swing'], swing(ALL, [12, 21.5], 10)),
  'vanity-mirror': P(4, ['swing'], swing(0, [12, 10], 8)),
  'salon-chair': P(4, ['lift'], lift(0, [12.06, 9.25], 1)),
}
