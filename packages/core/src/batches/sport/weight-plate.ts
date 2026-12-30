// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, on, P, type PoseSpec, press, pulse, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'weight-plate': 'sport',
  'weight-bench': 'sport',
  'squat-rack': 'sport',
  'pull-up-bar': 'sport',
  'dip-station': 'sport',
  'leg-press': 'sport',
  'cable-machine': 'sport',
  'elliptical-trainer': 'sport',
  'stair-climber': 'sport',
  'battle-rope': 'sport',
}

export const recipes: Record<string, Recipe> = {
  'weight-plate': (p) => [
    round(12, 12, 9.5, p),
    round(12, 12, 2.5, p),
    path('M9.5 6C11 5.2 13 5.2 14.5 6'),
    path('M14.5 18C13 18.8 11 18.8 9.5 18'),
  ],
  'weight-bench': (p) => [
    rect(2.5, 13, 13, 3, R(1.5, p, 1.5)),
    path('M5 16L5 21'),
    path('M13 16L13 21'),
    path('M18 9.5L18 21'),
    round(18, 6, 3.5, p),
    dot(18, 6),
  ],
  'squat-rack': (p) => [
    path('M6 3L6 21'),
    path('M18 3L18 21'),
    path('M2.5 9L21.5 9'),
    rect(2.5, 6, 1.5, 6, R(0.5, p, 0.75)),
    rect(20, 6, 1.5, 6, R(0.5, p, 0.75)),
    path('M3.5 21L8.5 21'),
    path('M15.5 21L20.5 21'),
  ],
  'pull-up-bar': (p) => [
    path('M2.5 3.5L21.5 3.5'),
    pline(
      [
        [6, 3.5],
        [8.5, 11.5],
        [15.5, 11.5],
        [18, 3.5],
      ],
      [0, 1.5, 1.5, 0],
      p,
    ),
    round(12, 7.5, 2, p),
    path('M12 11.5L12 16'),
    pline(
      [
        [9, 21.5],
        [12, 16],
        [15, 21.5],
      ],
      [0, 1, 0],
      p,
    ),
  ],
  'dip-station': (p) => [
    path('M2.5 12.5L7 12.5'),
    path('M17 12.5L21.5 12.5'),
    path('M4 12.5L4 21'),
    path('M20 12.5L20 21'),
    round(12, 4.5, 2, p),
    path('M7 12.5L8.5 9L15.5 9L17 12.5'),
    path('M12 9L12 18'),
  ],
  'leg-press': (p) => [
    round(4.5, 6, 2, p),
    pline(
      [
        [2.5, 10.5],
        [6, 19],
        [12, 19],
      ],
      [0, 1.5, 0],
      p,
    ),
    pline(
      [
        [7, 10],
        [9, 16],
        [12.5, 10.5],
        [16.84, 11.19],
      ],
      [0, 1, 1, 0],
      p,
    ),
    poly(
      [
        [14.71, 5.34],
        [17.53, 4.32],
        [21.29, 14.66],
        [18.47, 15.68],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M19.76 15.21L21.5 20'),
  ],
  'cable-machine': (p) => [
    pline(
      [
        [4, 21.5],
        [4, 3.5],
        [18, 3.5],
      ],
      [0, 2, 0],
      p,
    ),
    round(18, 5.5, 2, p),
    path('M18 7.5L18 13.39'),
    poly(
      [
        [18, 13],
        [21, 17.5],
        [15, 17.5],
      ],
      [0.5, 0.5, 0.5],
      p,
    ),
    rect(7.5, 11, 5, 10.5, R(1, p, 2.5)),
    path('M7.5 14.5L12.5 14.5'),
    path('M7.5 18L12.5 18'),
  ],
  'elliptical-trainer': (p) => [
    round(7, 16.5, 4.5, p),
    path('M7 16.5L17.79 19.58'),
    path('M13.5 18.3L18 3.5'),
    path('M18.5 21.5L12 4'),
    path('M3 21.5L21.5 21.5'),
  ],
  'stair-climber': (p) => [
    path('M3 21.5L3 17.5L8 17.5L8 14L13 14L13 10.5L18 10.5L18 21.5Z'),
    path('M18 10.5L18 3.5'),
    path('M15 3.5L21 3.5'),
    pline(
      [
        [3, 13.5],
        [13, 6],
        [18, 6],
      ],
      [0, 1, 0],
      p,
    ),
  ],
  'battle-rope': (p) => [
    rect(2.5, 5.5, 4, 3, R(1, p, 1.5)),
    rect(2.5, 15.5, 4, 3, R(1, p, 1.5)),
    path('M6.5 7C9 7 9 11 11.5 11S13.5 7 15.5 7S17 12 19.5 12'),
    path('M6.5 17C9 17 9 13 11.5 13S13.5 17 15.5 17S17 12 19.5 12'),
    path('M19.5 8.5L19.5 15.5'),
    path('M19.5 12L21.5 12'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'weight-plate': P(4, ['roll'], swing(ALL, [12, 12], 25)),
  'weight-bench': P(6, ['lift'], lift([4, 5], [18, 6], 1.5), press(0, [9, 16], 0.5)),
  'squat-rack': P(7, ['squat'], press([2, 3, 4], [12, 9], 1.5)),
  'pull-up-bar': P(5, ['pull'], press(1, [12, 3.5], -0.8), lift([2, 3, 4], [12, 13.5], 1.5)),
  'dip-station': P(7, ['dip'], press([4, 5, 6], [12, 10.25], -1.2)),
  'leg-press': P(
    5,
    ['push'],
    on([3, 4], [18.25, 12.3], pulse(1, { t: 0.2, w: 0.6, x: 1, y: -0.4 })),
    on(2, [7, 10], pulse(1, { t: 0, w: 0.6, r: -6 })),
  ),
  'cable-machine': P(
    7,
    ['pull'],
    press(2, [18, 7.5], 1),
    press(3, [18, 15.45], 1.5),
    lift([4, 5, 6], [10, 16.25], 1.5),
  ),
  'elliptical-trainer': P(
    5,
    ['stride'],
    swing(0, [7, 16.5], 30),
    on(2, [13.5, 18.3], pulse(1, { t: 0, w: 0.5, r: -6 }), pulse(1, { t: 0.5, w: 0.5, r: 4 })),
  ),
  'stair-climber': P(4, ['climb'], press(0, [10.5, 16], 1), on(2, [18, 3.5], pulse(1, { t: 0.3, w: 0.6, y: -0.8 }))),
  'battle-rope': P(
    6,
    ['whip'],
    on([0, 2], [11, 8.75], pulse(1, { t: 0, w: 0.6, y: -1.2 })),
    on([1, 3], [11, 15.25], pulse(1, { t: 0.4, w: 0.6, y: 1.2 })),
  ),
}
