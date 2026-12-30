// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, press, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'toy-plane': 'play',
  'toy-boat': 'play',
  'toy-rocket': 'play',
  'wind-up-toy': 'play',
  'jack-in-the-box': 'play',
  'nesting-doll': 'play',
  marionette: 'play',
  'sock-puppet': 'play',
  'plush-bunny': 'play',
  'toy-soldier': 'play',
}

export const recipes: Record<string, Recipe> = {
  'toy-plane': () => [
    path(
      'M10 6C10 4 14 4 14 6L14 8.5L19 8.5C22 8.5 22 13.5 19 13.5L14 13.5L14 16.5L15 16.5C17.5 16.5 17.5 20 15 20L9 20C6.5 20 6.5 16.5 9 16.5L10 16.5L10 13.5L5 13.5C2 13.5 2 8.5 5 8.5L10 8.5Z',
    ),
    path('M8 4.5L16 4.5'),
  ],
  'toy-boat': (p) => [
    poly(
      [
        [3, 12.5],
        [21, 12.5],
        [18, 17.5],
        [6, 17.5],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    rect(7, 7.5, 9, 5, R(1, p, 2.5)),
    rect(9, 3, 3.5, 4.5, R(1, p, 1.75)),
    path('M3 20.5C4.5 19.5 6 19.5 7.5 20.5S10.5 21.5 12 20.5S15 19.5 16.5 20.5S19.5 21.5 21 20.5'),
  ],
  'toy-rocket': (p) => [
    path('M12 3C15 5 16.5 8 16.5 12L16.5 17L7.5 17L7.5 12C7.5 8 9 5 12 3Z'),
    round(12, 10, 2, p),
    pline(
      [
        [7.5, 12.5],
        [4.5, 16],
        [4.5, 21],
        [7.5, 18.5],
      ],
      [0, 1, 1, 0],
      p,
    ),
    pline(
      [
        [16.5, 12.5],
        [19.5, 16],
        [19.5, 21],
        [16.5, 18.5],
      ],
      [0, 1, 1, 0],
      p,
    ),
    path('M12 17L12 21'),
  ],
  'wind-up-toy': (p) => [
    rect(3, 5.5, 12, 10, R(3.5, p, 5)),
    round(7, 10, 1, p),
    round(11, 10, 1, p),
    path('M15 10.5L19 10.5'),
    round(19, 8.5, 2, p),
    round(19, 12.5, 2, p),
    path('M6 15.5L6 18.5'),
    path('M12 15.5L12 18.5'),
  ],
  'jack-in-the-box': (p) => [
    rect(6, 14, 14, 7, R(1.5, p, 3.5)),
    path('M6.44 14.44L4 9'),
    path('M13 14L11 13L15 11.8L13 11.5'),
    round(13, 8.5, 3, p),
    poly(
      [
        [10.8, 6.7],
        [13, 2.8],
        [15.2, 6.7],
      ],
      [0.5, 0.5, 0.5],
      p,
    ),
  ],
  'nesting-doll': (p) => [
    path(
      'M12 3C15.5 3 16.5 6 16 9C18 11 19 13.5 19 16C19 19.5 16.5 21 12 21S5 19.5 5 16C5 13.5 6 11 8 9C7.5 6 8.5 3 12 3Z',
    ),
    round(12, 8.5, 2.5, p),
    path('M8 17c2-3 6-3 8 0'),
  ],
  marionette: (p) => [
    path('M7 3l10 3M17 3L7 6'),
    round(12, 10.5, 2.5, p),
    poly(
      [
        [12, 13],
        [15, 18],
        [9, 18],
      ],
      [0.5, 0.5, 0.5],
      p,
    ),
    path('M7 6L5 14L10.72 15.13'),
    path('M17 6L19 14L13.28 15.13'),
    path('M10.5 18L10.5 21.5M13.5 18L13.5 21.5'),
  ],
  'sock-puppet': (p) => [
    path('M5 21L5 10C5 6 8 3 12 3C15 3 18 4.5 19 6.5L12 10L19 12C18 14.5 15 15.5 12 15.5L12 21Z'),
    round(11, 6.5, 1, p),
    path('M5 18L12 18'),
  ],
  'plush-bunny': (p) => [
    path('M9.76 10.53C8 9 6.5 4 8.5 4S11.5 8 11.5 10'),
    path('M14.24 10.53C16 9 17.5 4 15.5 4S12.5 8 12.5 10'),
    round(12, 15, 5, p),
    dot(10, 14),
    dot(14, 14),
    path('M11 17.5C11.5 18 12.5 18 13 17.5'),
  ],
  'toy-soldier': (p) => [
    rect(7, 3, 7, 6, R(2.5, p, 3)),
    round(10.5, 11.5, 2.5, p),
    rect(5.5, 14, 10, 5.5, R(1, p, 2.75)),
    path('M6.5 14L11.5 19.5'),
    path('M14.5 14L9.5 19.5'),
    path('M18.5 8.5L18.5 21.5'),
    path('M8.5 19.5L8.5 21.5M12.5 19.5L12.5 21.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'toy-plane': P(2, ['lift'], lift(ALL, [12, 12.25], 1.2)),
  'toy-boat': P(4, ['swing'], swing([0, 1, 2], [12, 15.5], 6)),
  'toy-rocket': P(5, ['lift'], lift(ALL, [12, 21], 1.2)),
  'wind-up-toy': P(8, ['swing'], swing([3, 4, 5], [15, 10.5], 8)),
  'jack-in-the-box': P(5, ['lift'], lift([2, 3, 4], [13, 14], 1.2)),
  'nesting-doll': P(3, ['swing'], swing(ALL, [12, 21], 7)),
  marionette: P(6, ['swing'], swing(ALL, [12, 3], 5)),
  'sock-puppet': P(3, ['press'], press(ALL, [12, 21], 1)),
  'plush-bunny': P(6, ['swing'], swing(ALL, [12, 20], 6)),
  'toy-soldier': P(7, ['press'], press(ALL, [12, 21.5], 1)),
}
