// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, press, rattle, swing } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'barcode-scanner': 'shopping',
  'packing-tape': 'shopping',
  crate: 'shopping',
  sack: 'shopping',
  'weighing-platform': 'shopping',
  'shipping-label': 'shopping',
  'fragile-sign': 'shopping',
  'this-side-up': 'shopping',
}

export const recipes: Record<string, Recipe> = {
  'barcode-scanner': (p) => [
    path('M3 5.5h8.5a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2H3z'),
    pline(
      [
        [6, 11.5],
        [5, 19.5],
        [9.5, 19.5],
        [10.5, 11.5],
      ],
      [0, 1, 1, 0],
      p,
    ),
    path('M17.5 4.5L17.5 12.5'),
    path('M21 4.5L21 12.5'),
  ],
  'packing-tape': (p) => [
    round(15, 8, 5.5, p),
    round(15, 8, 2, p),
    pline(
      [
        [3.5, 7.5],
        [6.5, 15.5],
        [20, 15.5],
      ],
      [0, 1.5, 0],
      p,
    ),
    path('M4.5 10L10 5.5'),
    poly(
      [
        [12.5, 15.5],
        [17, 15.5],
        [20, 21],
        [15.5, 21],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
  ],
  crate: (p) => [
    rect(3, 4, 18, 16, R(1.5, p, 8)),
    path('M7 4L7 20'),
    path('M17 4L17 20'),
    path('M7 8.5L17 8.5'),
    path('M7 15.5L17 15.5'),
    path('M7 15.5L17 8.5'),
  ],
  sack: () => [
    path('M9 7.5C6 10 4.5 13 4.5 16c0 3 2 4.5 4 4.5h7c2 0 4-1.5 4-4.5 0-3-1.5-6-4.5-8.5z'),
    path('M9 7.5L7.5 4c1.5-1 3 .5 4.5 0s3-1 4.5 0L15 7.5'),
    path('M9 7.5L15 7.5'),
  ],
  'weighing-platform': (p) => [
    rect(3, 18, 18, 3.5, R(1, p, 1.75)),
    path('M6.5 18L6.5 8'),
    rect(2.5, 3, 8.5, 5, R(1, p, 2.5)),
    path('M5 5.5L8.5 5.5'),
    rect(11, 11, 8.5, 7, R(1, p, 3.5)),
    path('M15 11L15 14'),
  ],
  'shipping-label': (p) => [
    rect(4, 3, 16, 18, R(2, p, 8)),
    path('M8 7L16 7'),
    path('M8 10L13 10'),
    path('M8 13.5L8 17.5'),
    path('M10.75 13.5L10.75 17.5'),
    path('M13.25 13.5L13.25 17.5'),
    path('M16 13.5L16 17.5'),
  ],
  'fragile-sign': (p) => [
    rect(3, 3, 18, 18, R(2, p, 9)),
    path('M8 6.5h8c0 4-1.5 6-4 6s-4-2-4-6z'),
    path('M12 12.5L12 17.5'),
    path('M9 17.5L15 17.5'),
  ],
  'this-side-up': () => [
    path('M8 16L8 4'),
    path('M5 7L8 4L11 7'),
    path('M16 16L16 4'),
    path('M13 7L16 4L19 7'),
    path('M4 20L20 20'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'barcode-scanner': P(4, ['press'], press([2, 3], [19.25, 8.5], 1)),
  'packing-tape': P(5, ['swing'], swing([0, 1], [15, 8], 12)),
  crate: P(6, ['rattle'], rattle(ALL, [12, 20], 0.8)),
  sack: P(3, ['pop'], pop(ALL, [12, 20.5], 0.08)),
  'weighing-platform': P(6, ['press'], press([4, 5], [15.25, 18], 0.8)),
  'shipping-label': P(7, ['lift'], lift(ALL, [12, 21], 1)),
  'fragile-sign': P(4, ['rattle'], rattle([1, 2, 3], [12, 17.5], 0.8)),
  'this-side-up': P(5, ['lift'], lift([0, 1, 2, 3], [12, 10], 1)),
}
