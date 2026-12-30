// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, on, P, type PoseSpec, pop, pulse, rattle, swing } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'drive-thru-window': 'shopping',
  'food-truck': 'shopping',
  'food-stall': 'shopping',
  'order-kiosk': 'shopping',
  'pager-buzzer': 'shopping',
  'takeaway-bag': 'shopping',
  'delivery-scooter': 'shopping',
}

export const recipes: Record<string, Recipe> = {
  'drive-thru-window': (p) => [
    rect(11, 3, 9.5, 6.5, R(1, p, 3.25)),
    path('M9.5 9.5L21.5 9.5'),
    path('M16 3L16 9.5'),
    path('M2.5 19.5L2.5 16.5L5 16L7 13L12.5 13L14.5 16L17 16.8L17 19.5Z'),
    round(6, 19.5, 2, p),
    round(13.5, 19.5, 2, p),
  ],
  'food-truck': (p) => [
    poly(
      [
        [2.5, 5],
        [14.5, 5],
        [14.5, 17.5],
        [2.5, 17.5],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M14.5 9L18 9L21.5 13.5L21.5 17.5L15.04 17.5'),
    rect(5, 8.5, 7, 5, R(1, p, 2.5)),
    round(7, 18, 2, p),
    round(17, 18, 2, p),
  ],
  'food-stall': () => [
    path(
      'M4.5 3L19.5 3L21.5 8.5C21.5 9.9 20.4 11 19.1 11S16.8 9.9 16.8 8.5C16.8 9.9 15.7 11 14.4 11S12 9.9 12 8.5C12 9.9 10.9 11 9.6 11S7.2 9.9 7.2 8.5C7.2 9.9 6.1 11 4.9 11S2.5 9.9 2.5 8.5Z',
    ),
    path('M4.5 11L4.5 21'),
    path('M19.5 11L19.5 21'),
    path('M4.5 15.5L19.5 15.5'),
  ],
  'order-kiosk': (p) => [
    rect(5.5, 2.5, 13, 15.5, R(2, p, 6.5)),
    rect(8.5, 5.5, 3, 3, R(0.5, p, 1.5)),
    rect(12.5, 5.5, 3, 3, R(0.5, p, 1.5)),
    path('M9 13.5L15 13.5'),
    path('M12 18L12 21'),
    path('M7.5 21L16.5 21'),
  ],
  'pager-buzzer': (p) => [
    rect(6.5, 5, 11, 14, R(4, p, 5.5)),
    round(12, 10, 2, p),
    path('M10 15L14 15'),
    path('M3 8.5L3 15.5'),
    path('M21 8.5L21 15.5'),
  ],
  'takeaway-bag': (p) => [
    rect(6, 3, 12, 4, R(1, p, 2)),
    poly(
      [
        [6, 7],
        [18, 7],
        [19, 21],
        [5, 21],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M9.5 10.5L9.5 12C9.5 15.3 14.5 15.3 14.5 12L14.5 10.5'),
    path('M12 10.5L12 17.5'),
  ],
  'delivery-scooter': (p) => [
    round(5, 17.5, 2.5, p),
    round(19, 17.5, 2.5, p),
    rect(2.5, 5, 7.5, 6.5, R(1.5, p, 3.25)),
    path('M5 15C5 13 6.5 11.5 8.5 11.5L12 11.5L12 17.5L16.5 17.5'),
    pline(
      [
        [19, 17.5],
        [15.5, 4],
        [12.5, 4],
      ],
      [0, 1, 0],
      p,
    ),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'drive-thru-window': P(
    6,
    ['lift'],
    on([3, 4, 5], [9.75, 17.25], pulse(1, { t: 0, w: 0.7, x: -1 }), pulse(1, { t: 0.5, w: 0.5, x: 0.3 })),
  ),
  'food-truck': P(5, ['rattle'], rattle(ALL, [12, 20], 0.8)),
  'food-stall': P(4, ['lift'], lift(0, [12, 7], 1)),
  'order-kiosk': P(6, ['pop'], pop([1, 2], [12, 7], 0.15)),
  'pager-buzzer': P(5, ['rattle'], rattle(ALL, [12, 12], 1)),
  'takeaway-bag': P(4, ['swing'], swing(ALL, [12, 3], 5)),
  'delivery-scooter': P(5, ['rattle'], rattle(ALL, [12, 20], 0.8)),
}
