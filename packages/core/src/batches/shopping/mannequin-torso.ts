// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, on, P, type PoseSpec, press, ramp, rattle, swing, withStates } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'mannequin-torso': 'shopping',
  'shop-awning': 'shopping',
  'open-sign': 'shopping',
  'queue-stanchion': 'shopping',
  'shopping-cart-full': 'shopping',
  'order-tracking': 'shopping',
  'return-box': 'shopping',
  'storefront-window': 'shopping',
  'kiosk-screen': 'shopping',
}

export const recipes: Record<string, Recipe> = {
  'mannequin-torso': () => [
    path(
      'M10 3.5L10 5.2C8.5 5.8 6.5 6 6.5 8C6.5 10 8 11.5 8 13S7 15.5 7 16.5L17 16.5C17 15.5 16 14.5 16 13S17.5 10 17.5 8C17.5 6 15.5 5.8 14 5.2L14 3.5Z',
    ),
    path('M12 16.5L12 21'),
    path('M8 21L16 21'),
  ],
  'shop-awning': () => [
    path(
      'M5 4.5L19 4.5L21.5 12.5C21.5 14 20.5 15 19.13 15S16.75 14 16.75 12.5C16.75 14 15.75 15 14.38 15S12 14 12 12.5C12 14 11 15 9.63 15S7.25 14 7.25 12.5C7.25 14 6.25 15 4.88 15S2.5 14 2.5 12.5Z',
    ),
    path('M9 4.5L7.25 12.5M15 4.5L16.75 12.5'),
    path('M5 17.5L5 20.5M19 17.5L19 20.5'),
  ],
  'open-sign': (p) => [
    path('M7 9.5L12 4L17 9.5'),
    rect(3, 9.5, 18, 11, R(2.5, p, 5.5)),
    path('M8 15L10.75 17.75L16 12.5'),
    dot(12, 3.5),
  ],
  'queue-stanchion': (p) => [
    round(5.5, 6, 2, p),
    round(18.5, 6, 2, p),
    path('M5.5 8L5.5 20.5'),
    path('M18.5 8L18.5 20.5'),
    path('M3 20.5L8 20.5M16 20.5L21 20.5'),
    path('M5.5 9C7.5 15 16.5 15 18.5 9'),
  ],
  'shopping-cart-full': (p) => [
    path('M2.5 4L5 4L7.8 15.5L18.5 15.5L21 8L6 8'),
    round(9, 19.5, 2, p),
    round(17, 19.5, 2, p),
    rect(8.5, 3, 5, 5, R(1, p, 2.5)),
    rect(13.5, 4.5, 4.5, 3.5, R(0.75, p, 1.75)),
  ],
  'order-tracking': (p) => [
    rect(3, 12, 9.5, 9, R(1.5, p, 4.5)),
    path('M7.75 12L7.75 15.5'),
    path('M17.5 14C15.5 12 13.5 9.8 13.5 7A4 4 0 0 1 21.5 7C21.5 9.8 19.5 12 17.5 14Z'),
    dot(17.5, 7),
    path('M12.5 19C15.5 19 17.5 17.5 17.5 14'),
  ],
  'return-box': (p) => [
    rect(4, 11.5, 16, 9.5, R(1.5, p, 4.75)),
    path('M12 11.5L12 15'),
    path('M9 3L6 5.75L9 8.5'),
    path('M6 5.75L15 5.75C16.8 5.75 18 6.75 18 8.75'),
  ],
  'storefront-window': (p) => [
    path(
      'M4.5 3L19.5 3L21.5 7.5C21.5 10.5 16.75 10.5 16.75 7.5C16.75 10.5 12 10.5 12 7.5C12 10.5 7.25 10.5 7.25 7.5C7.25 10.5 2.5 10.5 2.5 7.5Z',
    ),
    path('M4.5 12.5L4.5 21L19.5 21L19.5 12.5'),
    poly(
      [
        [10, 13],
        [12, 14],
        [14, 13],
        [13.5, 15.5],
        [14.5, 18],
        [9.5, 18],
        [10.5, 15.5],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M2.5 21L21.5 21'),
  ],
  'kiosk-screen': (p) => [
    rect(5.5, 2.5, 13, 14, R(2, p, 6.5)),
    rect(8.5, 5.5, 7, 5, R(0.75, p, 2.5)),
    path('M10 13.5L14 13.5'),
    path('M12 16.5L12 21'),
    path('M8 21L16 21'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'mannequin-torso': P(3, ['swing'], swing(ALL, [12, 21], 6)),
  'shop-awning': P(3, ['rattle'], rattle(ALL, [12, 4.5], 0.8)),
  'open-sign': withStates(
    P(4, ['swing', 'closed'], swing(ALL, [12, 3.5], 8), on(2, ramp(2, { a: -1 }))),
    ['closed'],
    ['M9 12l6 6M15 12l-6 6'],
  ),
  'queue-stanchion': P(6, ['swing'], swing(5, [12, 9], 4)),
  'shopping-cart-full': P(5, ['rattle'], rattle(ALL, [11.75, 21.5], 1)),
  'order-tracking': P(5, ['lift'], lift([2, 3], [17.5, 8.5], 1.2)),
  'return-box': P(4, ['rattle'], rattle([2, 3], [12, 5.88], 1.2)),
  'storefront-window': P(4, ['rattle'], rattle(0, [12, 3], 0.8)),
  'kiosk-screen': P(5, ['press'], press(1, [12, 8], 1)),
}
