// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, press, rattle, swing } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'pneumatic-hammer': 'industry',
  'air-sander': 'industry',
  'cnc-machine': 'industry',
  'injection-molder': 'industry',
  extruder: 'industry',
  'blow-molder': 'industry',
  'stamping-press': 'industry',
  'robotic-arm-welder': 'industry',
  'gripper-claw': 'industry',
  'linear-actuator': 'industry',
}

export const recipes: Record<string, Recipe> = {
  'pneumatic-hammer': (p) => [
    rect(11.5, 4.5, 10, 6, R(2.5, p, 3)),
    poly(
      [
        [14.5, 10.5],
        [19.5, 10.5],
        [20.5, 20],
        [15.5, 20],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M14.77 13.02L12.5 14'),
    path('M11.5 7.5L4.5 7.5'),
    poly(
      [
        [4.5, 5.5],
        [2, 7.5],
        [4.5, 9.5],
      ],
      [0.5, 0.5, 0.5],
      p,
    ),
    path('M8 5L8 10'),
  ],
  'air-sander': (p) => [
    rect(2.5, 15.5, 16, 4, R(2, p, 2)),
    path('M5 15.5C5 10.5 7.2 7.5 11 7.5S17 10.5 17 15.5'),
    path('M5 5L17 5'),
    path('M11 5L11 7.5'),
    pline(
      [
        [16.5, 11.5],
        [19, 10],
        [21.5, 10],
      ],
      [0, 1, 0],
      p,
    ),
  ],
  'cnc-machine': (p) => [
    rect(2.5, 3.5, 19, 15, R(2, p, 7.5)),
    rect(5, 6, 9.5, 10, R(1, p, 4.75)),
    poly(
      [
        [8, 6],
        [11.5, 6],
        [11.5, 8.5],
        [9.75, 11.5],
        [8, 8.5],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M17 7.5L19 7.5'),
    path('M17 11L19 11'),
    path('M5 18.5v2.5M19 18.5v2.5'),
  ],
  'injection-molder': (p) => [
    rect(2.5, 9, 4, 9, R(1, p, 2)),
    rect(8, 9, 3, 9, R(0.75, p, 1.5)),
    rect(11, 11, 10.5, 5, R(1, p, 2.5)),
    poly(
      [
        [13.5, 3.5],
        [20.5, 3.5],
        [18, 8],
        [16, 8],
      ],
      [0.75, 0.75, 0.75, 0.75],
      p,
    ),
    path('M17 8L17 11'),
    path('M2.5 21L21.5 21'),
  ],
  extruder: (p) => [
    rect(2.5, 10, 14, 7, R(1.5, p, 3.5)),
    poly(
      [
        [3.5, 3],
        [11.5, 3],
        [9, 7.5],
        [6, 7.5],
      ],
      [0.75, 0.75, 0.75, 0.75],
      p,
    ),
    path('M7.5 7.5L7.5 10'),
    path('M7 10v7M11.5 10v7'),
    path('M16.5 13.5h5'),
    path('M5 17v4M14 17v4'),
  ],
  'blow-molder': (p) => [
    poly(
      [
        [10.5, 8],
        [13.5, 8],
        [13.5, 10.5],
        [16, 13],
        [16, 21],
        [8, 21],
        [8, 13],
        [10.5, 10.5],
      ],
      [1.25, 1.25, 1.25, 1.25, 1.25, 1.25, 1.25, 1.25],
      p,
    ),
    path('M12 2L12 8'),
    path('M10.5 3.5L13.5 3.5'),
    pline(
      [
        [6, 7],
        [3, 7],
        [3, 21],
        [6, 21],
      ],
      [0, 1.5, 1.5, 0],
      p,
    ),
    pline(
      [
        [18, 7],
        [21, 7],
        [21, 21],
        [18, 21],
      ],
      [0, 1.5, 1.5, 0],
      p,
    ),
  ],
  'stamping-press': (p) => [
    pline(
      [
        [4, 21],
        [4, 3],
        [20, 3],
        [20, 21],
      ],
      [0, 2, 2, 0],
      p,
    ),
    path('M12 3L12 8'),
    rect(8, 8, 8, 3.5, R(1, p, 1.75)),
    rect(7, 16.5, 10, 4.5, R(1, p, 2.25)),
    path('M2.5 21L21.5 21'),
  ],
  'robotic-arm-welder': (p) => [
    rect(2.5, 16.5, 9, 3.5, R(1, p, 1.75)),
    pline(
      [
        [7, 16.5],
        [4.5, 9.5],
        [12, 4],
        [16.25, 7.75],
      ],
      [0, 1, 1, 0],
      p,
    ),
    round(4.5, 9.5, 1.5, p),
    pline(
      [
        [15, 9],
        [17.5, 6.5],
        [19.5, 10.5],
      ],
      [0, 0.5, 0],
      p,
    ),
    path('M19.5 13.5L19.5 15.5M16.8 13L15.4 14.4M21.8 13L21.8 13'),
  ],
  'gripper-claw': (p) => [
    rect(9, 2.5, 6, 4, R(1, p, 2)),
    rect(5, 6.5, 14, 4.5, R(1.5, p, 2.25)),
    pline(
      [
        [7.5, 11],
        [4, 15],
        [4, 18],
        [8.5, 21.5],
      ],
      [0, 2, 2, 0],
      p,
    ),
    pline(
      [
        [16.5, 11],
        [20, 15],
        [20, 18],
        [15.5, 21.5],
      ],
      [0, 2, 2, 0],
      p,
    ),
  ],
  'linear-actuator': (p) => [
    round(4.4895923599143455, 18.510407640085653, 2, p),
    path('M5.9 17.1L9.09 13.91'),
    poly(
      [
        [7.32, 12.15],
        [14.39, 5.08],
        [17.92, 8.61],
        [10.85, 15.68],
      ],
      [1, 1, 1, 1],
      p,
    ),
    poly(
      [
        [13.68, 12.85],
        [17.92, 8.61],
        [21.46, 12.15],
        [17.22, 16.39],
      ],
      [1, 1, 1, 1],
      p,
    ),
    round(17.571067811865476, 5.428932188134525, 2, p),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'pneumatic-hammer': P(6, ['rattle'], rattle([0, 1, 2], [16.5, 12.25], 0.5), rattle([3, 4], [6.9, 7.5], 1.2)),
  'air-sander': P(5, ['rattle'], rattle(ALL, [12, 19.5], 1)),
  'cnc-machine': P(6, ['press'], press(2, [9.75, 6], 1)),
  'injection-molder': P(6, ['press'], press(0, [6.5, 13.5], 1)),
  extruder: P(6, ['press'], press(4, [16.5, 13.5], 1.2)),
  'blow-molder': P(5, ['press'], lift([1, 2], [12, 5], 1)),
  'stamping-press': P(5, ['press'], press([1, 2], [12, 3], 3)),
  'robotic-arm-welder': P(5, ['rattle'], rattle(4, [18.6, 14.25], 0.9)),
  'gripper-claw': P(4, ['press'], swing(2, [7.5, 11], -10), swing(3, [16.5, 11], 10)),
  'linear-actuator': P(5, ['press'], rattle([0, 1], [5.79, 17.21], 1.2)),
}
