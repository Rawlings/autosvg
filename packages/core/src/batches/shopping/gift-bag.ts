// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'gift-bag': 'shopping',
  'gift-card': 'shopping',
  'gift-tag': 'shopping',
  'gift-wrap-roll': 'shopping',
}

export const recipes: Record<string, Recipe> = {
  'gift-bag': (p) => [
    poly(
      [
        [5, 8.5],
        [19, 8.5],
        [20, 21],
        [4, 21],
      ],
      [2, 2, 2, 2],
      p,
    ),
    path('M9 8.5L9 6A3 3 0 0 1 15 6L15 8.5'),
    path('M12 14.5C11 12.5 7.5 11.7 7.5 14.5S11 16.5 12 14.5C13 12.5 16.5 11.7 16.5 14.5S13 16.5 12 14.5Z'),
    path('M12 14.5L10 18M12 14.5L14 18'),
  ],
  'gift-card': (p) => [
    rect(2.5, 8, 19, 12.5, R(2, p, 6.25)),
    path('M8.5 8L8.5 20.5'),
    path('M8.5 8C6.5 8 4.5 7 4.5 5.5S6.8 3 8.5 8C10.2 3 12.5 4 12.5 5.5S10.5 8 8.5 8Z'),
    path('M12 16L17.5 16'),
  ],
  'gift-tag': (p) => [
    poly(
      [
        [6, 9],
        [12, 3.5],
        [18, 9],
        [18, 21],
        [6, 21],
      ],
      [2, 2, 2, 2, 2],
      p,
    ),
    round(12, 9, 1.5, p),
    path(
      'M12 14.5C11.2 13.3 9 13.5 9 15.2C9 16.6 10.8 17.7 12 18.5C13.2 17.7 15 16.6 15 15.2C15 13.5 12.8 13.3 12 14.5Z',
    ),
    path('M12 7.5C12 5 14 2.5 17.5 3'),
  ],
  'gift-wrap-roll': (p) => [
    rect(3, 3.5, 18, 7, R(3, p, 3.5)),
    path('M6.5 3.5C9 3.5 9 10.5 6.5 10.5'),
    pline(
      [
        [7.5, 10.5],
        [7.5, 20.5],
        [19.5, 20.5],
        [19.5, 10.18],
      ],
      [0, 1, 1, 0],
      p,
    ),
    dot(11, 14),
    dot(15.5, 17),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'gift-bag': P(4, ['swing'], swing(ALL, [12, 3], 7)),
  'gift-card': P(4, ['pop'], pop(2, [8.5, 8], 0.12)),
  'gift-tag': P(4, ['swing'], swing(ALL, [12, 9], 9)),
  'gift-wrap-roll': P(5, ['lift'], lift([2, 3, 4], [13.5, 10.18], 1)),
}
