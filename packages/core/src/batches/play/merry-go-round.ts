// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'merry-go-round': 'play',
  tricycle: 'play',
  'balance-bike': 'play',
  'ride-on-car': 'play',
  wagon: 'play',
  stilts: 'play',
  'kite-reel': 'play',
  'paper-airplane': 'play',
  'paper-boat': 'play',
  'origami-crane': 'play',
}

export const recipes: Record<string, Recipe> = {
  'merry-go-round': (p) => [
    path('M3.5 9C7.5 8 10.5 5.8 12 3c1.5 2.8 4.5 5 8.5 6z'),
    path('M5 9L5 18.5'),
    path('M19 9L19 18.5'),
    rect(3, 18.5, 18, 2.5, R(1, p, 1.25)),
    pline(
      [
        [8.5, 16.5],
        [9.5, 13.5],
        [13.5, 13.5],
        [14.5, 11.5],
        [16.5, 13],
      ],
      [0, 0.5, 0.5, 0.5, 0],
      p,
    ),
    path('M13.5 13.5L14.5 16.5'),
  ],
  tricycle: (p) => [
    round(16.5, 15.5, 4.5, p),
    round(5.5, 17.5, 2.5, p),
    path('M5.5 17.5L10 13L15.5 11.5L16.15 15.15'),
    pline(
      [
        [17.5, 5],
        [14, 6],
        [15.5, 11.5],
      ],
      [0, 0.5, 0],
      p,
    ),
    path('M10 13L8.5 9.5'),
    path('M6.5 9.5L10.5 9.5'),
    dot(16.5, 15.5),
  ],
  'balance-bike': (p) => [
    round(6, 15.5, 3.5, p),
    round(18, 15.5, 3.5, p),
    path('M6 15.5C11 15.5 10.5 8.5 15.8 8.5'),
    pline(
      [
        [18, 15.5],
        [14.8, 5],
        [17.3, 5],
      ],
      [0, 1, 0],
      p,
    ),
    path('M10.55 12.36L9 8'),
    path('M7 8L11.5 8'),
  ],
  'ride-on-car': (p) => [
    path('M3 16L3 8.5C3 7 6 7 7 8.5L8.5 12L14 12L16 10.5C19 10.5 21 12 21 14L21 16'),
    round(7, 16.5, 2.5, p),
    round(17, 16.5, 2.5, p),
    path('M9.5 16.5L14.5 16.5'),
    path('M14 12L11.5 6.5'),
    path('M9.5 7.5L13.5 5.5'),
  ],
  wagon: (p) => [
    poly(
      [
        [7.5, 8.5],
        [21, 8.5],
        [20, 14.5],
        [8.5, 14.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
    pline(
      [
        [8.26, 13],
        [6.8, 13],
        [4, 5.5],
      ],
      [0, 1, 0],
      p,
    ),
    path('M2.8 6L5.5 5'),
    round(10.5, 17, 2.5, p),
    round(18, 17, 2.5, p),
  ],
  stilts: () => [
    path('M7 4L7 21'),
    path('M7 14.5L11 14.5L7 18Z'),
    path('M17 3L17 20'),
    path('M17 11L13 11L17 14.5Z'),
    path('M5.5 21L8.5 21'),
    path('M15.5 20L18.5 20'),
  ],
  'kite-reel': (p) => [
    round(7, 17, 4, p),
    dot(7, 17),
    path('M4.2 19.8L2.8 21.2'),
    path('M9.83 14.17C13 13.5 12.5 10.5 15.5 11.5'),
    poly(
      [
        [18.5, 2.5],
        [21.5, 6.5],
        [15.5, 11.5],
        [14, 5],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M18.47 2.66L15.5 11.5'),
  ],
  'paper-airplane': (p) => [
    poly(
      [
        [21, 3.5],
        [3, 10],
        [10, 13.5],
        [13.5, 20.5],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M20.44 4.03L10 13.5'),
  ],
  'paper-boat': (p) => [
    poly(
      [
        [2.5, 13.5],
        [21.5, 13.5],
        [17, 19.5],
        [7, 19.5],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    poly(
      [
        [6.5, 13.5],
        [12, 4.5],
        [17.5, 13.5],
      ],
      [0.5, 0.5, 0.5],
      p,
    ),
    path('M12 4.96L12 13.5'),
  ],
  'origami-crane': () => [
    path('M2.5 9L6 5.5L9.5 13L13 3.5L15.5 13L21.5 6.5L17 16L12 20L8 16L5 7.8Z'),
    path('M9.5 13L12 16L15.5 13'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'merry-go-round': P(6, ['swing'], swing(ALL, [12, 3], 4)),
  tricycle: P(7, ['rattle'], rattle(ALL, [12, 20], 0.8)),
  'balance-bike': P(6, ['rattle'], rattle(ALL, [12, 19], 0.8)),
  'ride-on-car': P(6, ['rattle'], rattle(ALL, [12, 19], 0.8)),
  wagon: P(5, ['rattle'], rattle(ALL, [11.81, 19.5], 0.8)),
  stilts: P(6, ['lift'], lift([2, 3, 5], [15.75, 20], 1.2)),
  'kite-reel': P(6, ['swing'], swing([3, 4, 5], [10, 14], 5)),
  'paper-airplane': P(2, ['lift'], lift(ALL, [12.17, 11.85], 1.2)),
  'paper-boat': P(3, ['swing'], swing(ALL, [12, 19.5], 5)),
  'origami-crane': P(2, ['lift'], lift(ALL, [12, 11.75], 1)),
}
