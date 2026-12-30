// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, on, P, type PoseSpec, press, pulse, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'golf-ball': 'sport',
  'golf-tee': 'sport',
  'golf-hole': 'sport',
  'putting-green': 'sport',
  'bocce-ball': 'sport',
  'petanque-boule': 'sport',
  'curling-stone': 'sport',
  'curling-broom': 'sport',
  'bowling-lane': 'sport',
  'pin-setter': 'sport',
}

export const recipes: Record<string, Recipe> = {
  'golf-ball': (p) => [round(12, 12, 9, p), dot(13, 7.5), dot(16.5, 9), dot(14, 11), dot(17, 12.5), dot(10, 9)],
  'golf-tee': (p) => [
    round(12, 7.5, 5, p),
    path('M7.5 14.5L16.5 14.5C16.5 16 13.9 15.65 13.3 17.5L12 21.5L10.7 17.5C10.1 15.65 7.5 16 7.5 14.5Z'),
  ],
  'golf-hole': (p) => [
    path('M2.5 13L6 13L6 21.5L18 21.5L18 13L21.5 13'),
    path('M14.5 21.5L14.5 3'),
    path('M14.5 3L20.5 5.5L14.5 8Z'),
    round(10, 17, 2, p),
  ],
  'putting-green': (p) => [
    path('M12 12.5C17.5 12.5 21.5 14.3 21.5 16.7S17.5 21 12 21S2.5 19.1 2.5 16.7S6.5 12.5 12 12.5Z'),
    path('M12 3L12 17'),
    path('M12 3L18 5.5L12 8Z'),
    round(7, 16.5, 1.5, p),
  ],
  'bocce-ball': (p) => [round(8, 14.5, 5.5, p), round(17, 8.5, 4.5, p), round(18.5, 18, 2, p)],
  'petanque-boule': (p) => [
    round(10, 10, 7.5, p),
    path('M3.4 6.5C7.4 9.5 12.6 9.5 16.6 6.5'),
    path('M3.4 13.5C7.4 10.5 12.6 10.5 16.6 13.5'),
    round(19, 19, 2.5, p),
  ],
  'curling-stone': () => [
    path('M7 11L17 11C20 11 21.5 12.7 21.5 15S20 19 17 19L7 19C4 19 2.5 17.3 2.5 15S4 11 7 11Z'),
    path('M8 11L8 8.5C8 6.8 9.3 5.5 11 5.5L16.5 5.5'),
    path('M2.5 15L21.5 15'),
  ],
  'curling-broom': (p) => [
    path('M16.5 3L10 17'),
    rect(3.5, 17, 12, 4, R(1.5, p, 2)),
    path('M18 18L21 18'),
    path('M17.5 14L20 13'),
  ],
  'bowling-lane': (p) => [
    poly(
      [
        [8, 3],
        [16, 3],
        [21, 21],
        [3, 21],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    dot(10, 6),
    dot(14, 6),
    dot(12, 8),
    round(12, 16.5, 2.5, p),
  ],
  'pin-setter': (p) => [
    rect(3, 3, 18, 5, R(1.5, p, 2.5)),
    path('M6 11C7.2 11 7.4 13 6.7 14.3C8.3 16.1 8.3 18.5 7.3 21L4.7 21C3.7 18.5 3.7 16.1 5.3 14.3C4.6 13 4.8 11 6 11Z'),
    path(
      'M12 11C13.2 11 13.4 13 12.7 14.3C14.3 16.1 14.3 18.5 13.3 21L10.7 21C9.7 18.5 9.7 16.1 11.3 14.3C10.6 13 10.8 11 12 11Z',
    ),
    path(
      'M18 11C19.2 11 19.4 13 18.7 14.3C20.3 16.1 20.3 18.5 19.3 21L16.7 21C15.7 18.5 15.7 16.1 17.3 14.3C16.6 13 16.8 11 18 11Z',
    ),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'golf-ball': P(6, ['roll'], swing(ALL, [12, 12], 25)),
  'golf-tee': P(2, ['drive'], lift(0, [12, 7.5], 1.5), press(1, [12, 21.5], 0.8)),
  'golf-hole': P(4, ['putt'], swing(2, [14.5, 5.5], 10), on(3, [10, 17], pulse(1, { t: 0, w: 0.7, x: 0.8 }))),
  'putting-green': P(4, ['wave'], swing(2, [12, 5.5], 10), on(3, [7, 16.5], pulse(1, { t: 0, w: 0.7, x: 2 }))),
  'bocce-ball': P(
    3,
    ['knock'],
    on(0, [8, 14.5], pulse(1, { t: 0, w: 0.6, x: 0.8, y: -1 })),
    on(2, [18.5, 18], pulse(1, { t: 0.3, w: 0.6, x: 1 })),
  ),
  'petanque-boule': P(
    4,
    ['knock'],
    swing([0, 1, 2], [10, 10], 20),
    on(3, [19, 19], pulse(1, { t: 0.4, w: 0.6, x: 0.7, y: 0.7 })),
  ),
  'curling-stone': P(
    3,
    ['slide'],
    on(ALL, [12, 12.25], pulse(1, { t: 0, w: 0.7, x: 1.5 })),
    on(1, [8, 11], pulse(1, { t: 0.4, w: 0.6, r: 6 })),
  ),
  'curling-broom': P(
    4,
    ['sweep'],
    rattle([0, 1], [10, 12], 1.5),
    on([2, 3], [19.25, 15.5], pulse(1, { t: 0.3, w: 0.6, x: 0.8 })),
  ),
  'bowling-lane': P(
    5,
    ['bowl'],
    on(4, [12, 16.5], pulse(1, { t: 0, w: 0.7, y: -5, s: -0.25 })),
    rattle([1, 2, 3], [12, 7], 0.8),
  ),
  'pin-setter': P(4, ['drop'], press(0, [12, 5.5], 1.5), lift([1, 2, 3], [12, 21], 0.8)),
}
