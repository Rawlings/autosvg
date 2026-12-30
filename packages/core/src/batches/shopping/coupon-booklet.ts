// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, press, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'coupon-booklet': 'shopping',
  'grocery-shelf': 'shopping',
  'freezer-chest': 'shopping',
  'display-fridge': 'shopping',
  'bulk-bin': 'shopping',
  'scoop-bin': 'shopping',
  'vending-machine': 'shopping',
  'receipt-roll': 'shopping',
  'cash-drawer': 'shopping',
  'payment-terminal': 'shopping',
}

export const recipes: Record<string, Recipe> = {
  'coupon-booklet': (p) => [
    rect(4, 3, 16, 18, R(2, p, 8)),
    path('M8 3L8 21'),
    path('M11 15.5L17 8.5'),
    round(12, 9.5, 1, p),
    round(16, 14.5, 1, p),
  ],
  'grocery-shelf': (p) => [
    path('M3 2.5L3 21.5'),
    path('M21 2.5L21 21.5'),
    path('M3 11.5L21 11.5'),
    path('M3 19.5L21 19.5'),
    rect(6, 6, 5, 5.5, R(1, p, 2.5)),
    path('M14 11.5L14 8C14 7 14.8 7 14.8 6L14.8 4.5L16.8 4.5L16.8 6C16.8 7 17.6 7 17.6 8L17.6 11.5'),
    rect(6.5, 14.5, 11, 5, R(1, p, 2.5)),
  ],
  'freezer-chest': (p) => [
    rect(2.5, 4.5, 19, 3.5, R(1, p, 1.75)),
    rect(3.5, 8, 17, 10, R(1.5, p, 5)),
    path('M6 18L6 20'),
    path('M18 18L18 20'),
    path('M12 10L12 16'),
    path('M9.4 11.5L14.6 14.5'),
    path('M14.6 11.5L9.4 14.5'),
  ],
  'display-fridge': (p) => [
    rect(4, 2, 16, 20, R(2, p, 8)),
    path('M4 7L20 7'),
    path('M12 2L12 7'),
    path('M10.7 3.7L13.3 5.3'),
    path('M13.3 3.7L10.7 5.3'),
    path('M17 10L17 19'),
    path(
      'M7 14.5L7 12C7 11.2 7.8 11 7.8 10.2L7.8 9L8.8 9L8.8 10.2C8.8 11 9.6 11.2 9.6 12L9.6 14.5M11.5 14.5L11.5 12C11.5 11.2 12.3 11 12.3 10.2L12.3 9L13.3 9L13.3 10.2C13.3 11 14.1 11.2 14.1 12L14.1 14.5',
    ),
    path('M7 14.5L14.1 14.5'),
    path(
      'M7 22L7 19.5C7 18.7 7.8 18.5 7.8 17.7L7.8 16.5L8.8 16.5L8.8 17.7C8.8 18.5 9.6 18.7 9.6 19.5L9.6 22M11.5 22L11.5 19.5C11.5 18.7 12.3 18.5 12.3 17.7L12.3 16.5L13.3 16.5L13.3 17.7C13.3 18.5 14.1 18.7 14.1 19.5L14.1 22',
    ),
  ],
  'bulk-bin': (p) => [
    rect(4, 2.5, 16, 11, R(2, p, 5.5)),
    path('M4 7c2.5-1.6 5.5-1.6 8 0s5.5 1.6 8 0'),
    dot(9, 10.5),
    dot(14.5, 10.5),
    poly(
      [
        [10, 13.5],
        [14, 13.5],
        [14, 16],
        [10, 16],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M14 14.8L18.5 17'),
    poly(
      [
        [8, 18],
        [16, 18],
        [15, 21.5],
        [9, 21.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
  ],
  'scoop-bin': (p) => [
    poly(
      [
        [3, 12.5],
        [21, 12.5],
        [19, 21],
        [5, 21],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M4.5 12.5C6 9.5 8 8.5 10.5 9'),
    path('M10.5 8.5L14.5 6L17.5 10.5L15.5 12.5C12.5 13.3 10 11.5 10.5 8.5Z'),
    path('M16 8.2L20 4'),
  ],
  'vending-machine': (p) => [
    rect(4, 2, 16, 20, R(2, p, 8)),
    path('M15 2L15 16'),
    path(
      'M6.5 9L6.5 6.5C6.5 5.7 7.1 5.5 7.1 4.7L7.1 4.2L8.4 4.2L8.4 4.7C8.4 5.5 9 5.7 9 6.5L9 9M10.3 9L10.3 6.5C10.3 5.7 10.9 5.5 10.9 4.7L10.9 4.2L12.2 4.2L12.2 4.7C12.2 5.5 12.8 5.7 12.8 6.5L12.8 9',
    ),
    path('M4 9L15 9'),
    path(
      'M6.5 16L6.5 13.5C6.5 12.7 7.1 12.5 7.1 11.7L7.1 11.2L8.4 11.2L8.4 11.7C8.4 12.5 9 12.7 9 13.5L9 16M10.3 16L10.3 13.5C10.3 12.7 10.9 12.5 10.9 11.7L10.9 11.2L12.2 11.2L12.2 11.7C12.2 12.5 12.8 12.7 12.8 13.5L12.8 16',
    ),
    path('M4 16L20 16'),
    rect(8, 18.5, 8, 2, R(0.5, p, 1)),
    dot(17.5, 5.5),
    dot(17.5, 8.5),
    path('M17.5 11.5L17.5 13'),
  ],
  'receipt-roll': (p) => [
    pline(
      [
        [17, 2.5],
        [4, 2.5],
        [4, 21.5],
        [6.5, 19.5],
        [9, 21.5],
        [11.5, 19.5],
        [14, 21.5],
        [14, 5.5],
      ],
      [0, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0],
      p,
    ),
    round(17, 5.5, 3, p),
    dot(17, 5.5),
    path('M7 8L11 8'),
    path('M7 11.5L11 11.5'),
    path('M7 15L9 15'),
  ],
  'cash-drawer': (p) => [
    poly(
      [
        [5, 4],
        [19, 4],
        [22, 16],
        [2, 16],
      ],
      [1, 1, 1, 1],
      p,
    ),
    rect(2, 16, 20, 4.5, R(1, p, 2.25)),
    path('M12 4L12 16'),
    rect(5.5, 7, 4, 6.5, R(0.5, p, 2)),
    round(15.5, 8, 2, p),
    round(17.5, 13, 2, p),
    path('M10 18.3L14 18.3'),
  ],
  'payment-terminal': (p) => [
    rect(5, 7, 14, 14.5, R(2.5, p, 7)),
    pline(
      [
        [8.5, 7],
        [8.5, 2.5],
        [15.5, 2.5],
        [15.5, 7],
      ],
      [0, 1, 1, 0],
      p,
    ),
    rect(8, 10, 8, 4, R(0.5, p, 2)),
    dot(8.5, 17),
    dot(12, 17),
    dot(15.5, 17),
    dot(12, 19),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'coupon-booklet': P(5, ['flip'], swing(ALL, [4, 12], 6)),
  'grocery-shelf': P(7, ['rattle'], rattle([4, 5, 6], [11.8, 19.5], 1)),
  'freezer-chest': P(7, ['chill'], swing([4, 5, 6], [12, 13], 30)),
  'display-fridge': P(9, ['chill'], swing([2, 3, 4], [12, 4.5], 30)),
  'bulk-bin': P(7, ['pour'], swing(5, [14, 14.8], 10)),
  'scoop-bin': P(4, ['scoop'], swing([2, 3], [13, 11], 14)),
  'vending-machine': P(10, ['drop'], press(4, [9.65, 13.6], 1)),
  'receipt-roll': P(6, ['feed'], press([3, 4, 5], [9, 8], 1)),
  'cash-drawer': P(7, ['open'], press(ALL, [12, 20.5], 1)),
  'payment-terminal': P(7, ['tap'], press(1, [12, 4.75], 1.2)),
}
