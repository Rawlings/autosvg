// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, press, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  sock: 'fashion',
  stocking: 'fashion',
  glove: 'fashion',
  mitten: 'fashion',
  necktie: 'fashion',
  'bow-tie': 'fashion',
  belt: 'fashion',
  sneaker: 'fashion',
}

export const recipes: Record<string, Recipe> = {
  sock: () => [
    path('M6.5 3L13.5 3L13.5 13L16.5 16C18.5 18 17.5 19 16 20.5C14.5 21.5 13 21.5 11.5 20L6.5 15Z'),
    path('M6.5 6.5L13.5 6.5'),
  ],
  stocking: (p) => [
    rect(8, 2.5, 12, 5, R(2.5, p, 2.5)),
    path(
      'M9.5 7.32L9.5 12C9.5 13.5 8 14 6.5 14.5C3.5 15.5 2.5 18.5 4 20.5C5.5 22.5 9 21.5 11.5 20.5L15.5 18.5C18 17 18.5 16 18.5 14L18.5 7.32',
    ),
    path('M6 14.8C8.5 15.5 9.8 18 9.37 21.24'),
    path('M18.5 13C15.5 13 14 15.5 14.8 18.8'),
  ],
  glove: () => [
    path(
      'M8.5 17C7.5 14.5 6.5 13.5 5 11C4 9 6.5 8 7.5 10L9 11.5L9 5.5C9 3.5 11.5 3.5 11.5 5.5L11.5 10.5L11.5 4C11.5 2 14 2 14 4L14 10.5L14 5C14 3 16.5 3 16.5 5L16.5 11L16.5 7C16.5 5 19 5 19 7L19 13.5C19 15 18.5 16 17.5 17L17.5 21.5L8.5 21.5Z',
    ),
    path('M8.5 18.5L17.5 18.5'),
  ],
  mitten: (p) => [
    path('M8 17L8 13C5.5 12 3.5 10.5 4.5 9S7 8 8 9.5L8 9C8 1 19 1 19 9L19 17Z'),
    rect(7.5, 17, 12, 4, R(1, p, 2)),
  ],
  necktie: (p) => [
    poly(
      [
        [9, 3],
        [15, 3],
        [13.5, 7],
        [16, 17],
        [12, 21],
        [8, 17],
        [10.5, 7],
      ],
      [1, 1, 1, 1, 1, 1, 1],
      p,
    ),
    path('M10.5 7L13.5 7'),
  ],
  'bow-tie': (p) => [
    path('M10 10.5L4 7.5C3 7 3 8 3 9L3 15C3 16 3 17 4 16.5L10 13.5Z'),
    path('M14 10.5L20 7.5C21 7 21 8 21 9L21 15C21 16 21 17 20 16.5L14 13.5Z'),
    rect(10, 10, 4, 4, R(1, p, 2)),
  ],
  belt: (p) => [
    rect(3, 9.5, 18, 5, R(1, p, 2.5)),
    rect(5.5, 7.5, 5, 9, R(1.5, p, 2.5)),
    path('M8 12L13 12'),
    dot(15, 12),
    dot(18, 12),
  ],
  sneaker: (p) => [
    path('M3 7C5 9 8 9 9 6L13 10C16 12 21 12 21 15L21 16L3 16Z'),
    pline(
      [
        [3, 16],
        [3, 18],
        [21, 18],
        [21, 16],
      ],
      [0, 1, 1, 0],
      p,
    ),
    path('M11.25 8.25L9.5 10.5'),
    path('M13.58 10.35L12 12.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  sock: P(2, ['swing'], swing(ALL, [12.06, 3], 6)),
  stocking: P(4, ['swing'], swing(ALL, [18, 2.5], 8)),
  glove: P(2, ['swing'], swing(ALL, [11.88, 21.5], 8)),
  mitten: P(2, ['swing'], swing(ALL, [11.87, 21], 8)),
  necktie: P(2, ['swing'], swing(ALL, [12, 3], 8)),
  'bow-tie': P(3, ['pop'], pop(ALL, [12, 12], 0.12)),
  belt: P(5, ['press'], press(ALL, [12, 12], 1)),
  sneaker: P(4, ['lift'], lift(ALL, [12, 18], 1.5)),
}
