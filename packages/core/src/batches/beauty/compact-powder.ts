// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, on, P, type PoseSpec, press, pulse, swing, wave } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'compact-powder': 'beauty',
  'powder-puff': 'beauty',
  'blush-compact': 'beauty',
  'highlighter-stick': 'beauty',
  'beauty-sponge': 'beauty',
  'fan-brush': 'beauty',
  'kabuki-brush': 'beauty',
  'eyeshadow-brush': 'beauty',
  'eyebrow-pencil': 'beauty',
}

export const recipes: Record<string, Recipe> = {
  'compact-powder': (p) => [
    round(12, 7.5, 5, p),
    path('M10 8L12.5 5.5'),
    path('M3 17C3 14.5 7 13 12 13S21 14.5 21 17S17 21.5 12 21.5S3 19.5 3 17Z'),
    path('M7.5 17C7.5 16 9.5 15.5 12 15.5S16.5 16 16.5 17S14.5 18.75 12 18.75S7.5 18 7.5 17Z'),
  ],
  'powder-puff': () => [
    path(
      'M4 13.5C4 10.5 7.5 8.5 12 8.5S20 10.5 20 13.5C22 14.5 21.5 17.5 18.5 17.5C18 20 15 20.5 14 19C13 20.5 11 20.5 10 19C9 20.5 6 20 5.5 17.5C2.5 17.5 2 14.5 4 13.5Z',
    ),
    path('M8.5 8.9C8 2.5 16 2.5 15.5 8.9'),
    path('M4 13.5C7 15 17 15 20 13.5'),
  ],
  'blush-compact': (p) => [
    round(9, 15, 6.5, p),
    path('M9 18C7.5 17 6 15.8 6 14.25C6 12.5 8.25 12 9 13.5C9.75 12 12 12.5 12 14.25C12 15.8 10.5 17 9 18Z'),
    path('M14 10C12 7 13 3.5 16.5 3.5C18 5 19 6 20.5 7.5C20.5 11 17 12 14 10Z'),
    path('M18.5 5.5L21.5 2.5'),
  ],
  'highlighter-stick': (p) => [
    rect(4, 14, 8, 7, R(2, p, 3.5)),
    rect(5.5, 10, 5.5, 4, R(0.75, p, 2)),
    poly(
      [
        [6, 10],
        [6, 6],
        [10, 3],
        [10, 10],
      ],
      [0.75, 0.75, 0.75, 0.75],
      p,
    ),
    path('M16.5 3C16.9 5.5 18 6.6 20 7C18 7.4 16.9 8.5 16.5 11C16.1 8.5 15 7.4 13 7C15 6.6 16.1 5.5 16.5 3Z'),
  ],
  'beauty-sponge': () => [
    path(
      'M18.45 3.72C20.09 4.87 19.1 8.45 18.28 10.93C17.75 13 18.73 15.52 16.73 18.38C14.72 21.25 10.83 21.58 7.55 19.28S3.25 13.22 5.26 10.35C7.27 7.48 9.97 7.55 11.73 6.34C13.78 4.72 16.81 2.57 18.45 3.72Z',
    ),
    dot(10, 14.5),
    dot(13, 12.5),
    dot(12.5, 16.5),
  ],
  'fan-brush': (p) => [
    path(
      'M3 8.5C3.5 6 5 5.5 6.5 5C7 3.5 9 2.5 10.5 3.25C11.25 2.5 12.75 2.5 13.5 3.25C15 2.5 17 3.5 17.5 5C19 5.5 20.5 6 21 8.5L13.25 13H10.75Z',
    ),
    path('M12 9.5V6M8.75 10L7.5 8.5M15.25 10L16.5 8.5'),
    rect(10.5, 13, 3, 3, R(0.5, p, 1.5)),
    rect(11, 16, 2.5, 5.5, R(1.25, p, 1.25)),
  ],
  'kabuki-brush': (p) => [
    path('M5 11.5C3.5 6 7.5 2.5 12 2.5S20.5 6 19 11.5Z'),
    poly(
      [
        [5, 11.5],
        [19, 11.5],
        [16, 15],
        [8, 15],
      ],
      [0.75, 0.75, 0.75, 0.75],
      p,
    ),
    rect(8.5, 15, 7, 6.5, R(2.5, p, 3.25)),
    path('M9 8.5V6M12 8V5.5M15 8.5V6'),
  ],
  'eyeshadow-brush': (p) => [
    path('M7 2.5C9.5 3.5 10.25 6 9.5 8.5H4.5C3.75 6 4.5 3.5 7 2.5Z'),
    rect(5, 8.5, 4, 4.5, R(0.75, p, 2)),
    path('M7 13L7 21.5'),
    round(16.5, 7.5, 3.5, p),
    round(16.5, 16.5, 3.5, p),
  ],
  'eyebrow-pencil': (p) => [
    path('M2.5 8.5C6.5 3 13.5 1.5 21.5 5.5C15 5.5 8 6 2.5 8.5Z'),
    poly(
      [
        [2.5, 20.5],
        [6.5, 14.5],
        [18, 10],
        [20.5, 15],
        [9, 20],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M6.5 14.5L9 20'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'compact-powder': P(4, ['open'], lift([0, 1], [12, 7.5], 1)),
  'powder-puff': P(3, ['pat'], press(ALL, [12, 20.13], 1), on(1, [12, 6.5], pulse(1, { t: 0.3, w: 0.6, y: 0.8 }))),
  'blush-compact': P(
    4,
    ['sweep'],
    on([2, 3], [17.24, 6.76], wave(1, { n: 2, x: 1 })),
    on(1, [9, 15.31], pulse(1, { t: 0.4, w: 0.6, s: 0.1 })),
  ),
  'highlighter-stick': P(
    4,
    ['glint'],
    lift([1, 2], [8.25, 8.87], 1),
    on(3, [16.5, 7], pulse(1, { t: 0.3, w: 0.7, s: 0.25 })),
  ),
  'beauty-sponge': P(
    4,
    ['squish'],
    on(ALL, [11.78, 20.8], pulse(1, { t: 0, w: 0.8, v: -0.08, h: 0.05 })),
    on([1, 2, 3], [11.5, 14.5], pulse(1, { t: 0.3, w: 0.7, y: 0.8 })),
  ),
  'fan-brush': P(4, ['sweep'], swing(ALL, [12, 21.5], 10)),
  'kabuki-brush': P(4, ['buff'], swing(ALL, [12, 21.5], 10)),
  'eyeshadow-brush': P(
    5,
    ['dab'],
    on([0, 1, 2], [7, 12], pulse(1, { t: 0, w: 0.6, x: 1, y: 0.8 })),
    on(3, [16.5, 7.5], pulse(1, { t: 0.4, w: 0.5, s: 0.12 })),
  ),
  'eyebrow-pencil': P(
    3,
    ['draw'],
    on([1, 2], [11.65, 15.28], wave(1, { n: 2, x: 1 })),
    on(0, [2.5, 5.87], pulse(1, { t: 0.3, w: 0.7, s: 0.05 })),
  ),
}
