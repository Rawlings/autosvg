// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, press, rattle } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'tailor-chalk': 'fashion',
  'sleeve-board': 'fashion',
  zipper: 'fashion',
  grommet: 'fashion',
  'elastic-loop': 'fashion',
  'velcro-strip': 'fashion',
  'leather-punch': 'fashion',
}

export const recipes: Record<string, Recipe> = {
  'tailor-chalk': () => [
    path('M11 4C11.6 2.8 13.2 2.8 13.8 4L20.3 15C21 16.2 20.2 17.5 18.8 17.5L6 17.5C4.6 17.5 3.8 16.2 4.5 15Z'),
    dot(12, 11.5),
    path('M3 21L6 21M9 21L12 21M15 21L18 21'),
  ],
  'sleeve-board': () => [
    path(
      'M2.5 7.5C2.5 5.5 4.5 4.5 7 4.5L20 4.5C21 4.5 21.5 5 21.5 6L21.5 7.5C21.5 8.5 21 9 20 9L7 9C4.5 9 2.5 8.7 2.5 7.5Z',
    ),
    path('M17 9L17 16.5'),
    path('M5 16.5L19.5 16.5C20.5 16.5 21 17 21 18S20.5 19.5 19.5 19.5L7 19.5C5.5 19.5 5 18.7 5 16.5Z'),
  ],
  zipper: (p) => [
    path('M5 2.5L5 21.5'),
    path('M19 2.5L19 21.5'),
    path('M10.5 2.5L13.5 4.5L10.5 6.5L13.5 8.5L10.5 10.5L12 12'),
    poly(
      [
        [9, 12],
        [15, 12],
        [14, 16.5],
        [10, 16.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
    rect(10.5, 16.5, 3, 4.5, R(1.5, p, 1.5)),
  ],
  grommet: (p) => [
    poly(
      [
        [3, 3],
        [21, 3],
        [21, 14],
        [14, 21],
        [3, 21],
      ],
      [2, 2, 2, 2, 2],
      p,
    ),
    round(11.5, 11.5, 5, p),
    round(11.5, 11.5, 2.5, p),
  ],
  'elastic-loop': (p) => [
    rect(3, 13.5, 18, 8, R(2, p, 4)),
    path('M7 13.5L7 8C7 0.7 17 0.7 17 8L17 13.5'),
    path('M10.5 13.5L10.5 8C10.5 6 13.5 6 13.5 8L13.5 13.5'),
    path('M6 17.5L8 17.5M11 17.5L13 17.5M16 17.5L18 17.5'),
  ],
  'velcro-strip': (p) => [
    rect(2.5, 16, 19, 5, R(1.5, p, 2.5)),
    path('M6 16v-3c0-2 3-2 3 0'),
    path('M11 16v-3c0-2 3-2 3 0'),
    path('M16 16v-3c0-2 3-2 3 0'),
    path('M2.5 7L11.5 7C15.5 7 18.5 5.5 20 2.5'),
    round(6.5, 9, 1.5, p),
    round(11.5, 9, 1.5, p),
  ],
  'leather-punch': (p) => [
    round(8.5, 7, 4.5, p),
    rect(15.5, 4, 4.5, 5, R(1, p, 2.25)),
    path('M11.68 10.18C14 12.5 18 15.5 18 21.5'),
    path('M16.5 9C15 12.5 8.5 14.5 8.5 21.5'),
    dot(8.5, 5),
    dot(7, 8),
    dot(10.5, 8),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'tailor-chalk': P(3, ['rattle'], rattle(ALL, [11.78, 21], 1)),
  'sleeve-board': P(3, ['press'], press(0, [12, 9], 1)),
  zipper: P(5, ['press'], press([3, 4], [12, 12], 1)),
  grommet: P(3, ['pop'], pop([1, 2], [11.5, 11.5], 0.1)),
  'elastic-loop': P(4, ['lift'], lift([1, 2], [12, 13.5], 1)),
  'velcro-strip': P(7, ['lift'], lift([4, 5, 6], [2.5, 6.5], 1)),
  'leather-punch': P(7, ['press'], press([1, 3], [14.25, 4], 1)),
}
