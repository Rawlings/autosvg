// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, on, P, type PoseSpec, press, pulse, rattle, swing, wave } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'soccer-ball': 'health',
  basketball: 'health',
  'tennis-ball': 'health',
  'tennis-racket': 'health',
  'badminton-shuttlecock': 'health',
  'table-tennis-paddle': 'health',
  'baseball-bat': 'health',
  'american-football': 'health',
  'rugby-ball': 'health',
  volleyball: 'health',
  'golf-club': 'health',
  'golf-flag': 'health',
  'hockey-stick': 'health',
  'hockey-puck': 'health',
  'bowling-pins': 'health',
  'bowling-ball': 'health',
  'billiard-ball': 'health',
  'boxing-glove': 'health',
  'punching-bag': 'health',
  kettlebell: 'health',
  barbell: 'health',
  treadmill: 'health',
  'exercise-bike': 'health',
  'rowing-machine': 'health',
  'jump-rope': 'health',
}

export const recipes: Record<string, Recipe> = {
  'soccer-ball': (p) => [
    round(12, 12, 9, p),
    path('M12 8.5L15.5 11L14 15L10 15L8.5 11Z'),
    path('M12 8.5V3M15.5 11l5.1-1.7M14 15l3.3 4.3M10 15l-3.3 4.3M8.5 11L3.4 9.3'),
  ],
  basketball: (p) => [
    round(12, 12, 9, p),
    path('M12 3v18'),
    path('M3 12h18'),
    path('M5.6 5.6C8 7.5 9.2 9.6 9.2 12S8 16.5 5.6 18.4'),
    path('M18.4 5.6C16 7.5 14.8 9.6 14.8 12s1.2 4.5 3.6 6.4'),
  ],
  'tennis-ball': (p) => [
    round(12, 12, 9, p),
    path('M5.6 5.6C9 8 10.5 10 10.5 12S9 16 5.6 18.4'),
    path('M18.4 5.6C15 8 13.5 10 13.5 12s1.5 4 4.9 6.4'),
  ],
  'tennis-racket': (p) => [
    round(14.5, 9.5, 6, p),
    path('M10.26 13.74L3.5 20.5'),
    path('M12.5 3.84L12.5 15.16M16.5 3.84L16.5 15.16M8.84 7.5L20.16 7.5M8.84 11.5L20.16 11.5'),
  ],
  'badminton-shuttlecock': () => [
    path(
      'M5.2 14.56L9.79 3.6C11.91 2.47 13.75 4.02 12.83 5.93C14.74 5.01 16.58 6.29 15.8 8.2C17.71 7.42 18.99 9.26 18.07 11.17C19.98 10.25 21.53 12.09 20.4 14.21L9.44 18.8',
    ),
    path('M6.26 15.62L12.83 5.93M8.38 17.74L18.07 11.17'),
    path('M5.2 14.56L9.44 18.8L8.38 19.86C6.96 21.28 4.98 21.42 3.78 20.22S2.72 17.04 4.14 15.62Z'),
  ],
  'table-tennis-paddle': (p) => [
    round(13.5, 9.5, 6.5, p),
    path('M7 9.5L13.5 16'),
    poly(
      [
        [7.91, 12.96],
        [10.04, 15.09],
        [5.09, 20.04],
        [2.96, 17.91],
      ],
      [1.2, 1.2, 1.2, 1.2],
      p,
    ),
    round(19, 19, 2, p),
  ],
  'baseball-bat': (p) => [
    path('M5 17.5L15.5 4.5C16.7 3.1 18.5 3.1 19.5 4.1S20.5 6.9 19.1 8.1L6.5 19Z'),
    path('M4 17l3 3'),
    round(17, 17, 3, p),
  ],
  'american-football': () => [
    path('M3.5 20.5C3.5 10 10 3.5 20.5 3.5C20.5 14 14 20.5 3.5 20.5Z'),
    path('M8.5 15.5L15.5 8.5'),
    path('M9.5 12.5L11.5 14.5M12.5 9.5L14.5 11.5'),
  ],
  'rugby-ball': () => [
    path(
      'M4.4 19.6C1.6 16.8 2.7 11.1 6.9 6.9C11.1 2.7 16.8 1.6 19.6 4.4C22.4 7.2 21.3 12.9 17.1 17.1C12.9 21.3 7.2 22.4 4.4 19.6z',
    ),
    path('M12 3.5C12.5 8.5 15.5 11.5 20.5 12'),
    path('M3.5 12C8.5 12.5 11.5 15.5 12 20.5'),
    path('M9.44 14.56L14.56 9.44M10 12L12 14M12 10L14 12'),
  ],
  volleyball: (p) => [
    round(12, 12, 9, p),
    path('M12 12C12 8 9.5 5 6 5.3'),
    path('M12 12C15.5 10 19.5 10.5 20.8 13.5'),
    path('M12 12C12.5 16 10.5 19.5 7.67 19.89'),
  ],
  'golf-club': (p) => [
    path('M16.79 2.73L9.5 18'),
    poly(
      [
        [16.61, 2.25],
        [18.81, 3.43],
        [16, 8.72],
        [13.79, 7.55],
      ],
      [1.3, 1.3, 1.3, 1.3],
      p,
    ),
    path('M9.5 18L10.3 19.8C10.8 20.8 10.1 21.5 9.1 21.5L5 21.5C3.7 21.5 3.4 19.8 4.9 19.3Z'),
    round(18, 16.5, 2.5, p),
    path('M16 19.3L20 19.3L18 21.5Z'),
  ],
  'golf-flag': () => [
    path('M9 17.5L9 4'),
    path('M9 4L17.5 7.5L9 11'),
    path('M6.5 16C4.5 16.5 3.5 17.5 3.5 18C3.5 19.5 7 20.5 12 20.5S20.5 19.5 20.5 18C20.5 16.8 17.5 15.8 14 15.5'),
  ],
  'hockey-stick': (p) => [path('M18 3L12 17C11 19.5 9.5 20 7.5 20L4 20L4 16.5L8.5 16.5L15 3Z'), round(18, 18.5, 2, p)],
  'hockey-puck': () => [
    path('M12.5 3h3.5L9.3 17.8C8.8 18.9 8 19.5 6.8 19.5H2.5V16h4z'),
    path('M13 14.5C13 13.1 14.9 12 17.25 12S21.5 13.1 21.5 14.5C21.5 15.9 19.6 17 17.25 17S13 15.9 13 14.5z'),
    path('M13 14.5V19C13 20.4 14.9 21.5 17.25 21.5S21.5 20.4 21.5 19V14.5'),
  ],
  'bowling-pins': () => [
    path(
      'M7 2.5C8.5 2.5 9.4 3.6 9.4 5C9.4 6.1 8.8 6.8 8.8 8C8.8 10.4 11.1 12.3 11.1 16C11.1 18.2 10.5 20 9.7 21.5L4.3 21.5C3.5 20 2.9 18.2 2.9 16C2.9 12.3 5.2 10.4 5.2 8C5.2 6.8 4.6 6.1 4.6 5C4.6 3.6 5.5 2.5 7 2.5ZM5.2 8L8.8 8M4.4 10.8L9.6 10.8',
    ),
    path(
      'M17 2.5C18.5 2.5 19.4 3.6 19.4 5C19.4 6.1 18.8 6.8 18.8 8C18.8 10.4 21.1 12.3 21.1 16C21.1 18.2 20.5 20 19.7 21.5L14.3 21.5C13.5 20 12.9 18.2 12.9 16C12.9 12.3 15.2 10.4 15.2 8C15.2 6.8 14.6 6.1 14.6 5C14.6 3.6 15.5 2.5 17 2.5ZM15.2 8L18.8 8M14.4 10.8L19.6 10.8',
    ),
  ],
  'bowling-ball': (p) => [
    round(10, 14, 7, p),
    dot(9, 10.5),
    dot(12, 11.5),
    dot(10, 14),
    path(
      'M19 3C19.8 3 20.5 3.7 20.5 4.5C20.5 5.3 20 5.7 20 6.5C20 7.5 21.5 8.3 21.5 10C21.5 11 21.2 11.8 20.7 12.5L17.3 12.5C16.8 11.8 16.5 11 16.5 10C16.5 8.3 18 7.5 18 6.5C18 5.7 17.5 5.3 17.5 4.5C17.5 3.7 18.2 3 19 3Z',
    ),
  ],
  'billiard-ball': (p) => [round(12, 12, 9, p), round(13, 11, 5, p), round(13, 9.5, 1.5, p), round(13, 12.5, 1.5, p)],
  'boxing-glove': (p) => [
    path(
      'M7.5 16V14.5C5.5 13.5 3.5 12 3.5 9.8C3.5 8.4 4.5 7.5 5.8 7.5C6.5 7.5 7 7.8 7.5 8.3C7.5 4.8 9.8 2.5 13.5 2.5C17.5 2.5 20 5.3 20 9.5C20 12.5 18.8 14.3 17.5 16z',
    ),
    path('M7.5 8.3v2.2c0 1.6 1.2 2.5 3 2.5h2.5'),
    rect(7, 16, 11, 5.5, R(1.5, p, 2.75)),
    path('M11 17.8l3 2M14 17.8l-3 2'),
  ],
  'punching-bag': (p) => [
    rect(7, 8.5, 10, 13, R(3.5, p, 5)),
    path('M8.64 9.03L12 3L15.36 9.03'),
    path('M8 2.5L16 2.5'),
    path('M7 12h10M7 18h10'),
  ],
  kettlebell: () => [
    path('M8 10.5C7 8 6.5 3.5 12 3.5S17 8 16 10.5'),
    path(
      'M8 10.5C6 11.8 5 14 5 16C5 18.5 6.5 20.5 9 20.5L15 20.5C17.5 20.5 19 18.5 19 16C19 14 18 11.8 16 10.5C13.5 8.7 10.5 8.7 8 10.5Z',
    ),
  ],
  barbell: (p) => [
    path('M3.5 12L20.5 12'),
    rect(5.5, 5, 3, 14, R(1.5, p, 1.5)),
    rect(15.5, 5, 3, 14, R(1.5, p, 1.5)),
    path('M3.5 9L3.5 15'),
    path('M20.5 9L20.5 15'),
  ],
  treadmill: (p) => [
    rect(3, 17, 18, 4, R(2, p, 2)),
    pline(
      [
        [16, 17],
        [18.5, 4.5],
        [14.5, 4.5],
      ],
      [0, 1, 0],
      p,
    ),
    round(9, 5, 2, p),
    path('M10 8L8 12.5L11 14.5L11 17M8 12.5L5.5 17M10 8L12.5 11L15.5 11'),
  ],
  'exercise-bike': (p) => [
    round(7.5, 13, 4, p),
    path('M7.5 13L17 13L15.5 7M13.5 7L18 7'),
    path('M7.5 13L9.5 4L7 4M17 13L18.5 20M4.5 20L20.5 20'),
  ],
  'rowing-machine': (p) => [
    round(10, 6.5, 2, p),
    pline(
      [
        [9.5, 10.5],
        [8, 16],
        [13, 16],
        [16, 20],
      ],
      [0, 1, 1, 0],
      p,
    ),
    pline(
      [
        [9.5, 10.5],
        [13, 12.5],
        [17, 12.5],
      ],
      [0, 1, 0],
      p,
    ),
    round(19, 14, 2.5, p),
    path('M3 20L21 20'),
  ],
  'jump-rope': (p) => [
    path('M6 9C3 17 6 21 12 21s9-4 6-12'),
    rect(4.5, 3, 3, 6, R(1.5, p, 1.5)),
    rect(16.5, 3, 3, 6, R(1.5, p, 1.5)),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'soccer-ball': P(3, ['roll'], on(ALL, [12, 12], wave(1, { n: 2, r: 12 }), pulse(1, { t: 0, w: 0.5, y: -1 }))),
  basketball: P(5, ['bounce'], lift(ALL, [12, 21], 1.5)),
  'tennis-ball': P(3, ['bounce'], lift(ALL, [12, 21], 1.5)),
  'tennis-racket': P(3, ['swing'], swing(ALL, [3.5, 20.5], 12)),
  'badminton-shuttlecock': P(3, ['fly'], lift(ALL, [11.88, 12.12], 1.2)),
  'table-tennis-paddle': P(4, ['swing'], swing([0, 1, 2], [3.46, 19.54], 10)),
  'baseball-bat': P(3, ['swing'], swing([0, 1], [4, 20], 15)),
  'american-football': P(3, ['spin'], swing(ALL, [12, 12], 15)),
  'rugby-ball': P(4, ['bounce'], swing(ALL, [12, 12], 14)),
  volleyball: P(4, ['roll'], swing(ALL, [12, 12], 20)),
  'golf-club': P(5, ['swing'], swing([0, 1, 2], [16.3, 4.5], 12)),
  'golf-flag': P(3, ['flutter'], swing(1, [9, 7.5], -6)),
  'hockey-stick': P(2, ['swing'], swing(0, [16.5, 3], 10)),
  'hockey-puck': P(3, ['slide'], rattle([1, 2], [17.25, 21.5], 1)),
  'bowling-pins': P(2, ['rattle'], swing(0, [7, 21.5], -8), swing(1, [17, 21.5], 8)),
  'bowling-ball': P(5, ['roll'], swing([0, 1, 2, 3], [10, 14], 25)),
  'billiard-ball': P(4, ['roll'], swing(ALL, [12, 12], 25)),
  'boxing-glove': P(4, ['punch'], press(ALL, [11.75, 2.5], 1.5)),
  'punching-bag': P(4, ['swing'], swing([0, 1, 3], [12, 3], 10)),
  kettlebell: P(2, ['lift'], lift(ALL, [12, 20.5], 1.5)),
  barbell: P(5, ['lift'], lift(ALL, [12, 12], 2)),
  treadmill: P(4, ['run'], rattle([2, 3], [10.5, 17], 1)),
  'exercise-bike': P(3, ['spin'], swing(0, [7.5, 13], 40), press(1, [12.75, 13], 0.8)),
  'rowing-machine': P(5, ['row'], rattle([0, 1, 2], [12.5, 12.25], 1.5)),
  'jump-rope': P(
    3,
    ['skip'],
    on(0, [6, 9], pulse(1, { t: 0, w: 0.6, s: -0.12 })),
    on([1, 2], [12, 6], pulse(1, { t: 0.2, w: 0.6, y: -1 })),
  ),
}
