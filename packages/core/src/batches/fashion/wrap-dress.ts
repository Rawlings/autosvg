// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, swing } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'wrap-dress': 'fashion',
  'slip-dress': 'fashion',
  'evening-gown': 'fashion',
  'wedding-gown': 'fashion',
  'ball-gown': 'fashion',
  'shirt-dress': 'fashion',
  pinafore: 'fashion',
  cardigan: 'fashion',
  turtleneck: 'fashion',
  sweatshirt: 'fashion',
}

export const recipes: Record<string, Recipe> = {
  'wrap-dress': (p) => [
    poly(
      [
        [9, 2.5],
        [5, 4.5],
        [3.5, 9],
        [6.5, 10],
        [8, 8.5],
        [8.5, 11.5],
        [5, 21.5],
        [19, 21.5],
        [15.5, 11.5],
        [16, 8.5],
        [17.5, 10],
        [20.5, 9],
        [19, 4.5],
        [15, 2.5],
        [12, 7],
      ],
      [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
      p,
    ),
    path('M8.92 2.82L15.5 11.5'),
    path('M8.5 11.5L15.5 11.5'),
    path('M11.5 11.5L10 16M11.5 11.5L13.5 16'),
  ],
  'slip-dress': () => [
    path('M7.5 8L12 11L16.5 8C15.5 12 15.5 13.5 18 20.5C14 21.5 10 21.5 6 20.5C8.5 13.5 8.5 12 7.5 8Z'),
    path('M8 8.3L8.5 2.5'),
    path('M16 8.3L15.5 2.5'),
  ],
  'evening-gown': () => [
    path(
      'M8 3C10 5 13.5 5.5 16 4C16 7 14.5 9 14.5 10.5C14.5 12.5 15.5 13.5 15.5 15.5S16 19 19 20.5C16 21.5 10 21.5 6 20.5C9 17.5 9 14 8.5 11C8 8.5 7.5 6.5 8 3Z',
    ),
    path('M8.42 10.5L14.5 10.5'),
    path('M12.5 13.5C12.5 16 13 17.5 14.5 19'),
  ],
  'wedding-gown': () => [
    path(
      'M9 3C10 4 11.5 4.5 12 5.5C12.5 4.5 14 4 15 3L14.5 10.5C17 13 18.5 16.5 21 21.5C15 21.5 9 21.5 3 21.5C5.5 16.5 7 13 9.5 10.5Z',
    ),
    path('M9.5 10.5L14.5 10.5'),
    path('M8 21.5C8.5 18.5 9.5 15.5 11 12.5'),
    path('M16 21.5C15.5 18.5 14.5 15.5 13 12.5'),
  ],
  'ball-gown': () => [
    path(
      'M7 3.5C9.5 3 11 3.5 12 5C13 3.5 14.5 3 17 3.5L14.5 10C19 11 21.5 15 21.5 19.5C15.5 21 8.5 21 2.5 19.5C2.5 15 5 11 9.5 10Z',
    ),
    path('M9.5 10L14.5 10'),
    path('M3 16C5 17.5 7 17.5 7.5 15.5C8.5 17.5 11 18 12 16C13 18 15.5 17.5 16.5 15.5C17 17.5 19 17.5 21 16'),
  ],
  'shirt-dress': (p) => [
    poly(
      [
        [8.5, 2.5],
        [4.5, 4.5],
        [3, 10],
        [6.5, 11],
        [8, 8],
        [8, 12],
        [6, 21.5],
        [18, 21.5],
        [16, 12],
        [16, 8],
        [17.5, 11],
        [21, 10],
        [19.5, 4.5],
        [15.5, 2.5],
      ],
      [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
      p,
    ),
    path('M8.5 2.5L12 6L15.5 2.5'),
    path('M12 6L12 21.5'),
    path('M8 12L16 12'),
  ],
  pinafore: () => [
    path('M9 2.5L5 4L3 9.5L6.5 11L8 8.5M15 2.5L19 4L21 9.5L17.5 11L16 8.5'),
    path('M9 2.5L10.5 5L12 3.5L13.5 5L15 2.5'),
    path('M8 2.89L8 7C8 11.5 16 11.5 16 7L16 2.89'),
    path('M8 7L8 12L5 21.5L19 21.5L16 12L16 7'),
    path('M7.71 13L16.29 13'),
  ],
  cardigan: (p) => [
    poly(
      [
        [8.5, 3],
        [4, 5.5],
        [2.5, 19],
        [6, 19],
        [6.5, 11],
        [6, 20.5],
        [18, 20.5],
        [17.5, 11],
        [18, 19],
        [21.5, 19],
        [20, 5.5],
        [15.5, 3],
      ],
      [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
      p,
    ),
    path('M8.5 3L12 12L15.5 3'),
    path('M12 12L12 20.5'),
    dot(14, 14),
    dot(14, 17.5),
  ],
  turtleneck: (p) => [
    poly(
      [
        [9, 5.5],
        [4, 7],
        [2.5, 20.5],
        [6, 20.5],
        [6.5, 13],
        [6, 21.5],
        [18, 21.5],
        [17.5, 13],
        [18, 20.5],
        [21.5, 20.5],
        [20, 7],
        [15, 5.5],
      ],
      [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
      p,
    ),
    rect(8.5, 2.5, 7, 4, R(1, p, 2)),
    path('M6.13 18.5L17.87 18.5'),
  ],
  sweatshirt: () => [
    path('M8.5 3.5L4 6L2.5 19L6 19L6.5 11L6.5 20.5L17.5 20.5L17.5 11L18 19L21.5 19L20 6L15.5 3.5C15 7 9 7 8.5 3.5Z'),
    path('M6.5 17.5L17.5 17.5'),
    path('M10.68 5.92L12 9.5L13.32 5.92'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'wrap-dress': P(4, ['sway'], swing(ALL, [12, 2.78], 4)),
  'slip-dress': P(3, ['sway'], swing(ALL, [12, 2.5], 4)),
  'evening-gown': P(3, ['sway'], swing(ALL, [12.5, 3], 4)),
  'wedding-gown': P(4, ['sway'], swing(ALL, [12, 3], 4)),
  'ball-gown': P(3, ['sway'], swing(ALL, [12, 3.31], 4)),
  'shirt-dress': P(4, ['sway'], swing(ALL, [12, 2.5], 4)),
  pinafore: P(5, ['sway'], swing(ALL, [12, 2.5], 4)),
  cardigan: P(5, ['sway'], swing(ALL, [12, 3], 4)),
  turtleneck: P(3, ['sway'], swing(ALL, [12, 2.5], 4)),
  sweatshirt: P(3, ['sway'], swing(ALL, [12, 3.5], 4)),
}
