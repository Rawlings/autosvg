// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, flicker, lift, P, type PoseSpec, pop, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'cash-tray': 'shopping',
  'anti-theft-tag': 'shopping',
  'hanger-rail': 'shopping',
  'shoe-measure': 'shopping',
  'sale-tag': 'shopping',
  'wishlist-heart': 'shopping',
  'storefront-rating': 'shopping',
  'security-pedestal': 'shopping',
}

export const recipes: Record<string, Recipe> = {
  'cash-tray': (p) => [
    rect(2.5, 4, 19, 16, R(2, p, 8)),
    path('M2.5 11.5L21.5 11.5'),
    path('M8.8 4L8.8 11.5M15.2 4L15.2 11.5'),
    round(8, 16, 1.5, p),
    round(16, 16, 1.5, p),
  ],
  'anti-theft-tag': (p) => [
    path(
      'M13 9.5L18.5 9.5C20.2 9.5 21.5 10.6 21.5 12S20.2 14.5 18.5 14.5L13 14.5C12 16.4 10 17.5 8 17.5C5 17.5 2.5 15 2.5 12S5 6.5 8 6.5C10 6.5 12 7.6 13 9.5Z',
    ),
    round(8, 12, 2.5, p),
    dot(17.5, 12),
  ],
  'hanger-rail': (p) => [
    path('M2.5 7L21.5 7'),
    path('M7.5 13.41L7.5 11.5C7.5 10.5 9 10.5 9 9S6 7 6 9'),
    poly(
      [
        [7.5, 13],
        [12, 17.5],
        [3, 17.5],
      ],
      [1, 1, 1],
      p,
    ),
    path('M17 13.41L17 11.5C17 10.5 18.5 10.5 18.5 9S15.5 7 15.5 9'),
    poly(
      [
        [17, 13],
        [21.5, 17.5],
        [12.5, 17.5],
      ],
      [1, 1, 1],
      p,
    ),
  ],
  'shoe-measure': (p) => [
    path(
      'M7.5 3C10.3 3 12 5.5 12 9C12 11.5 10.5 13 10.5 15S11 17 11 18.5C11 20 9.8 21 8.2 21C6.4 21 5.3 19.8 5 18C4.5 15 3 12.5 3 9.5C3 5.5 5 3 7.5 3Z',
    ),
    rect(15.5, 3, 6, 18, R(1, p, 3)),
    path('M15.5 7L18.5 7M15.5 10.5L17.5 10.5M15.5 14L18.5 14M15.5 17.5L17.5 17.5'),
  ],
  'sale-tag': () => [
    path('M3 5C3 3.9 3.9 3 5 3L11.5 3L21 12.5L12.5 21L3 11.5Z'),
    path('M8.5 15L15 8.5'),
    dot(8.5, 10),
    dot(13.5, 15),
  ],
  'wishlist-heart': () => [
    path(
      'M12 20.5C8 17.8 2.5 13.8 2.5 8.8C2.5 5.8 4.8 3.5 7.7 3.5C9.6 3.5 11.1 4.5 12 6C12.9 4.5 14.4 3.5 16.3 3.5C19.2 3.5 21.5 5.8 21.5 8.8C21.5 13.8 16 17.8 12 20.5Z',
    ),
    path('M8.5 11L15.5 11'),
    path('M12 7.5L12 14.5'),
  ],
  'storefront-rating': () => [
    path('M12 2.5L13.1 5L15.8 5.3L13.7 7.1L14.4 9.8L12 8.4L9.6 9.8L10.3 7.1L8.2 5.3L10.9 5Z'),
    path(
      'M5 12L19 12L21 14.5C21 16.7 16.5 16.7 16.5 14.5C16.5 16.7 12 16.7 12 14.5C12 16.7 7.5 16.7 7.5 14.5C7.5 16.7 3 16.7 3 14.5Z',
    ),
    path('M5 16.14L5 21.5L19 21.5L19 16.14'),
  ],
  'security-pedestal': (p) => [
    rect(3, 3, 5.5, 17.5, R(2.75, p, 2.75)),
    rect(15.5, 3, 5.5, 17.5, R(2.75, p, 2.75)),
    path('M2.5 21L9 21'),
    path('M15 21L21.5 21'),
    path('M11.5 8.5C13 10.5 13 13.5 11.5 15.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'cash-tray': P(5, ['rattle'], rattle([3, 4], [12, 16], 1)),
  'anti-theft-tag': P(3, ['rattle'], rattle(ALL, [12, 12], 1)),
  'hanger-rail': P(5, ['swing'], swing([1, 2], [7.5, 7], 8), swing([3, 4], [17, 7], 8)),
  'shoe-measure': P(3, ['lift'], lift(0, [7.5, 12], 1)),
  'sale-tag': P(4, ['swing'], swing(ALL, [6, 6], 8)),
  'wishlist-heart': P(3, ['pop'], pop(ALL, [12, 12], 0.1)),
  'storefront-rating': P(3, ['pop'], pop(0, [12, 6.15], 0.2)),
  'security-pedestal': P(5, ['flicker'], flicker(4, [12.06, 12])),
}
