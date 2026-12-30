// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, pop, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'price-label': 'shopping',
  'discount-badge': 'shopping',
  coupon: 'shopping',
  'loyalty-card': 'shopping',
  'delivery-box': 'shopping',
  'gift-voucher': 'shopping',
}

export const recipes: Record<string, Recipe> = {
  'price-label': () => [
    path('M3 12L9 6L20.5 6L20.5 18L9 18Z'),
    dot(9, 12),
    path(
      'M17 9.8C16.6 9.4 16.1 9.2 15.5 9.2C14.6 9.2 14 9.7 14 10.4C14 11.9 17 11.2 17 12.6C17 13.3 16.4 13.8 15.5 13.8C14.9 13.8 14.3 13.6 14 13.2M15.5 8L15.5 9.2M15.5 13.8L15.5 15',
    ),
  ],
  'discount-badge': () => [
    path(
      'M12 2.5L14.2 4.5L17.2 4.3L18 7.2L20.5 8.9L19.5 11.8L20.5 14.7L18 16.4L17.2 19.3L14.2 19.1L12 21.1L9.8 19.1L6.8 19.3L6 16.4L3.5 14.7L4.5 11.8L3.5 8.9L6 7.2L6.8 4.3L9.8 4.5Z',
    ),
    path('M9 15L15 9'),
    dot(9.5, 9.5),
    dot(14.5, 14.5),
  ],
  coupon: () => [
    path('M3 6L21 6L21 9.5C17.7 9.5 17.7 14.5 21 14.5L21 18L3 18L3 14.5C6.3 14.5 6.3 9.5 3 9.5Z'),
    path('M9 15L15 9'),
    dot(9.5, 9.5),
    dot(14.5, 14.5),
  ],
  'loyalty-card': (p) => [
    rect(2.5, 5, 19, 14, R(2, p, 7)),
    poly(
      [
        [12, 8],
        [13.2, 10.6],
        [16, 11],
        [14, 13],
        [14.5, 15.8],
        [12, 14.4],
        [9.5, 15.8],
        [10, 13],
        [8, 11],
        [10.8, 10.6],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
  ],
  'delivery-box': (p) => [
    rect(9, 6, 12.5, 12, R(1.5, p, 6)),
    path('M13.5 6L13.5 10.5L17 10.5L17 6'),
    path('M2.5 8.5L6 8.5'),
    path('M4 12L6 12'),
    path('M2.5 15.5L6 15.5'),
  ],
  'gift-voucher': (p) => [
    rect(2.5, 7, 19, 13, R(2, p, 6.5)),
    path('M9 7L9 20'),
    path('M9 7C7.5 7 5.8 6 5.8 4.8S7.8 3.5 9 7C10.2 3.5 12.2 3.6 12.2 4.8S10.5 7 9 7Z'),
    path('M13 12L18 12'),
    path('M13 15.5L16 15.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'price-label': P(3, ['swing'], swing(ALL, [9, 12], 8)),
  'discount-badge': P(4, ['pop'], pop(ALL, [12, 11.8], 0.12)),
  coupon: P(4, ['rattle'], rattle(ALL, [12, 12], 0.8)),
  'loyalty-card': P(2, ['pop'], pop(1, [12, 12.02], 0.2)),
  'delivery-box': P(5, ['lift'], rattle(ALL, [12, 12], 1)),
  'gift-voucher': P(5, ['pop'], pop(2, [9, 7], 0.15)),
}
