// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, flicker, lift, on, P, type PoseSpec, pop, press, pulse, wave } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'mechanical-keyboard': 'computing',
  'numeric-keypad': 'computing',
  trackball: 'computing',
  trackpad: 'computing',
  'stylus-pen': 'computing',
  'pen-display': 'computing',
  'webcam-light': 'computing',
  'conference-speaker': 'computing',
  'card-adapter': 'computing',
  'external-drive': 'computing',
}

export const recipes: Record<string, Recipe> = {
  'mechanical-keyboard': (p) => [
    rect(2.5, 6, 19, 13, R(2.5, p, 6.5)),
    rect(5.5, 9, 2.5, 2.5, R(0.5, p, 1.25)),
    rect(11, 9, 2.5, 2.5, R(0.5, p, 1.25)),
    rect(16, 9, 2.5, 2.5, R(0.5, p, 1.25)),
    path('M7 15.5L17 15.5'),
  ],
  'numeric-keypad': (p) => [
    rect(4, 3, 16, 18, R(2.5, p, 8)),
    dot(8.5, 8),
    dot(12, 8),
    dot(15.5, 8),
    dot(8.5, 12),
    dot(12, 12),
    dot(15.5, 12),
    path('M8.5 16.5L12 16.5'),
  ],
  trackball: (p) => [
    rect(5, 2.5, 14, 19, R(7, p, 7)),
    path('M5 9.5L19 9.5M12 2.5L12 9.5'),
    round(12, 15.5, 3.5, p),
    path('M10.5 15A1.5 1.5 0 0 1 11.5 14'),
  ],
  trackpad: (p) => [rect(3, 4.5, 18, 15, R(2.5, p, 7.5)), path('M3 15L21 15'), path('M12 15L12 19.5')],
  'stylus-pen': (p) => [
    poly(
      [
        [16, 2],
        [20, 6],
        [9, 17],
        [4, 18],
        [5, 13],
      ],
      [1.5, 1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M13.5 4.5L17.5 8.5'),
    path('M8.5 20Q11 18 13.5 20T18.5 20'),
  ],
  'pen-display': (p) => [
    rect(2.5, 4, 19, 13.5, R(2, p, 6.75)),
    path('M16.5 6.5L18.5 8.5L12.5 14.5L10.5 14.5L10.5 12.5Z'),
    path('M6 12.5Q7 9.5 8.5 11'),
    path('M7 17.5L5.5 20.5M17 17.5L18.5 20.5'),
  ],
  'webcam-light': (p) => [
    round(12, 12.5, 5.5, p),
    round(12, 12.5, 2, p),
    path('M12 18v3M8 21h8'),
    path('M12 2.5L12 4.5'),
    path('M5 5.5L6.5 7M19 5.5L17.5 7'),
  ],
  'conference-speaker': () => [
    path('M2.5 12.5A9.5 4.5 0 1 0 21.5 12.5A9.5 4.5 0 1 0 2.5 12.5Z'),
    path('M2.5 12.5L2.5 16A9.5 4.5 0 0 0 21.5 16L21.5 12.5'),
    path('M8.5 12.5A3.5 1.5 0 1 0 15.5 12.5A3.5 1.5 0 1 0 8.5 12.5Z'),
    path('M8 4.5Q12 2 16 4.5'),
  ],
  'card-adapter': (p) => [
    poly(
      [
        [5, 3],
        [15.5, 3],
        [19, 6.5],
        [19, 21],
        [5, 21],
      ],
      [1.5, 1.5, 1.5, 1.5, 1.5],
      p,
    ),
    pline(
      [
        [8.5, 21],
        [8.5, 13],
        [14, 13],
        [15.5, 15],
        [15.5, 21],
      ],
      [0, 1, 1, 1, 0],
      p,
    ),
    path('M8.5 6L8.5 8.5M11.5 6L11.5 8.5'),
  ],
  'external-drive': (p) => [
    rect(5, 3, 12, 13.5, R(2.5, p, 6)),
    round(11, 8.5, 2.5, p),
    dot(11, 13.5),
    path('M11 16.5L11 17.5A2 2 0 0 0 13 19.5L15 19.5'),
    rect(15, 18, 4.5, 3.5, R(0.75, p, 1.75)),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'mechanical-keyboard': P(
    5,
    ['type'],
    press(1, [6.75, 10.25], 1),
    on(3, [17.25, 10.25], pulse(1, { t: 0.4, w: 0.6, y: 1 })),
  ),
  'numeric-keypad': P(8, ['type'], press(2, [12, 8], 1), on(5, [12, 12], pulse(1, { t: 0.4, w: 0.6, y: 1 }))),
  trackball: P(4, ['roll'], on(3, [12, 15.5], wave(1, { n: 1, r: 60 })), press([2, 3], [12, 15.5], 0.8)),
  trackpad: P(3, ['click'], press(ALL, [12, 12], 0.8), on([1, 2], [12, 17.25], pulse(1, { t: 0.3, w: 0.6, y: 0.5 }))),
  'stylus-pen': P(
    3,
    ['write'],
    on([0, 1], [4.41, 17.59], wave(1, { n: 2, r: 5 })),
    on(2, [13.5, 20], pulse(1, { t: 0.4, w: 0.6, x: 1 })),
  ),
  'pen-display': P(
    4,
    ['draw'],
    on(1, [10.5, 14.5], wave(1, { n: 2, r: 6 })),
    on(2, [7.25, 11.5], pulse(1, { t: 0.4, w: 0.6, x: 1 })),
  ),
  'webcam-light': P(5, ['light'], flicker([3, 4], [12, 4.75])),
  'conference-speaker': P(
    4,
    ['speak'],
    pop(2, [12, 12.5], 0.12),
    on(3, [12, 3.88], pulse(1, { t: 0.3, w: 0.6, y: -1 })),
  ),
  'card-adapter': P(3, ['insert'], lift(1, [12, 17], 1.2)),
  'external-drive': P(5, ['mount'], press([0, 1, 2], [11, 9.75], 1)),
}
