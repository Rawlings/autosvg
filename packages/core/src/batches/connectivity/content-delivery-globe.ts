// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { lift, P, type PoseSpec, pop, press, swing } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'content-delivery-globe': 'connectivity',
  'wall-jack': 'connectivity',
  'outdoor-antenna': 'connectivity',
  'sector-antenna': 'connectivity',
  'microwave-dish': 'connectivity',
  'submarine-cable': 'connectivity',
}

export const recipes: Record<string, Recipe> = {
  'content-delivery-globe': (p) => [
    round(12, 9, 6.5, p),
    path('M12 2.5c-4 3.5-4 9.5 0 13c4-3.5 4-9.5 0-13z'),
    path('M5.5 9L18.5 9'),
    pline(
      [
        [5, 21],
        [5, 18.5],
        [19, 18.5],
        [19, 21],
      ],
      [0, 1.5, 1.5, 0],
      p,
    ),
    path('M12 15.5L12 21'),
  ],
  'wall-jack': (p) => [
    rect(3.5, 3.5, 17, 17, R(3, p, 8.5)),
    poly(
      [
        [8, 8.5],
        [16, 8.5],
        [16, 14],
        [14, 14],
        [14, 16],
        [10, 16],
        [10, 14],
        [8, 14],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M10.5 11L10.5 8.5'),
    path('M13.5 11L13.5 8.5'),
  ],
  'outdoor-antenna': () => [
    path('M3 8L20 8'),
    path('M4.5 3.5L4.5 12.5'),
    path('M10 4.5L10 11.5'),
    path('M15 5L15 11'),
    path('M20 5.5L20 10.5'),
    path('M12.5 8L12.5 21'),
    path('M9 21L16 21'),
  ],
  'sector-antenna': (p) => [
    rect(11, 3, 5, 14, R(2.5, p, 2.5)),
    path('M20.5 3L20.5 21'),
    path('M16 6.5L20.5 6.5'),
    path('M16 13.5L20.5 13.5'),
    path('M8 7Q6 10 8 13M4.8 5.5Q1.8 10 4.8 14.5'),
  ],
  'microwave-dish': (p) => [
    path('M11 3.5c-7.5 0-7.5 11 0 11z'),
    pline(
      [
        [12, 21],
        [15.5, 3],
        [19, 21],
      ],
      [0, 1, 0],
      p,
    ),
    path('M11 9L14.3 9'),
    path('M13.3 14.5L17.7 14.5'),
  ],
  'submarine-cable': (p) => [
    path('M2.5 5q2.4-2.5 4.75 0t4.75 0t4.75 0t4.75 0'),
    path('M2.5 10q2.4-2.5 4.75 0t4.75 0t4.75 0t4.75 0'),
    path('M2.5 17.5L8 17.5'),
    rect(8, 15, 8, 5, R(2.5, p, 2.5)),
    path('M16 17.5L21.5 17.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'content-delivery-globe': P(5, ['pulse'], pop([3, 4], [12, 15.5], 0.1)),
  'wall-jack': P(4, ['click'], press([1, 2, 3], [12, 12.25], 1)),
  'outdoor-antenna': P(7, ['sway'], swing([0, 1, 2, 3, 4], [12.5, 8], 5)),
  'sector-antenna': P(5, ['pulse'], pop(4, [8, 10], 0.15)),
  'microwave-dish': P(4, ['sway'], swing(0, [14, 9], 5)),
  'submarine-cable': P(5, ['bob'], lift([0, 1], [12, 7.5], 0.9)),
}
