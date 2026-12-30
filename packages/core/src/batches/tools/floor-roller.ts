// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, on, P, type PoseSpec, press, pulse, rattle, wave } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'floor-roller': 'tools',
  'upholstery-tack-lifter': 'tools',
  'staple-gun': 'tools',
  'hot-glue-gun': 'tools',
  'cordless-driver': 'tools',
  'impact-driver': 'tools',
  'rotary-tool': 'tools',
  'oscillating-multi-tool': 'tools',
}

export const recipes: Record<string, Recipe> = {
  'floor-roller': (p) => [
    rect(2.5, 15, 15, 6.5, R(2, p, 3.25)),
    path('M7.5 15L7.5 21.5M12.5 15L12.5 21.5'),
    pline(
      [
        [4.5, 15],
        [10, 11],
        [15.5, 15],
      ],
      [0, 1, 0],
      p,
    ),
    path('M10 11.24L18.88 4.14'),
    path('M16.5 2L21.5 6.5'),
  ],
  'upholstery-tack-lifter': (p) => [
    poly(
      [
        [18.77, 0.99],
        [23.01, 5.23],
        [15.23, 13.01],
        [10.99, 8.77],
      ],
      [3, 3, 3, 3],
      p,
    ),
    path('M13.11 10.89L11.01 12.99'),
    pline(
      [
        [5, 13.5],
        [11.5, 12.5],
        [10.5, 19],
      ],
      [0, 1, 0],
      p,
    ),
    path('M5.5 17.5C5.5 15.2 9.5 15.2 9.5 17.5Z'),
    path('M7.5 17.5L7.5 21'),
    path('M2.5 21L21.5 21'),
  ],
  'staple-gun': (p) => [
    poly(
      [
        [3.5, 6.5],
        [10, 6.5],
        [12.5, 11],
        [20.5, 12],
        [20.5, 15.5],
        [3.5, 15.5],
      ],
      [1.5, 1.5, 1.5, 1.5, 1.5, 1.5],
      p,
    ),
    pline(
      [
        [6.5, 6.5],
        [6.5, 3],
        [20.5, 7.5],
      ],
      [0, 1, 0],
      p,
    ),
    pline(
      [
        [4.5, 21],
        [4.5, 18.5],
        [9.5, 18.5],
        [9.5, 21],
      ],
      [0, 0.5, 0.5, 0],
      p,
    ),
  ],
  'hot-glue-gun': () => [
    path('M6 4.5L16 4.5L19.5 7L19.5 9L16 11.5L13.5 11.5L15 20.5L10.5 20.5L9 11.5L6 11.5Z'),
    path('M6 8L2.5 8'),
    path('M19.5 8L21.5 8'),
    path('M20 12.5C20.8 13.5 21.5 14.3 21.5 15.2A1.5 1.5 0 0 1 18.5 15.2C18.5 14.3 19.2 13.5 20 12.5Z'),
  ],
  'cordless-driver': (p) => [
    poly(
      [
        [3, 3.5],
        [14, 3.5],
        [14, 10.5],
        [3, 10.5],
      ],
      [2, 2, 2, 2],
      p,
    ),
    poly(
      [
        [14, 5],
        [17, 5],
        [17, 9],
        [14, 9],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M17 7L21 7'),
    path('M5.5 10.5L5 16.5'),
    path('M10 10.5L9 16.5'),
    rect(3, 16.5, 8.5, 4.5, R(1.5, p, 2.25)),
  ],
  'impact-driver': (p) => [
    poly(
      [
        [3, 5],
        [12.5, 5],
        [12.5, 12],
        [3, 12],
      ],
      [2.5, 2.5, 2.5, 2.5],
      p,
    ),
    poly(
      [
        [12.5, 6.5],
        [16.5, 6.5],
        [16.5, 10.5],
        [12.5, 10.5],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M16.5 8.5L20 8.5'),
    path('M19 4.5L21 3M19 12.5L21 14'),
    path('M5.5 12L5.5 17.5L10 17.5L10.5 12'),
    rect(4, 17.5, 8, 4, R(1.5, p, 2)),
  ],
  'rotary-tool': (p) => [
    poly(
      [
        [11.29, 7.76],
        [16.24, 12.71],
        [7.4, 21.55],
        [2.45, 16.6],
      ],
      [3, 3, 3, 3],
      p,
    ),
    path('M8.82 13.06L6.7 15.18M10.94 15.18L8.82 17.3'),
    poly(
      [
        [12, 8.46],
        [15.54, 12],
        [16.6, 8.82],
        [15.18, 7.4],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M15.89 8.11L16.24 7.76'),
    round(18.010407640085653, 5.9895923599143455, 2.5, p),
    dot(18.01, 5.99),
  ],
  'oscillating-multi-tool': (p) => [
    rect(2.5, 4, 11.5, 6.5, R(3, p, 3.25)),
    path('M6 4L6 10.5'),
    poly(
      [
        [14, 5],
        [17, 5],
        [19.5, 7.5],
        [19.5, 12],
        [16, 12],
        [16, 9.5],
        [14, 9.5],
      ],
      [1, 1, 1, 1, 1, 1, 1],
      p,
    ),
    poly(
      [
        [16, 12],
        [19.5, 12],
        [22, 19],
        [20, 17.5],
        [18, 20],
        [15.5, 17.5],
        [13.5, 19],
      ],
      [0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3],
      p,
    ),
    path('M11 14.5C10 16 10 18 11 19.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'floor-roller': P(5, ['slide'], lift(ALL, [12, 11.75], -1)),
  'upholstery-tack-lifter': P(
    6,
    ['press'],
    on([0, 1, 2], [11.5, 12.5], pulse(1, { t: 0, w: 0.6, r: 8 })),
    on(3, [7.5, 17.5], pulse(1, { t: 0.2, w: 0.6, y: -1 })),
  ),
  'staple-gun': P(3, ['press'], press(1, [6.5, 3.37], 1)),
  'hot-glue-gun': P(4, ['drip'], lift(3, [20, 14.6], -1)),
  'cordless-driver': P(6, ['spin'], rattle([1, 2], [17.5, 7], 0.8)),
  'impact-driver': P(6, ['rattle'], rattle([1, 2], [16.25, 8.5], 0.9)),
  'rotary-tool': P(6, ['spin'], rattle([4, 5], [18.01, 5.99], 0.8)),
  'oscillating-multi-tool': P(
    5,
    ['rattle'],
    on(3, [17.75, 12], wave(1, { n: 3, t: 0, w: 0.8, r: 8 })),
    on(4, [10.63, 17], pulse(1, { t: 0.2, w: 0.6, x: -0.8 })),
  ),
}
