// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, flicker, lift, P, type PoseSpec, press, rattle, swing } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'signal-lantern': 'transport',
  'signal-paddle': 'transport',
  pantograph: 'transport',
  'catenary-mast': 'transport',
  'third-rail': 'transport',
  'rail-spike': 'transport',
  'spike-maul': 'transport',
  viaduct: 'transport',
  'rail-bridge': 'transport',
}

export const recipes: Record<string, Recipe> = {
  'signal-lantern': (p) => [
    path('M8.5 7C8.5 1.5 15.5 1.5 15.5 7'),
    rect(6, 7, 12, 3, R(1, p, 1.5)),
    rect(7, 10, 10, 8.5, R(0.5, p, 4.25)),
    round(12, 14.5, 2, p),
    rect(5.5, 18.5, 13, 3, R(1, p, 1.5)),
  ],
  'signal-paddle': (p) => [round(12, 9, 6, p), round(12, 9, 2.5, p), rect(11, 15, 2.5, 6.5, R(1, p, 1.25))],
  pantograph: (p) => [
    path('M3 6C4 4 5 3.5 6.5 3.5H17.5C19 3.5 20 4 21 6'),
    pline(
      [
        [11, 3.5],
        [17, 10],
        [8, 18],
      ],
      [0, 1, 0],
      p,
    ),
    round(17, 10, 1, p),
    rect(4, 18, 13, 3.5, R(0.5, p, 1.75)),
  ],
  'catenary-mast': () => [
    path('M5 2.5L5 21.5'),
    path('M2.5 21.5L7.5 21.5'),
    path('M5 5L19 5'),
    path('M5 12L14 5'),
    path('M17 5L17 11'),
    path('M9 11L21.5 11'),
  ],
  'third-rail': () => [
    path('M5 3L2.5 21'),
    path('M9 3L11.5 21'),
    path('M3.9 11L10.1 11'),
    path('M3.1 17L10.9 17'),
    path('M15 13L17 21'),
    path('M19 2.5L15 7.5L17.5 7.5L16 11L20.5 6L18 6Z'),
  ],
  'rail-spike': (p) => [
    poly(
      [
        [7, 3.5],
        [17, 3.5],
        [17, 7],
        [13.5, 7],
        [13.5, 17],
        [12, 21.5],
        [10.5, 17],
        [10.5, 7],
        [7, 7],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
  ],
  'spike-maul': (p) => [
    rect(8, 3.5, 8, 6, R(1, p, 3)),
    rect(3.5, 5, 4.5, 3, R(1, p, 1.5)),
    rect(16, 5, 4.5, 3, R(1, p, 1.5)),
    rect(11, 9.5, 2.5, 11, R(1, p, 1.25)),
  ],
  viaduct: () => [
    path('M2.5 20.5V9H21.5V20.5H19V16C19 12.5 14 12.5 14 16V20.5H10V16C10 12.5 5 12.5 5 16V20.5z'),
    path('M2.5 4.5L21.5 4.5'),
    path('M6 4.5L6 9'),
    path('M12 4.5L12 9'),
    path('M18 4.5L18 9'),
  ],
  'rail-bridge': (p) => [
    poly(
      [
        [2.5, 14],
        [6.5, 5],
        [17.5, 5],
        [21.5, 14],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M6.61 5.16L9.5 14L12 5L14.5 14L17.39 5.16'),
    path('M6 14L6 19.5'),
    path('M18 14L18 19.5'),
    path('M2.5 19.5L21.5 19.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'signal-lantern': P(5, ['swing'], swing(ALL, [12, 3], 12)),
  'signal-paddle': P(3, ['swing'], swing(ALL, [12, 19], 18)),
  pantograph: P(4, ['lift'], lift([0, 1, 2], [12, 18], 1)),
  'catenary-mast': P(6, ['rattle'], rattle([4, 5], [15.25, 5], 0.8)),
  'third-rail': P(6, ['flicker'], flicker(5, [17.75, 6.75])),
  'rail-spike': P(1, ['press'], press(ALL, [12, 3.5], -1.2)),
  'spike-maul': P(4, ['swing'], swing(ALL, [12, 20], 8)),
  viaduct: P(5, ['lift'], lift([1, 2, 3, 4], [12, 9], 1)),
  'rail-bridge': P(5, ['press'], press([0, 1], [12, 14], 0.8)),
}
