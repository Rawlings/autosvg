// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, press, swing } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'time-clock': 'office',
  'punch-card': 'office',
  'suggestion-box': 'office',
  'key-cabinet': 'office',
  'first-aid-cabinet': 'office',
  footrest: 'office',
  'ergonomic-mouse': 'office',
  'wrist-rest': 'office',
  'standing-desk': 'office',
  'cubicle-wall': 'office',
}

export const recipes: Record<string, Recipe> = {
  'time-clock': (p) => [
    rect(3, 9.5, 18, 12, R(2.5, p, 6)),
    pline(
      [
        [8, 9.5],
        [8, 2.5],
        [16, 2.5],
        [16, 9.5],
      ],
      [0, 1, 1, 0],
      p,
    ),
    path('M10.5 6L13.5 6'),
    round(12, 15.5, 3.5, p),
    path('M12 14L12 15.5L13.5 15.5'),
  ],
  'punch-card': (p) => [
    poly(
      [
        [2.5, 9],
        [6.5, 5],
        [21.5, 5],
        [21.5, 19],
        [2.5, 19],
      ],
      [1.5, 1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M7 10L7 11.5'),
    path('M12 10L12 11.5'),
    path('M17 10L17 11.5'),
    path('M9.5 14L9.5 15.5'),
    path('M14.5 14L14.5 15.5'),
  ],
  'suggestion-box': (p) => [
    rect(3.5, 11, 17, 10.5, R(2, p, 5.25)),
    pline(
      [
        [7.5, 11],
        [7.5, 2.5],
        [16.5, 2.5],
        [16.5, 11],
      ],
      [0, 1, 1, 0],
      p,
    ),
    path('M10 5.5L14 5.5'),
    path('M10 8L14 8'),
    path('M8.5 16.5L15.5 16.5'),
  ],
  'key-cabinet': (p) => [
    rect(3, 3, 18, 18, R(2.5, p, 9)),
    round(8.5, 9, 2, p),
    path('M8.5 11L8.5 17.5L10 17.5M8.5 14.5L10 14.5'),
    round(15.5, 9, 2, p),
    path('M15.5 11L15.5 17.5L17 17.5M15.5 14.5L17 14.5'),
  ],
  'first-aid-cabinet': (p) => [
    rect(3, 3, 18, 17, R(2.5, p, 8.5)),
    path('M12 8L12 15'),
    path('M8.5 11.5L15.5 11.5'),
    path('M6 20L6 21.5'),
    path('M18 20L18 21.5'),
  ],
  footrest: (p) => [
    path('M6.5 12.5L6.5 3.5L10.5 3.5C10.5 6.5 12.5 7 15.5 8C18 8.5 19 9.5 19 11.5Z'),
    poly(
      [
        [2.89, 14.95],
        [20.79, 13.07],
        [21.16, 16.55],
        [3.26, 18.43],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M6.95 18.04L5.5 21.5'),
    path('M16.95 16.99L18.5 21.5'),
  ],
  'ergonomic-mouse': () => [
    path(
      'M13 2.5C17 2.5 19.5 6 19.5 11L19.5 15C19.5 19 16.7 21.5 13.2 21.5C11.2 21.5 9.5 20.8 8.5 19C7 17 4 17.2 4 14.5C4 12.5 6 12 6.7 9.5C7.5 5 9.5 2.5 13 2.5Z',
    ),
    path('M13.5 6L13.5 10'),
    path('M13.5 2.5L13.5 6M13.5 10L13.5 12C11.5 12 9 11.5 6.63 9.72'),
  ],
  'wrist-rest': (p) => [
    rect(2.5, 4, 19, 10, R(2.5, p, 5)),
    path('M6 7.5L7.5 7.5'),
    path('M11.25 7.5L12.75 7.5'),
    path('M16.5 7.5L18 7.5'),
    path('M7.5 10.5L16.5 10.5'),
    rect(2.5, 16.5, 19, 4.5, R(2, p, 2.25)),
  ],
  'standing-desk': (p) => [
    rect(2.5, 4, 19, 3, R(1, p, 1.5)),
    path('M6 7L6 20'),
    path('M18 7L18 20'),
    path('M3.5 20L8.5 20'),
    path('M15.5 20L20.5 20'),
    path('M10 12.5L12 10.5L14 12.5M12 10.5L12 17.5M10 15.5L12 17.5L14 15.5'),
  ],
  'cubicle-wall': (p) => [
    poly(
      [
        [2.5, 3],
        [12, 6.5],
        [12, 21],
        [2.5, 17.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
    poly(
      [
        [12, 6.5],
        [21.5, 3],
        [21.5, 17.5],
        [12, 21],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M5 7.5L9.5 9.2'),
    path('M2.5 12.5L12 16L21.5 12.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'time-clock': P(5, ['punch'], press([1, 2], [12, 2.5], -1.5)),
  'punch-card': P(6, ['feed'], lift(ALL, [12, 12], 1)),
  'suggestion-box': P(5, ['drop'], lift([1, 2, 3], [12, 2.5], -1)),
  'key-cabinet': P(5, ['jingle'], swing([1, 2], [8.5, 7], 8), swing([3, 4], [15.5, 7], 8)),
  'first-aid-cabinet': P(5, ['pulse'], pop([1, 2], [12, 11.5], 0.2)),
  footrest: P(4, ['tilt'], swing([0, 1], [12, 15.5], 7)),
  'ergonomic-mouse': P(3, ['click'], press(ALL, [11.75, 12], 0.8)),
  'wrist-rest': P(6, ['press'], press(5, [12, 16.5], 0.8)),
  'standing-desk': P(6, ['rise'], lift([0, 5], [12, 10.75], 1.5)),
  'cubicle-wall': P(4, ['settle'], press(ALL, [12, 20.56], 0.8)),
}
