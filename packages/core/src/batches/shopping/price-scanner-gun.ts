// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, flicker, lift, P, type PoseSpec, rattle, swing } from '../../poses/dsl.ts'
import { path, poly, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'price-scanner-gun': 'shopping',
  'receipt-printer': 'shopping',
  'barcode-label': 'shopping',
  'shelf-rack': 'shopping',
  'clothes-rail': 'shopping',
  'fitting-room-curtain': 'shopping',
}

export const recipes: Record<string, Recipe> = {
  'price-scanner-gun': (p) => [
    poly(
      [
        [2.5, 6],
        [13, 4.5],
        [13, 11.5],
        [10.5, 11.5],
        [12, 20],
        [6.5, 20],
        [5.5, 11.5],
        [2.5, 10.5],
      ],
      [1.5, 1.5, 1.5, 1.5, 1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M16 5.5L16 15.5M18.5 5.5L18.5 15.5M21 5.5L21 15.5'),
  ],
  'receipt-printer': (p) => [
    rect(3, 11, 18, 10, R(2.5, p, 5)),
    path('M7 11L7 3L9 4.2L11 3L12.5 4.2L14 3L16 4.2L17 3L17 11'),
    path('M9.5 7.5L14.5 7.5'),
    path('M7 16L11 16'),
  ],
  'barcode-label': (p) => [
    poly(
      [
        [2.5, 5],
        [16, 5],
        [21.5, 12],
        [16, 19],
        [2.5, 19],
      ],
      [1.5, 1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M6.5 8.5L6.5 15.5'),
    path('M9.5 8.5L9.5 15.5M14.5 8.5L14.5 15.5'),
    path('M12 8.5L12 15.5'),
  ],
  'shelf-rack': (p) => [
    path('M4 2.5L4 21.5M20 2.5L20 21.5'),
    path('M4 9L20 9M4 16.5L20 16.5'),
    rect(6.5, 4.5, 4.5, 4.5, R(1, p, 2.25)),
    rect(12.5, 11, 5, 5.5, R(1, p, 2.5)),
  ],
  'clothes-rail': (p) => [
    path('M2.5 21.5L2.5 3.5L21.5 3.5L21.5 21.5'),
    path('M8 3.5L8 7.15M16 3.5L16 7.15'),
    poly(
      [
        [8, 7],
        [11, 9.5],
        [10.5, 16.5],
        [5.5, 16.5],
        [5, 9.5],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    poly(
      [
        [16, 7],
        [19, 9.5],
        [18.5, 16.5],
        [13.5, 16.5],
        [13, 9.5],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
  ],
  'fitting-room-curtain': () => [
    path('M2.5 3.5L21.5 3.5'),
    path('M4.5 3.5L4.5 15C5.75 16.2 7 16.2 8.25 15S10.75 13.8 12 15S14.5 16.2 15.75 15S18.25 13.8 19.5 15L19.5 3.5'),
    path('M9.5 3.5L9.5 13M14.5 3.5L14.5 13'),
    path('M10 17.5L10 21L8 21M14 17.5L14 21L16 21'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'price-scanner-gun': P(2, ['flicker'], flicker(1, [18.5, 10])),
  'receipt-printer': P(4, ['lift'], lift([1, 2], [12, 7], 1.5)),
  'barcode-label': P(4, ['swing'], swing(ALL, [11.8, 12], 8)),
  'shelf-rack': P(4, ['rattle'], rattle([2, 3], [12, 10.5], 1)),
  'clothes-rail': P(4, ['swing'], swing(2, [8, 7], 6), swing(3, [16, 7], 6)),
  'fitting-room-curtain': P(4, ['swing'], swing([1, 2], [12, 3.5], 3)),
}
