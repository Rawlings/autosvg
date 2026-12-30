// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, press, rattle, stagger, swing } from '../../poses/dsl.ts'
import { path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'slam-ball': 'sport',
  'exercise-ball': 'sport',
  'ab-wheel': 'sport',
  'hand-gripper': 'sport',
  'weighted-vest': 'sport',
  'gym-locker': 'sport',
  'lifting-belt': 'sport',
  'wrist-wrap': 'sport',
  'plyo-box': 'sport',
  'agility-ladder': 'sport',
}

export const recipes: Record<string, Recipe> = {
  'slam-ball': (p) => [
    round(12, 12.5, 6, p),
    path('M12 2.5L12 4'),
    path('M8 3L8 5.5'),
    path('M16 3L16 5.5'),
    path('M3 21L21 21'),
    path('M3 16.5L5.5 18.5'),
    path('M21 16.5L18.5 18.5'),
  ],
  'exercise-ball': (p) => [
    round(12, 11.5, 8, p),
    path('M4.8 8c4.2 2.2 10.2 2.2 14.4 0'),
    path('M4.3 14c4.4 2.5 11 2.5 15.4 0'),
    path('M6 21.5L18 21.5'),
  ],
  'ab-wheel': (p) => [
    round(12, 12, 7, p),
    round(12, 12, 2.5, p),
    path('M5 12L9.5 12'),
    path('M14.5 12L19 12'),
    rect(2.5, 10, 2.5, 4, R(1, p, 1.25)),
    rect(19, 10, 2.5, 4, R(1, p, 1.25)),
  ],
  'hand-gripper': (p) => [
    round(12, 6, 3, p),
    path('M10 8.2L7.47 12.58'),
    path('M14 8.2L16.53 12.58'),
    poly(
      [
        [6.15, 12.15],
        [10.03, 13.12],
        [7.85, 21.85],
        [3.97, 20.88],
      ],
      [2, 2, 2, 2],
      p,
    ),
    poly(
      [
        [13.97, 13.12],
        [17.85, 12.15],
        [20.03, 20.88],
        [16.15, 21.85],
      ],
      [2, 2, 2, 2],
      p,
    ),
  ],
  'weighted-vest': (p) => [
    path(
      'M8.5 3L5.5 4.5V9L4 11v8.5a1.5 1.5 0 0 0 1.5 1.5h13a1.5 1.5 0 0 0 1.5-1.5V11l-1.5-2V4.5L15.5 3c0 2.2-1.5 4-3.5 4S8.5 5.2 8.5 3z',
    ),
    rect(7, 11.5, 3.5, 6, R(1, p, 1.75)),
    rect(13.5, 11.5, 3.5, 6, R(1, p, 1.75)),
  ],
  'gym-locker': (p) => [
    rect(4, 3, 16, 16, R(2, p, 8)),
    path('M12 3L12 19'),
    path('M6.5 7L9.5 7'),
    path('M14.5 7L17.5 7'),
    path('M9.5 11L9.5 13'),
    path('M14.5 11L14.5 13'),
    path('M6.5 19L6.5 21.5'),
    path('M17.5 19L17.5 21.5'),
  ],
  'lifting-belt': (p) => [
    rect(2.5, 8.5, 5, 7, R(1, p, 2.5)),
    path('M7.5 9.5H9c2 0 2.5-3 5.5-3s3.5 3 5.5 3h1.5v5H20c-2 0-2.5 3-5.5 3s-3.5-3-5.5-3H7.5'),
    path('M2.5 12L7.5 12'),
    path('M11.5 12L17.5 12'),
  ],
  'wrist-wrap': (p) => [
    path(
      'M8 14.5L5.2 11.3C4.4 10.3 5.9 8.9 6.9 9.9L8.5 11.5V5A1.25 1.25 0 0 1 11 5V10V4A1.25 1.25 0 0 1 13.5 4V10V5A1.25 1.25 0 0 1 16 5V10V7A1.25 1.25 0 0 1 18.5 7V14.5',
    ),
    rect(6.5, 14.5, 13.5, 5, R(1.5, p, 2.5)),
    path('M10 19.5L13.5 14.5'),
    path('M14 19.5L17.5 14.5'),
    path('M9 19.5L9 21.5'),
    path('M17.5 19.5L17.5 21.5'),
  ],
  'plyo-box': (p) => [
    rect(8.5, 11.5, 12.5, 8.5, R(1.5, p, 4.25)),
    path('M12.5 15L17 15'),
    path('M3 18C3 8 9 3.5 14.8 7.5'),
    path('M11 8L14.8 7.8L14.8 4'),
  ],
  'agility-ladder': () => [
    path('M9 3.5L2.5 20.5'),
    path('M15 3.5L21.5 20.5'),
    path('M7.9 6.5L16.1 6.5'),
    path('M6.2 11L17.8 11'),
    path('M4 16.8L20 16.8'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'slam-ball': P(7, ['press'], press([0, 1, 2, 3], [12, 18.5], 1.2)),
  'exercise-ball': P(4, ['pop'], pop([0, 1, 2], [12, 11.5], 0.08)),
  'ab-wheel': P(6, ['swing'], swing(ALL, [12, 12], 8)),
  'hand-gripper': P(5, ['press'], swing([1, 3], [12, 6], -5), swing([2, 4], [12, 6], 5)),
  'weighted-vest': P(3, ['press'], press(ALL, [12, 21], 1)),
  'gym-locker': P(8, ['rattle'], rattle(ALL, [12, 21.5], 0.8)),
  'lifting-belt': P(4, ['pop'], pop(ALL, [12, 12], 0.08)),
  'wrist-wrap': P(6, ['rattle'], rattle(ALL, [12.49, 21.5], 0.8)),
  'plyo-box': P(4, ['bounce'], lift([2, 3], [8.9, 11], 1)),
  'agility-ladder': P(5, ['stagger'], ...stagger([4, 3, 2], { x: 0, y: -1 })),
}
