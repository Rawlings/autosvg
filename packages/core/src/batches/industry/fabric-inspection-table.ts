// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { lift, P, type PoseSpec, press, rattle, stagger, swing } from '../../poses/dsl.ts'
import { path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'fabric-inspection-table': 'industry',
  'cutting-knife-machine': 'industry',
  'heat-press': 'industry',
  'button-press': 'industry',
  'bartack-machine': 'industry',
  'garment-rail': 'industry',
  'offset-press': 'industry',
  'screen-printing-press': 'industry',
  letterpress: 'industry',
}

export const recipes: Record<string, Recipe> = {
  'fabric-inspection-table': (p) => [
    round(14, 7.5, 4.5, p),
    path('M17.2 10.7L20.5 14'),
    path('M3 16.5L21 16.5'),
    path('M5.5 16.5L5.5 21.5M18.5 16.5L18.5 21.5'),
    path('M3 8C4.3 6.5 5.7 9.5 7 8M3 12C4.3 10.5 5.7 13.5 7 12'),
  ],
  'cutting-knife-machine': (p) => [
    rect(6, 3, 9, 6, R(2, p, 3)),
    rect(7, 9, 4, 9.5, R(0.5, p, 2)),
    path('M14 8.79L14 18.5'),
    poly(
      [
        [3, 18.5],
        [20.5, 18.5],
        [20.5, 21.5],
        [3, 21.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M15 4.5L18.5 4.5L18.5 10.5'),
  ],
  'heat-press': (p) => [
    rect(4, 16.5, 16, 4.5, R(1.5, p, 2.25)),
    poly(
      [
        [4.5, 12],
        [17, 5.5],
        [19, 9.5],
        [6.5, 16],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M18.5 8.5L18.5 16.5'),
    path('M9.07 9.63L6.06 4.11'),
    path('M4.5 5L8 3'),
  ],
  'button-press': (p) => [
    path('M5 21V9c0-2 1-3 3-3h7'),
    path('M15 6L15 12'),
    path('M15 6L21 3'),
    rect(12, 12, 6, 2.5, R(0.5, p, 1.25)),
    round(15, 19, 2, p),
    path('M3 21L20 21'),
  ],
  'bartack-machine': (p) => [
    poly(
      [
        [3, 3.5],
        [20.5, 3.5],
        [20.5, 11],
        [15.5, 11],
        [15.5, 8.5],
        [8.5, 8.5],
        [8.5, 17],
        [21.5, 17],
        [21.5, 20.5],
        [3, 20.5],
      ],
      [1.5, 1.5, 1.5, 1.5, 1.5, 1.5, 1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M18 11L18 13'),
    path('M13 15.5L14.5 14L16 15.5L17.5 14L19 15.5L20.5 14'),
  ],
  'garment-rail': () => [
    path('M2.5 21.5L2.5 3L21.5 3L21.5 21.5'),
    path('M8 3L8 7L5 9L6 12L7 11.5L7 18L11 18L11 11.5L12 12L13 9L10 7'),
    path('M16 3L16 7L13 9L13.5 11.5L14 11L14 20L18 20L18 11L18.5 11.5L19 9L17 7'),
  ],
  'offset-press': (p) => [
    round(8.5, 7.5, 4.5, p),
    round(15.5, 14, 4.5, p),
    round(17.5, 5.5, 2.5, p),
    path('M2.5 18.5L21.5 18.5'),
    path('M5 18.5L5 21.5M19 18.5L19 21.5'),
  ],
  'screen-printing-press': (p) => [
    path('M4 21L4 10.5'),
    rect(4, 9, 17, 3, R(1, p, 1.5)),
    poly(
      [
        [11, 3.5],
        [15, 3.5],
        [14, 9],
        [12, 9],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    rect(8, 15.5, 13, 3, R(1, p, 1.5)),
    path('M14.5 18.5L14.5 21M2.5 21L18 21'),
  ],
  letterpress: (p) => [
    path('M4 21.5L4 3.5L20 3.5L20 21.5'),
    path('M12 3.5L12 11.5'),
    path('M7 7.5L17 7.5'),
    rect(8, 11.5, 8, 2.5, R(0.5, p, 1.25)),
    path('M4 17.5L20 17.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'fabric-inspection-table': P(5, ['inspect'], rattle([0, 1], [15, 8.5], 1.2), ...stagger([4], { x: 1, y: 0 })),
  'cutting-knife-machine': P(5, ['cut'], rattle([0, 1, 2, 4], [12.25, 10.75], 0.8), lift(2, [14, 13.64], 1.2)),
  'heat-press': P(5, ['press'], swing([1, 3, 4], [18.5, 8.5], -8)),
  'button-press': P(6, ['press'], swing(2, [15, 6], 18), lift([1, 3], [15, 10.25], -1.5)),
  'bartack-machine': P(3, ['stitch'], press(1, [18, 12], 1.5)),
  'garment-rail': P(3, ['sway'], swing(1, [8, 3], 5), swing(2, [16, 3], -5)),
  'offset-press': P(5, ['roll'], swing(0, [8.5, 7.5], 40), swing(1, [15.5, 14], -40)),
  'screen-printing-press': P(5, ['print'], rattle(2, [13, 6.25], 1.5)),
  letterpress: P(5, ['press'], swing(2, [12, 7.5], -10), lift(3, [12, 12.75], -1.5)),
}
