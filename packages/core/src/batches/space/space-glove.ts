// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, press, rattle, swing } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'space-glove': 'space',
  'astronaut-boot': 'space',
  jetpack: 'space',
  'spacewalk-tether': 'space',
  'space-food-pouch': 'space',
  'zero-gravity-drink': 'space',
  'sleeping-pod': 'space',
  'cupola-window': 'space',
  'space-toilet': 'space',
  'lunar-footprint': 'space',
}

export const recipes: Record<string, Recipe> = {
  'space-glove': (p) => [
    path('M9 16.5C7.4 14.3 5 12.3 4.5 10.7C4.1 9.1 5.7 8.3 7.1 9.6L9 11.5L9 7.5A4.5 4.5 0 0 1 18 7.5L18 16.5'),
    rect(7.5, 16.5, 12, 4.5, R(1.5, p, 2.25)),
    path('M12 3.36L12 8.5'),
    path('M15 3.36L15 8.5'),
  ],
  'astronaut-boot': (p) => [
    path('M5.5 5L13.5 5L13.5 13C16.5 13.4 19 14.8 19 17.5L5.5 17.5Z'),
    rect(4.5, 3, 10, 2.5, R(1, p, 1.25)),
    rect(4, 17.5, 16, 3.5, R(1.5, p, 1.75)),
    path('M5.5 9.5L13.5 9.5'),
    path('M5.5 13L13.5 13'),
  ],
  jetpack: (p) => [
    rect(3.5, 3, 6, 11.5, R(3, p, 3)),
    rect(14.5, 3, 6, 11.5, R(3, p, 3)),
    rect(9.5, 7, 5, 5.5, 0),
    path('M5.16 14.18L4 17L9 17L7.84 14.18'),
    path('M16.16 14.18L15 17L20 17L18.84 14.18'),
    path('M4.8 19L6.5 21.5L8.2 19'),
    path('M15.8 19L17.5 21.5L19.2 19'),
  ],
  'spacewalk-tether': (p) => [
    round(14.5, 6, 3.5, p),
    rect(11, 9.5, 7, 7, R(2.5, p, 3.5)),
    path('M12.57 16.32L12 21'),
    path('M16.43 16.32L17.5 21'),
    path('M11 12.5C6 12 9.5 20 3.5 19'),
    path('M18 11.5L21 9'),
  ],
  'space-food-pouch': (p) => [
    path('M6 3L18 3L17.5 6C17.9 10 19 15.5 19 19C19 20.2 18.2 21 17 21L7 21C5.8 21 5 20.2 5 19C5 15.5 6.1 10 6.5 6Z'),
    path('M6.5 6L17.5 6'),
    round(12, 13.5, 3, p),
    path('M7.2 16.3L9.5 15'),
    path('M14.5 12L16.8 10.7'),
  ],
  'zero-gravity-drink': (p) => [
    rect(4, 9, 10, 12, R(2.5, p, 5)),
    pline(
      [
        [9, 9],
        [9, 5.5],
        [13, 3.5],
      ],
      [0, 1, 0],
      p,
    ),
    path('M6.5 9L11.5 9'),
    round(18.5, 9.5, 2.5, p),
    round(18, 17, 1.5, p),
  ],
  'sleeping-pod': (p) => [
    path('M3.2 17.98C2.8 11.5 6.8 8 12 8S21.2 11.5 20.8 17.98'),
    rect(2.5, 17.5, 19, 4, R(2, p, 2)),
    round(8.5, 14.5, 1.5, p),
    path('M11 17.5C11.3 15.5 12.8 14.5 14.7 14.5S17.7 15.5 18 17.5'),
    path('M14 2.8L18 2.8L14 6L18 6'),
  ],
  'cupola-window': (p) => [
    poly(
      [
        [12, 2.5],
        [20.2, 7.25],
        [20.2, 16.75],
        [12, 21.5],
        [3.8, 16.75],
        [3.8, 7.25],
      ],
      [1.5, 1.5, 1.5, 1.5, 1.5, 1.5],
      p,
    ),
    round(12, 12, 4, p),
    path('M12 8L12 2.74'),
    path('M15.5 14L20 16.63'),
    path('M8.5 14L4 16.63'),
  ],
  'space-toilet': (p) => [
    path('M3.5 10L14.5 10C14.5 14 12.2 16.5 9 16.5S3.5 14 3.5 10Z'),
    pline(
      [
        [6.5, 16],
        [5.5, 21],
        [12.5, 21],
        [11.5, 16],
      ],
      [0, 1, 1, 0],
      p,
    ),
    path('M14.3 11.96C19.5 12 16.5 5 19 6'),
    path('M17 3L21 3L20 6L18 6Z'),
    path('M3.5 10L3.5 6'),
  ],
  'lunar-footprint': () => [
    path('M7 8.5C7 5 9 2.5 12 2.5S17 5 17 8.5C17 11.3 16 12.7 16 14.5L8 14.5C8 12.7 7 11.3 7 8.5Z'),
    path('M8 17.5h8c0 2.5-1.5 4-4 4s-4-1.5-4-4z'),
    path('M9.5 6.5L14.5 6.5'),
    path('M9.5 10.5L14.5 10.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'space-glove': P(4, ['swing'], swing(ALL, [11.97, 21], 6)),
  'astronaut-boot': P(5, ['press'], press(ALL, [12, 21], 1)),
  jetpack: P(7, ['lift'], lift(ALL, [12, 12.25], 1.2)),
  'spacewalk-tether': P(6, ['swing'], swing(ALL, [3.5, 21], 5)),
  'space-food-pouch': P(5, ['rattle'], rattle(ALL, [12, 12], 0.8)),
  'zero-gravity-drink': P(5, ['lift'], lift([3, 4], [18.5, 12.75], 1.2)),
  'sleeping-pod': P(5, ['lift'], lift(4, [16, 4.4], 1)),
  'cupola-window': P(5, ['pop'], pop(ALL, [12, 12], 0.08)),
  'space-toilet': P(5, ['rattle'], rattle([2, 3], [17.65, 7.48], 0.8)),
  'lunar-footprint': P(4, ['press'], press(ALL, [12, 12], 0.8)),
}
