// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { on, P, type PoseSpec, pop, press, pulse, swing } from '../../poses/dsl.ts'
import { path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'night-vision-goggles': 'instruments',
  'drone-controller': 'instruments',
  'slide-rule': 'instruments',
  'kitchen-timer-dial': 'instruments',
  'tally-counter': 'instruments',
}

export const recipes: Record<string, Recipe> = {
  'night-vision-goggles': (p) => [
    path(
      'M2.5 12.5C2.5 11 3.5 10 5 10L19 10C20.5 10 21.5 11 21.5 12.5L21.5 18.5C21.5 20 20.5 21 19 21L15.5 21L12 18L8.5 21L5 21C3.5 21 2.5 20 2.5 18.5Z',
    ),
    round(7.5, 15, 2.5, p),
    round(16.5, 15, 2.5, p),
    path('M13.5 2.5C10.5 3 10.5 7.5 13.5 8C14.5 8.2 15.5 8 16 7.5C13 7.7 12 4 13.5 2.5Z'),
  ],
  'drone-controller': (p) => [
    rect(6.5, 2.5, 11, 7, R(1.5, p, 3.5)),
    rect(3, 12, 18, 9.5, R(3, p, 4.75)),
    path('M9 9.5L9 12'),
    path('M15 9.5L15 12'),
    round(8, 17, 2, p),
    round(16, 17, 2, p),
  ],
  'slide-rule': (p) => [
    rect(2.5, 7, 19, 10.5, R(1, p, 5.25)),
    path('M2.5 10.5L21.5 10.5'),
    path('M2.5 14L21.5 14'),
    rect(12.5, 4.5, 4.5, 15.5, R(1, p, 2.25)),
    path('M5.5 7L5.5 8.5M8.5 7L8.5 8.5M5.5 17.5L5.5 16M8.5 17.5L8.5 16M19.5 7L19.5 8.5M19.5 17.5L19.5 16'),
  ],
  'kitchen-timer-dial': (p) => [
    round(12, 13.5, 8, p),
    rect(10.5, 8.5, 3, 10, R(1.5, p, 1.5)),
    poly(
      [
        [10, 2.5],
        [14, 2.5],
        [12, 5],
      ],
      [0.5, 0.5, 0.5],
      p,
    ),
    path('M4 13.5L5.5 13.5'),
    path('M18.5 13.5L20 13.5'),
  ],
  'tally-counter': (p) => [
    round(11, 11, 7, p),
    rect(6.5, 9, 9, 4.5, R(1, p, 2.25)),
    path('M9 10.5L9 12M11 10.5L11 12M13 10.5L13 12'),
    path('M16 6L18.25 3.75'),
    path('M17 2.5L20 5.5'),
    round(11, 19.5, 1.5, p),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'night-vision-goggles': P(
    4,
    ['focus'],
    pop([1, 2], [12, 15], 0.2),
    on(3, [13.63, 5.29], pulse(1, { y: 0.9, s: 0.08 })),
  ),
  'drone-controller': P(
    6,
    ['steer'],
    on(4, [8, 17], pulse(1, { x: 1, y: -0.5 })),
    on(5, [16, 17], pulse(1, { t: 0.2, w: 0.8, x: -1 })),
  ),
  'slide-rule': P(
    5,
    ['slide'],
    on(3, [14.75, 12.25], pulse(1, { x: -1.5 })),
    on([1, 2], [12, 12.25], pulse(1, { t: 0.3, w: 0.7, x: 0.8 })),
  ),
  'kitchen-timer-dial': P(5, ['wind'], swing(1, [12, 13.5], 60)),
  'tally-counter': P(
    6,
    ['click'],
    press([3, 4], [18, 4.25], 1),
    on(2, [11, 11.25], pulse(1, { t: 0.3, w: 0.7, y: 0.8 })),
  ),
}
