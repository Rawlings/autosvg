// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { on, P, type PoseSpec, press, pulse, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'mine-cart': 'industry',
  'mine-headframe': 'industry',
  'drill-rig': 'industry',
  'bucket-wheel-excavator': 'industry',
}

export const recipes: Record<string, Recipe> = {
  'mine-cart': (p) => [
    poly(
      [
        [3, 8.5],
        [21, 8.5],
        [18.5, 16],
        [5.5, 16],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M5 8.5C5 6 7 5.5 8.5 6.5C9 3.5 13.5 3 14.5 6C16.5 4.5 19 6 19 8.5'),
    round(8, 18.5, 2, p),
    round(16, 18.5, 2, p),
  ],
  'mine-headframe': (p) => [
    round(12, 6, 3.5, p),
    dot(12, 6),
    path('M9.09 7.94L5 21.5'),
    path('M14.91 7.94L19 21.5'),
    path('M7.5 13L16.5 13L6 18L18 18'),
    path('M2.5 21.5L21.5 21.5'),
  ],
  'drill-rig': (p) => [
    rect(2.5, 17, 12, 4.5, R(2.25, p, 2.25)),
    rect(3.5, 11, 6.5, 6, R(1, p, 3)),
    rect(16, 2.5, 4.5, 15, R(1, p, 2.25)),
    path('M16 7.5L20.5 7.5'),
    path('M16 12.5L20.5 12.5'),
    path('M18.25 17.5L18.25 21.5'),
    path('M10 14L16 8.5'),
  ],
  'bucket-wheel-excavator': (p) => [
    poly(
      [
        [15, 4.5],
        [19.2, 3.5],
        [18.9, 6.75],
        [21.5, 10],
        [18.9, 11.25],
        [17.2, 15],
        [15, 13.5],
        [11, 14],
        [11.1, 11.25],
        [8.6, 8],
        [11.1, 6.75],
        [12.8, 3],
      ],
      [0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3],
      p,
    ),
    round(15, 9, 1.5, p),
    path('M13.81 9.91L7.5 14.5'),
    rect(3, 12.5, 4.5, 5, R(1, p, 2.25)),
    rect(2.5, 17.5, 14, 4, R(2, p, 2)),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'mine-cart': P(
    4,
    ['rattle'],
    rattle([0, 1, 2, 3], [12, 20.5], 1),
    on(1, [12, 6.24], pulse(1, { t: 0.2, w: 0.8, y: -0.8 })),
  ),
  'mine-headframe': P(
    6,
    ['swing'],
    swing(0, [12, 6], 20),
    on([2, 3, 4, 5], [12, 21.5], pulse(1, { t: 0.3, w: 0.7, s: 0.02 })),
  ),
  'drill-rig': P(7, ['press'], press([2, 3, 4, 5], [18.25, 2.5], 0.8)),
  'bucket-wheel-excavator': P(5, ['rattle'], swing([0, 1], [15, 9], 14)),
}
