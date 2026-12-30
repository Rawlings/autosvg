// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { flicker, lift, on, P, type PoseSpec, pop, press, pulse, swing } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'component-reel': 'industry',
  'wafer-carrier': 'industry',
  'cleanroom-suit': 'industry',
  'anti-static-bag': 'industry',
  'solder-paste-syringe': 'industry',
  'stencil-frame': 'industry',
  'bench-power-supply': 'industry',
  'function-generator': 'industry',
}

export const recipes: Record<string, Recipe> = {
  'component-reel': (p) => [
    round(10, 10, 7.5, p),
    round(10, 10, 2.5, p),
    path('M10 17.5L21.5 17.5'),
    path('M6 21.5L21.5 21.5'),
    path('M14.5 17.5L14.5 21.5M18 17.5L18 21.5'),
  ],
  'wafer-carrier': (p) => [
    poly(
      [
        [2.5, 12],
        [21.5, 12],
        [19.5, 21.5],
        [4.5, 21.5],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M8 15.5L8 18.5M12 15.5L12 18.5M16 15.5L16 18.5'),
    path('M5 12C5 8 7.5 2.5 12 2.5S19 8 19 12'),
    path('M9.5 12L9.5 3.1M14.5 12L14.5 3.1M6 7.5L18 7.5'),
  ],
  'cleanroom-suit': (p) => [
    path('M7 12L7 8C7 1 17 1 17 8L17 12L20 14.5L20 21.5L4 21.5L4 14.5Z'),
    rect(9, 6.5, 6, 6.5, R(3, p, 3)),
    path('M9 9.5L15 9.5'),
    path('M12 15.5L12 21.5'),
  ],
  'anti-static-bag': (p) => [
    path('M4 2.5L20 2.5L20 21.5L18 20L16 21.5L14 20L12 21.5L10 20L8 21.5L6 20L4 21.5Z'),
    path('M4 6.5L20 6.5'),
    rect(9.5, 10, 5, 6, R(0.5, p, 2.5)),
    path('M7 11.5L9.5 11.5M7 14.5L9.5 14.5M14.5 11.5L17 11.5M14.5 14.5L17 14.5'),
  ],
  'solder-paste-syringe': (p) => [
    poly(
      [
        [14.97, 4.78],
        [19.22, 9.03],
        [11.44, 16.8],
        [7.2, 12.56],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M17.1 6.9L19.22 4.78'),
    path('M17.45 3.01L20.99 6.55'),
    path('M8.26 13.62L10.38 15.74L7.55 17.16L6.84 16.45Z'),
    path('M13.91 3.72L20.28 10.09'),
    round(4.5, 19.5, 1.5, p),
  ],
  'stencil-frame': (p) => [
    rect(2.5, 3.5, 19, 17, R(2.5, p, 8.5)),
    rect(5.5, 6.5, 13, 11, R(1, p, 5.5)),
    path('M9.5 9.5L9.5 11M12 9.5L12 11M14.5 9.5L14.5 11M9.5 13L9.5 14.5M12 13L12 14.5M14.5 13L14.5 14.5'),
  ],
  'bench-power-supply': (p) => [
    rect(2.5, 4.5, 19, 15, R(2.5, p, 7.5)),
    rect(5.5, 7.5, 7.5, 4.5, R(1, p, 2.25)),
    round(17, 10, 2, p),
    dot(7, 15.5),
    dot(11, 15.5),
    path('M17 12L17 10'),
  ],
  'function-generator': (p) => [
    rect(2.5, 4.5, 19, 15, R(2.5, p, 7.5)),
    rect(5, 7.5, 10, 9, R(1.5, p, 4.5)),
    path('M7 12C7.8 9 9.2 9 10 12S12.2 15 13 12'),
    dot(18, 9.5),
    dot(18, 14.5),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'component-reel': P(
    5,
    ['roll'],
    on([0, 1], [10, 10], pulse(1, { t: 0, w: 0.6, r: 25 })),
    on(4, [16, 19.5], pulse(1, { t: 0.2, w: 0.6, x: 1 })),
  ),
  'wafer-carrier': P(4, ['lift'], lift([2, 3], [12, 7.25], -1)),
  'cleanroom-suit': P(4, ['pop'], pop([1, 2], [12, 9.75], 0.1)),
  'anti-static-bag': P(4, ['pop'], pop([2, 3], [12, 13], 0.12)),
  'solder-paste-syringe': P(6, ['drip'], lift(5, [4.5, 19.5], -1)),
  'stencil-frame': P(3, ['press'], press([1, 2], [12, 12], 1)),
  'bench-power-supply': P(6, ['swing'], swing(5, [17, 10], 120)),
  'function-generator': P(5, ['flicker'], flicker(2, [10, 12])),
}
