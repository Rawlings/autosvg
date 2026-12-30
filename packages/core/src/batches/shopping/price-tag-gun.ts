// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, press, swing } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'price-tag-gun': 'shopping',
  'security-tag': 'shopping',
  'clothing-size-label': 'shopping',
  'checkout-counter': 'shopping',
  'display-shelf': 'shopping',
  'display-table': 'shopping',
  'window-display': 'shopping',
}

export const recipes: Record<string, Recipe> = {
  'price-tag-gun': (p) => [
    path('M3 5L13 5C16 5 18 6 19 8L19 11L11 11L10 19L5.5 19L7 11L3 11Z'),
    round(9, 8, 1.5, p),
    path('M19 9.5L21.5 9.5L21.5 14.5L17.5 14.5Z'),
  ],
  'security-tag': (p) => [
    path(
      'M8.5 8C5 8 2.5 10.5 2.5 14S5 20 8.5 20C11 20 12 18 14.5 17.5L18.5 17.5C22.5 17.5 22.5 10.5 18.5 10.5L14.5 10.5C12 10 11 8 8.5 8Z',
    ),
    round(8.5, 14, 2, p),
    path('M15 7Q17 6.5 17.5 8'),
    path('M15 3.5Q20 3 21 8'),
  ],
  'clothing-size-label': (p) => [
    poly(
      [
        [5, 5],
        [19, 5],
        [19, 21],
        [5, 21],
      ],
      [2, 2, 2, 2],
      p,
    ),
    path('M5 8.5L19 8.5'),
    path('M9 17.5L9 12L12 15.5L15 12L15 17.5'),
    path('M12 5L12 2.5'),
  ],
  'checkout-counter': (p) => [
    rect(2.5, 11, 19, 10, R(1.5, p, 5)),
    path('M2.5 14.5L21.5 14.5'),
    rect(4.5, 4, 7, 5, R(1, p, 2.5)),
    path('M8 9L8 11'),
    pline(
      [
        [15, 11],
        [15, 8],
        [19, 8],
        [19, 11],
      ],
      [0, 1, 1, 0],
      p,
    ),
  ],
  'display-shelf': (p) => [
    path('M2.5 11L21.5 11'),
    path('M2.5 20L21.5 20'),
    rect(4.5, 5, 4, 6, R(1, p, 2)),
    round(15.5, 7.5, 3.5, p),
    rect(5, 15, 6, 5, R(1, p, 2.5)),
    poly(
      [
        [14, 20],
        [16.5, 14],
        [19, 20],
      ],
      [0.5, 0.5, 0.5],
      p,
    ),
  ],
  'display-table': (p) => [
    path('M2.5 11.5L21.5 11.5'),
    path('M4.5 11.5L4.5 20.5'),
    path('M19.5 11.5L19.5 20.5'),
    rect(5.5, 7.5, 6, 4, R(0.5, p, 2)),
    rect(6.5, 4, 4, 3.5, R(0.5, p, 1.75)),
    path('M14.5 11.5C13.5 8.5 14.5 7.5 15.5 7L15.5 4.5L18.5 4.5L18.5 7C19.5 7.5 20.5 8.5 19.5 11.5'),
  ],
  'window-display': (p) => [
    rect(3, 3, 18, 18, R(1.5, p, 9)),
    path('M3 6.5L21 6.5'),
    round(12, 10.5, 1.5, p),
    poly(
      [
        [10.5, 13.5],
        [13.5, 13.5],
        [16, 18],
        [8, 18],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M12 18L12 21'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'price-tag-gun': P(3, ['press'], press(2, [19.5, 14.5], 1)),
  'security-tag': P(4, ['pop'], pop([2, 3], [15, 8], 0.1)),
  'clothing-size-label': P(4, ['swing'], swing(ALL, [12, 2.5], 6)),
  'checkout-counter': P(5, ['press'], press([2, 3], [8, 7.5], 1)),
  'display-shelf': P(6, ['bounce'], lift([2, 3], [11.75, 7.5], 1)),
  'display-table': P(6, ['bounce'], lift([3, 4], [8.5, 7.75], 0.8)),
  'window-display': P(5, ['pop'], pop([2, 3, 4], [12, 21], 0.08)),
}
