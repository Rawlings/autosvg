// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'shopping-basket': 'shopping',
  'boutique-storefront': 'shopping',
  'sale-sign': 'shopping',
  'hanger-stack': 'shopping',
  'size-chart': 'shopping',
  'shoe-rack-wall': 'shopping',
  'sunglasses-display': 'shopping',
  'watch-display': 'shopping',
  'hat-stand': 'shopping',
  'tie-rack': 'shopping',
}

export const recipes: Record<string, Recipe> = {
  'shopping-basket': () => [
    path('M2.5 9L21.5 9L19.2 18.5C18.9 19.5 18.2 20 17.2 20L6.8 20C5.8 20 5.1 19.5 4.8 18.5Z'),
    path('M7 9L10.5 3.5M17 9L13.5 3.5'),
    path('M9 13L9 16'),
    path('M12 13L12 16'),
    path('M15 13L15 16'),
  ],
  'boutique-storefront': (p) => [
    path('M3 8.5L4.5 3.5L19.5 3.5L21 8.5Q18.75 11.5 16.5 8.5Q14.25 11.5 12 8.5Q9.75 11.5 7.5 8.5Q5.25 11.5 3 8.5Z'),
    path('M4.5 11L4.5 21'),
    path('M19.5 11L19.5 21'),
    path('M2.5 21L21.5 21'),
    rect(7, 13.5, 4, 7.5, R(0.5, p, 2)),
    rect(13, 13.5, 4, 4, R(0.5, p, 2)),
  ],
  'sale-sign': (p) => [
    rect(3, 3, 18, 12, R(2, p, 6)),
    path('M9 12L15 6'),
    dot(9, 6.5),
    dot(15, 11.5),
    path('M12 15L12 21.5'),
    path('M8 21.5L16 21.5'),
  ],
  'hanger-stack': (p) => [
    path('M12 7.18C12 6 13.8 5.8 13.8 4.5C13.8 2.5 10.2 2.5 10.2 4.5'),
    poly(
      [
        [12, 7],
        [20, 12],
        [4, 12],
      ],
      [1, 1, 1],
      p,
    ),
    pline(
      [
        [4, 14],
        [4, 16.5],
        [20, 16.5],
        [20, 14],
      ],
      [0, 1, 1, 0],
      p,
    ),
    pline(
      [
        [4, 18.5],
        [4, 21],
        [20, 21],
        [20, 18.5],
      ],
      [0, 1, 1, 0],
      p,
    ),
  ],
  'size-chart': () => [
    path('M8 3.5L3 6L4.5 10L6 9.5L6 16L14 16L14 9.5L15.5 10L17 6L12 3.5C11 5.5 9 5.5 8 3.5Z'),
    path('M20 3L20 16'),
    path('M18.5 3L21.5 3'),
    path('M18.5 16L21.5 16'),
    path('M6 20L14 20'),
    path('M6 18.5L6 21.5'),
    path('M14 18.5L14 21.5'),
  ],
  'shoe-rack-wall': () => [
    path('M2.5 11L21.5 11'),
    path('M2.5 20L21.5 20'),
    path('M7 11L7 5L10 5C10.5 7.5 13 7 16 8.5C17 9 17.5 10 17.5 11'),
    path('M6 20L6 14L9 14C9.5 16.5 12 16 15 17.5C16 18 16.5 19 16.5 20'),
  ],
  'sunglasses-display': () => [
    path('M12 3L12 21'),
    path('M7 21L17 21'),
    path('M3 5L10 5L10 6.5C10 10.5 3 10.5 3 6.5Z'),
    path('M14 5L21 5L21 6.5C21 10.5 14 10.5 14 6.5Z'),
    path('M10 6h4'),
    path('M3 13L10 13L10 14.5C10 18.5 3 18.5 3 14.5ZM14 13L21 13L21 14.5C21 18.5 14 18.5 14 14.5ZM10 14L14 14'),
  ],
  'watch-display': (p) => [
    poly(
      [
        [4, 21],
        [6.5, 16],
        [17.5, 16],
        [20, 21],
      ],
      [1, 1, 1, 1],
      p,
    ),
    round(12, 9.5, 4.5, p),
    path('M12 7.5L12 9.5L13.5 9.5'),
    path('M9.5 5.8L10 2.8L14 2.8L14.5 5.8'),
    path('M9.5 13.2L10 16M14.5 13.2L14 16'),
  ],
  'hat-stand': () => [
    path('M7 10c0-9 10-9 10 0'),
    path('M3.5 10L20.5 10'),
    path('M12 10L12 20.5'),
    path('M7.5 21Q12 17 16.5 21'),
  ],
  'tie-rack': (p) => [
    path('M2.5 4L21.5 4'),
    poly(
      [
        [5, 4],
        [7, 4],
        [7.8, 16],
        [6, 19],
        [4.2, 16],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    poly(
      [
        [11, 4],
        [13, 4],
        [14, 18],
        [12, 21],
        [10, 18],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    poly(
      [
        [17, 4],
        [19, 4],
        [19.8, 16],
        [18, 19],
        [16.2, 16],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'shopping-basket': P(5, ['swing'], swing(ALL, [12, 3.5], 5)),
  'boutique-storefront': P(6, ['pop'], pop(0, [12, 3.5], 0.08)),
  'sale-sign': P(6, ['swing'], swing(ALL, [12, 21.5], 6)),
  'hanger-stack': P(4, ['swing'], swing(ALL, [12, 3.5], 6)),
  'size-chart': P(7, ['pop'], pop([1, 2, 3], [20, 9.5], 0.1)),
  'shoe-rack-wall': P(4, ['lift'], lift(2, [12.25, 11], 1), lift(3, [11.25, 20], 0.8)),
  'sunglasses-display': P(6, ['swing'], swing([2, 3, 4], [12, 5], 6)),
  'watch-display': P(5, ['pop'], pop([1, 2], [12, 9.5], 0.1)),
  'hat-stand': P(4, ['swing'], swing([0, 1], [12, 10], 8)),
  'tie-rack': P(4, ['swing'], swing(1, [6, 4], 6), swing(2, [12, 4], 6), swing(3, [18, 4], 6)),
}
