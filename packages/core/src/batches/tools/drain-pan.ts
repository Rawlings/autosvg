// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, press, rattle, swing } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'drain-pan': 'tools',
  'jack-stand': 'tools',
  'trolley-jack': 'tools',
  'bottle-jack': 'tools',
  'car-ramp': 'tools',
  'two-post-lift': 'tools',
  'engine-hoist': 'tools',
  'engine-stand': 'tools',
  'creeper-board': 'tools',
  'grease-gun': 'tools',
}

export const recipes: Record<string, Recipe> = {
  'drain-pan': () => [
    path('M2.5 13.5L21.5 13.5L20 19C19.7 20 19 20.5 18 20.5L6 20.5C5 20.5 4.3 20 4 19Z'),
    path('M12 3C13.8 5.1 15 6.8 15 8.2A3 3 0 0 1 9 8.2C9 6.8 10.2 5.1 12 3Z'),
  ],
  'jack-stand': (p) => [
    pline(
      [
        [8, 3.5],
        [8, 6],
        [16, 6],
        [16, 3.5],
      ],
      [0, 1, 1, 0],
      p,
    ),
    rect(10, 6, 4, 8, R(0.5, p, 2)),
    poly(
      [
        [9, 14],
        [15, 14],
        [19.5, 20.5],
        [4.5, 20.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M10 9.5L14 9.5'),
  ],
  'trolley-jack': (p) => [
    poly(
      [
        [2.5, 18],
        [2.5, 15.5],
        [17, 14],
        [17, 18],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M14 14.3L7 8.5'),
    path('M4 8.5L10 8.5'),
    round(5, 19.5, 1.5, p),
    round(14.5, 19.5, 1.5, p),
    path('M17 15L21.5 4'),
  ],
  'bottle-jack': (p) => [
    rect(7, 11, 8, 8.5, R(1.5, p, 4)),
    rect(9, 7, 4, 4, R(0.5, p, 2)),
    path('M7.5 4L14.5 4'),
    path('M11 4L11 7'),
    path('M4 20.5L18 20.5'),
    path('M15 15.5L20.5 12'),
  ],
  'car-ramp': (p) => [
    poly(
      [
        [2, 18],
        [13.5, 9.5],
        [18.5, 9.5],
        [18.5, 6.5],
        [21, 6.5],
        [21, 18],
      ],
      [1, 1, 1, 1, 1, 1],
      p,
    ),
    path('M13.5 9.5L13.5 18'),
    round(6.5, 9.5, 3.5, p),
    round(6.5, 9.5, 0.5, p),
  ],
  'two-post-lift': () => [
    path('M3 3L3 21'),
    path('M21 3L21 21'),
    path('M6 12.5L6 11C6 10.2 6.5 9.5 7.5 9.5L9 7L15 7L16.5 9.5C17.5 9.5 18 10.2 18 11L18 12.5Z'),
    path('M3 16.5L8 16.5L8 12.5M21 16.5L16 16.5L16 12.5'),
  ],
  'engine-hoist': (p) => [
    path('M2.5 19L16 19'),
    round(4, 20.5, 1, p),
    round(14, 20.5, 1, p),
    pline(
      [
        [5, 19],
        [5, 5.5],
        [18.5, 3.5],
      ],
      [0, 1, 0],
      p,
    ),
    path('M5 11L10 4.8'),
    path('M18.5 3.5L18.5 9.5'),
    rect(15.5, 9.5, 6, 5, R(1.5, p, 2.5)),
  ],
  'engine-stand': (p) => [
    path('M5 7.5L5 17.5'),
    path('M3 17.5L19.5 17.5'),
    round(5, 19.5, 1.5, p),
    round(17.5, 19.5, 1.5, p),
    path('M5 9.5L9 9.5'),
    poly(
      [
        [9, 6.5],
        [12, 6.5],
        [12, 3.5],
        [18.5, 3.5],
        [18.5, 6.5],
        [21.5, 6.5],
        [21.5, 13],
        [9, 13],
      ],
      [1, 1, 1, 1, 1, 1, 1, 1],
      p,
    ),
  ],
  'creeper-board': (p) => [
    rect(2.5, 10.5, 19, 3, R(1, p, 1.5)),
    rect(3.5, 6.5, 6, 4, R(1.5, p, 2)),
    round(5.5, 16, 2, p),
    round(18.5, 16, 2, p),
  ],
  'grease-gun': (p) => [
    rect(3, 9.5, 12, 5, R(2, p, 2.5)),
    rect(15, 8.5, 3.5, 7, R(0.5, p, 1.75)),
    pline(
      [
        [18.5, 10],
        [20, 10],
        [20, 6],
        [21.5, 4.5],
      ],
      [0, 0.5, 0.5, 0],
      p,
    ),
    pline(
      [
        [9, 14.5],
        [11, 19.5],
        [15, 16.5],
      ],
      [0, 0.5, 0],
      p,
    ),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'drain-pan': P(2, ['bounce'], lift(1, [12, 11.2], 1.5)),
  'jack-stand': P(4, ['press'], press([0, 1, 3], [12, 14], 0.9)),
  'trolley-jack': P(6, ['bounce'], lift([1, 2], [9, 14.3], 1.5)),
  'bottle-jack': P(6, ['press'], press([1, 2, 3], [11, 11], 1)),
  'car-ramp': P(4, ['rattle'], rattle([2, 3], [6.5, 9.5], 1)),
  'two-post-lift': P(4, ['bounce'], lift([2, 3], [12, 16.5], 1)),
  'engine-hoist': P(7, ['swing'], swing([5, 6], [18.5, 3.5], 8)),
  'engine-stand': P(6, ['swing'], swing(5, [9, 9.5], 8)),
  'creeper-board': P(4, ['rattle'], rattle(ALL, [12, 12.25], 1)),
  'grease-gun': P(4, ['press'], press(3, [12, 14.5], 0.85)),
}
