// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, press, swing } from '../../poses/dsl.ts'
import { path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'bobby-pin': 'fashion',
  'nail-polish': 'fashion',
  'nail-clipper': 'fashion',
  tweezers: 'fashion',
  'eyelash-curler': 'fashion',
  mascara: 'fashion',
  'eyeshadow-palette': 'fashion',
}

export const recipes: Record<string, Recipe> = {
  'bobby-pin': () => [
    path(
      'M7.4 20.13L18.36 9.17C21.19 6.34 16.95 2.1 14.12 4.93L12.71 6.34C11.65 7.4 13.63 9.67 12.57 10.73S9.24 9.81 8.18 10.87S9.1 14.19 8.04 15.25S4.72 14.33 3.87 16.6',
    ),
  ],
  'nail-polish': (p) => [rect(6, 11, 12, 10, R(3, p, 5)), rect(9, 3, 6, 8, R(1, p, 3)), path('M9 14.5L9 17')],
  'nail-clipper': (p) => [
    path('M3 16C3 14.5 4.5 14 6.5 14.5L19 16C21.5 16.3 21.5 19.2 19 19.5L6.5 21C4.5 21.5 3 21 3 19.5'),
    path('M8 10.5L8 20.8'),
    poly(
      [
        [4.62, 7.54],
        [19.19, 2.23],
        [20.56, 5.99],
        [5.99, 11.29],
      ],
      [2, 2, 2, 2],
      p,
    ),
  ],
  tweezers: () => [path('M10.5 3h3c0 6 3 11 2.5 18l-2.5-5-1.5-5'), path('M10.5 3C10.5 9 7.5 14 8 21L10.5 16L12 11')],
  'eyelash-curler': (p) => [
    path('M3.5 9C5.5 1.5 18.5 1.5 20.5 9C16 5.5 8 5.5 3.5 9Z'),
    round(6.5, 18.5, 3, p),
    round(17.5, 18.5, 3, p),
    path('M8.6 16.4L16.5 7'),
    path('M15.4 16.4L7.5 7'),
  ],
  mascara: (p) => [
    rect(3.5, 9.5, 7, 12, R(2, p, 3.5)),
    rect(5, 6, 4, 3.5, R(0.5, p, 1.75)),
    rect(13.5, 2.5, 7, 7, R(2, p, 3.5)),
    path('M17 9.5L17 21.5'),
    path('M14 14.5L20 12.5M14.5 17.5L19.5 15.5M15 20.5L19 19'),
  ],
  'eyeshadow-palette': (p) => [
    rect(5, 2.5, 14, 9, R(2, p, 4.5)),
    path('M9 8.5L12.5 5'),
    poly(
      [
        [5, 11.5],
        [19, 11.5],
        [21.5, 21.5],
        [2.5, 21.5],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    round(7.5, 16.5, 1.5, p),
    round(12, 16.5, 1.5, p),
    round(16.5, 16.5, 1.5, p),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'bobby-pin': P(1, ['lift'], lift(ALL, [11.58, 12.06], 1)),
  'nail-polish': P(3, ['swing'], swing(ALL, [12, 21], 8)),
  'nail-clipper': P(3, ['press'], press(2, [5.18, 6.76], 1)),
  tweezers: P(2, ['press'], press(ALL, [12, 3], 0.8)),
  'eyelash-curler': P(5, ['press'], press(0, [12, 6.19], 0.8)),
  mascara: P(5, ['lift'], lift([2, 3, 4], [17, 12], 1)),
  'eyeshadow-palette': P(6, ['lift'], lift([0, 1], [12, 11.5], 1)),
}
