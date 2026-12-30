// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, press, stagger, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'shopping-cart': 'shopping',
  'hand-basket': 'shopping',
  'produce-scale': 'shopping',
  'checkout-conveyor': 'shopping',
  'self-checkout': 'shopping',
  'price-gun': 'shopping',
  'shelf-tag': 'shopping',
  'reusable-bag': 'shopping',
  'paper-grocery-bag': 'shopping',
}

export const recipes: Record<string, Recipe> = {
  'shopping-cart': (p) => [
    pline(
      [
        [2.5, 3.5],
        [5, 3.5],
        [7.8, 15.5],
        [18.5, 15.5],
      ],
      [0, 1.5, 1.5, 0],
      p,
    ),
    poly(
      [
        [5.8, 7],
        [21, 7],
        [19, 12.5],
        [7, 12.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
    round(9.5, 19.5, 1.5, p),
    round(17, 19.5, 1.5, p),
  ],
  'hand-basket': (p) => [
    poly(
      [
        [2.5, 11],
        [21.5, 11],
        [18.5, 21],
        [5.5, 21],
      ],
      [2, 2, 2, 2],
      p,
    ),
    pline(
      [
        [7, 11],
        [9, 3.5],
        [15, 3.5],
        [17, 11],
      ],
      [0, 2.5, 2.5, 0],
      p,
    ),
    path('M8.5 14.5L9 17.5'),
    path('M12 14.5L12 17.5'),
    path('M15.5 14.5L15 17.5'),
  ],
  'produce-scale': (p) => [
    path(
      'M12 5.5c1.5-1 4.5-.8 4.5 2.3 0 2.5-1.8 4.7-3 4.7-.7 0-.9-.4-1.5-.4s-.8.4-1.5.4c-1.2 0-3-2.2-3-4.7 0-3.1 3-3.3 4.5-2.3z',
    ),
    path('M12 5.5C12 3.9 12.8 2.7 14.5 2.5'),
    path('M3.5 12.5L20.5 12.5'),
    path('M12 12.5L12 15'),
    poly(
      [
        [5, 15],
        [19, 15],
        [20.5, 21.5],
        [3.5, 21.5],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M9.5 18.3L14.5 18.3'),
  ],
  'checkout-conveyor': (p) => [
    rect(2.5, 14, 19, 6, R(3, p, 3)),
    dot(6, 17),
    dot(12, 17),
    dot(18, 17),
    rect(5, 7, 6.5, 7, R(1, p, 3.25)),
    path('M15.5 14L15.5 10C15.5 9 16.3 8.5 16.3 7.5L16.3 5L18.7 5L18.7 7.5C18.7 8.5 19.5 9 19.5 10L19.5 14.15'),
  ],
  'self-checkout': (p) => [
    rect(2.5, 2.5, 9, 7.5, R(1.5, p, 3.75)),
    path('M7 10L7 14'),
    rect(3, 14, 18, 7.5, R(1.5, p, 3.75)),
    poly(
      [
        [14, 8],
        [21, 8],
        [20, 14],
        [15, 14],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M15.8 8V7c0-2.3 3.4-2.3 3.4 0v1'),
    path('M6.5 17.8L11.5 17.8'),
    path('M5 6.2L9 6.2'),
  ],
  'price-gun': (p) => [
    round(8.5, 6, 3.5, p),
    dot(8.5, 6),
    poly(
      [
        [2.5, 9.5],
        [16, 9.5],
        [21, 12],
        [21, 14],
        [2.5, 14],
      ],
      [1, 1, 1, 1, 1],
      p,
    ),
    pline(
      [
        [4.5, 14],
        [3, 21.5],
        [7.5, 21.5],
        [9.5, 14],
      ],
      [0, 1, 1, 0],
      p,
    ),
    path('M12.5 14L10.5 19.5'),
    poly(
      [
        [15, 14],
        [21, 14],
        [21, 21],
        [15, 21],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M17 17.5L19 17.5'),
  ],
  'shelf-tag': (p) => [
    path('M2.5 3L21.5 3'),
    path('M8 3L8 7'),
    path('M16 3L16 7'),
    rect(4.5, 7, 15, 14.5, R(2, p, 7.25)),
    path('M14.7 12C14.2 11 9.8 10.5 9.8 12.8S14.5 14.4 14.5 16.8S10.5 19.2 9.5 17.5'),
    path('M12 9.5L12 18.7'),
  ],
  'reusable-bag': (p) => [
    poly(
      [
        [4, 8],
        [20, 8],
        [18.5, 21],
        [5.5, 21],
      ],
      [2, 2, 2, 2],
      p,
    ),
    path('M8.5 8C8.5 1.5 15.5 1.5 15.5 8'),
    path('M9 17.5C9 13.5 11 11.5 15 11.5C15 15.5 13 17.5 9 17.5Z'),
    path('M9 17.5L12 14.5'),
  ],
  'paper-grocery-bag': (p) => [
    poly(
      [
        [4.5, 11],
        [19.5, 11],
        [18.5, 21.5],
        [5.5, 21.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M6 11L5.5 6C5.3 2.5 10.5 1.5 11 5L11.8 11'),
    path('M13.5 11C13 7 15 3.5 19.5 3C19.8 7 17.8 10.5 13.5 11Z'),
    path('M7.7 6.5L9.3 7.7'),
    path('M13.5 11L16.5 6.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'shopping-cart': P(4, ['roll'], press(ALL, [11.53, 12.25], 1)),
  'hand-basket': P(5, ['swing'], swing(ALL, [12, 3.5], 8)),
  'produce-scale': P(6, ['weigh'], press([0, 1, 2], [12, 7.5], 1)),
  'checkout-conveyor': P(6, ['roll'], press([4, 5], [12.25, 9.57], 1)),
  'self-checkout': P(7, ['scan'], ...stagger([3, 4], { x: 0, y: -1 })),
  'price-gun': P(7, ['click'], press([5, 6], [18, 17.5], 1)),
  'shelf-tag': P(6, ['swing'], swing([3, 4, 5], [12, 3], 6)),
  'reusable-bag': P(4, ['swing'], swing(ALL, [12, 3.13], 8)),
  'paper-grocery-bag': P(5, ['settle'], press(ALL, [12.06, 21.5], 1)),
}
