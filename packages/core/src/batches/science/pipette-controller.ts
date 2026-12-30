// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, press, rattle, swing } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'pipette-controller': 'science',
  'rotary-evaporator': 'science',
  'vacuum-manifold': 'science',
  'lab-robot-arm': 'science',
  'sample-rack': 'science',
  'barcode-vial': 'science',
  homogenizer: 'science',
  autosampler: 'science',
}

export const recipes: Record<string, Recipe> = {
  'pipette-controller': (p) => [
    poly(
      [
        [3.5, 3.5],
        [18, 3.5],
        [20.5, 6.5],
        [19, 10],
        [21, 19.5],
        [15.5, 19.5],
        [13.5, 10.5],
        [3.5, 10.5],
      ],
      [2, 2, 2, 2, 2, 2, 2, 2],
      p,
    ),
    pline(
      [
        [14.16, 13.5],
        [11, 13.5],
        [11, 16.5],
        [14.83, 16.5],
      ],
      [0, 1, 1, 0],
      p,
    ),
    rect(5, 10.5, 4, 3, R(0.5, p, 1.5)),
    path('M7 13.5L7 21.5'),
  ],
  'rotary-evaporator': (p) => [
    round(7, 15, 4, p),
    path('M9.8 12.2L14.5 7.5'),
    rect(14.5, 2.5, 5, 10, R(2.5, p, 2.5)),
    path('M17 12.5L17 21.5'),
    path('M12 21.5L21 21.5'),
    path('M2.5 17.5L11.5 17.5'),
  ],
  'vacuum-manifold': (p) => [
    rect(2.5, 6, 19, 4, R(2, p, 2)),
    path('M6 10v5M12 10v5M18 10v5'),
    path('M6 6L6 3.5M12 6L12 3.5M18 6L18 3.5'),
    path('M4.5 3.5L7.5 3.5M10.5 3.5L13.5 3.5M16.5 3.5L19.5 3.5'),
    rect(4, 15, 4, 6.5, R(2, p, 2)),
    rect(10, 15, 4, 6.5, R(2, p, 2)),
    rect(16, 15, 4, 6.5, R(2, p, 2)),
  ],
  'lab-robot-arm': (p) => [
    path('M3.5 20.5L12.5 20.5'),
    path('M6 20.5L6 19.5A2 2 0 0 1 10 19.5L10 20.5'),
    pline(
      [
        [8, 17.5],
        [5.5, 8.5],
        [14, 3.5],
        [18.5, 7],
      ],
      [0, 1, 1, 0],
      p,
    ),
    path('M16 10.5L16 7L21 7L21 10.5'),
    rect(17.5, 10.5, 2.5, 7, R(1.2, p, 1.25)),
  ],
  'sample-rack': () => [
    path('M5 3.5L8.5 3.5L8.5 18A1.75 1.75 0 0 1 5 18Z'),
    path('M10.25 3.5L13.75 3.5L13.75 18A1.75 1.75 0 0 1 10.25 18Z'),
    path('M15.5 3.5L19 3.5L19 18A1.75 1.75 0 0 1 15.5 18Z'),
    path('M2.5 11L21.5 11'),
    path('M2.5 21.5L21.5 21.5'),
  ],
  'barcode-vial': (p) => [
    rect(7, 2.5, 10, 4, R(1, p, 2)),
    path('M8.5 6.5L8.5 8.5L6 11L6 19.5A2 2 0 0 0 8 21.5L16 21.5A2 2 0 0 0 18 19.5L18 11L15.5 8.5L15.5 6.5'),
    path('M9 13L9 18M11.5 13L11.5 18M13 13L13 18M15.5 13L15.5 18'),
  ],
  homogenizer: (p) => [
    rect(8, 2.5, 8, 8, R(2, p, 4)),
    path('M12 10.5L12 17'),
    rect(10.5, 15.5, 3, 4, R(0.5, p, 1.5)),
    path('M6 13L6 19.5A2 2 0 0 0 8 21.5L16 21.5A2 2 0 0 0 18 19.5L18 13'),
    path('M12 5L12 7.5'),
  ],
  autosampler: (p) => [
    rect(2.5, 16, 19, 5.5, R(2.75, p, 2.75)),
    rect(7.5, 11.5, 3, 4.5, R(1, p, 1.5)),
    rect(12.5, 11.5, 3, 4.5, R(1, p, 1.5)),
    rect(17.5, 11.5, 3, 4.5, R(1, p, 1.5)),
    pline(
      [
        [3.5, 16.6],
        [3.5, 4.5],
        [12, 4.5],
      ],
      [0, 1, 0],
      p,
    ),
    rect(12, 2.5, 4, 4, R(1, p, 2)),
    path('M14 6.5L14 11.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'pipette-controller': P(4, ['press'], press(1, [14.83, 15], 0.9)),
  'rotary-evaporator': P(6, ['spin'], swing([0, 5], [7, 15], 12)),
  'vacuum-manifold': P(7, ['press'], press([2, 3], [12, 3.5], 0.9)),
  'lab-robot-arm': P(5, ['swing'], swing([2, 3, 4], [8, 18], 8)),
  'sample-rack': P(5, ['lift'], lift(1, [12, 11.63], 1.2)),
  'barcode-vial': P(3, ['rattle'], rattle(ALL, [12, 12], 0.8)),
  homogenizer: P(5, ['rattle'], rattle([0, 1, 2, 4], [12, 11], 0.8)),
  autosampler: P(7, ['press'], press([5, 6], [14, 2.5], 1)),
}
