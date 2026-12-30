// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, press, swing } from '../../poses/dsl.ts'
import { dot, path, pline, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'thermal-radiator-panel': 'space',
  'space-capsule-window': 'space',
  'hatch-wheel': 'space',
  'orbital-station-module': 'space',
  'inflatable-habitat': 'space',
  'airlock-chamber': 'space',
  'glovebox-station': 'space',
  'space-treadmill': 'space',
  'space-sleeping-bag': 'space',
}

export const recipes: Record<string, Recipe> = {
  'thermal-radiator-panel': (p) => [
    rect(9, 3, 12, 18, R(1.5, p, 6)),
    path('M9 7.5L21 7.5'),
    path('M9 12L21 12'),
    path('M9 16.5L21 16.5'),
    path('M3 4L3 20'),
    path('M3 12L9 12'),
  ],
  'space-capsule-window': (p) => [
    round(12, 12, 9.5, p),
    round(12, 12, 6, p),
    path('M8.5 11C8.8 9.5 10 8.3 11.5 8'),
    dot(12, 4.5),
    dot(12, 20),
    dot(4.5, 12),
  ],
  'hatch-wheel': (p) => [
    round(12, 12, 9.5, p),
    round(12, 12, 6.5, p),
    round(12, 12, 2, p),
    path('M12 5.5L12 10'),
    path('M17.63 15.25L13.73 13'),
    path('M6.37 15.25L10.27 13'),
  ],
  'orbital-station-module': (p) => [
    rect(9, 7, 6, 10, R(2, p, 3)),
    rect(2.5, 5, 3.5, 14, R(0.5, p, 1.75)),
    rect(18, 5, 3.5, 14, R(0.5, p, 1.75)),
    path('M6 12L9 12'),
    path('M15 12L18 12'),
    round(12, 12, 1, p),
  ],
  'inflatable-habitat': (p) => [
    path('M7 8c1-4 9-4 10 0v8c-1 4-9 4-10 0z'),
    rect(2.5, 8, 4.5, 8, R(1, p, 2.25)),
    rect(17, 8, 4.5, 8, R(1, p, 2.25)),
    path('M7 10c3 1 7 1 10 0'),
    path('M7 14c3 1 7 1 10 0'),
  ],
  'airlock-chamber': (p) => [
    rect(3, 3, 18, 18, R(3, p, 9)),
    rect(7, 6, 11, 15, R(5.5, p, 5.5)),
    round(12.5, 13, 2.5, p),
    path('M12.5 8.5L12.5 10.5'),
    path('M12.5 15.5L12.5 17.5'),
    path('M7 13L10 13'),
  ],
  'glovebox-station': (p) => [
    rect(2.5, 3, 19, 14, R(2, p, 7)),
    path('M6.5 17L6.5 12.5L5 11C5 10 6 9.5 7 10.5L7 9A2 2 0 0 1 11 9L11 17'),
    path('M17.5 17L17.5 12.5L19 11C19 10 18 9.5 17 10.5L17 9A2 2 0 0 0 13 9L13 17'),
    path('M5 17L5 21.5'),
    path('M19 17L19 21.5'),
  ],
  'space-treadmill': (p) => [
    round(13, 4.5, 2, p),
    pline(
      [
        [11.76, 8.74],
        [11, 12.5],
        [15, 14.5],
        [14.5, 18],
      ],
      [0, 1, 1, 0],
      p,
    ),
    pline(
      [
        [11.24, 12.38],
        [8, 15.5],
        [5.5, 14.5],
      ],
      [0, 1, 0],
      p,
    ),
    pline(
      [
        [8, 10.5],
        [11.5, 8.5],
        [15, 11],
      ],
      [0, 1, 0],
      p,
    ),
    rect(3, 19.5, 17, 2, R(1, p, 1)),
    path('M19.89 20.05L20.5 10'),
  ],
  'space-sleeping-bag': (p) => [
    path('M8 21.5C7 21.5 6 20.5 6 19.5L6 9C6 5 8.5 2.5 12 2.5S18 5 18 9L18 19.5C18 20.5 17 21.5 16 21.5Z'),
    round(12, 7.5, 2.5, p),
    path('M6 13L18 13'),
    path('M12 13L12 21.5'),
    path('M3 11L6 11'),
    path('M18 11L21 11'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'thermal-radiator-panel': P(6, ['swing'], swing([0, 1, 2, 3], [9, 12], 6)),
  'space-capsule-window': P(6, ['pop'], pop(ALL, [12, 12], 0.08)),
  'hatch-wheel': P(6, ['swing'], swing(ALL, [12, 12], 25)),
  'orbital-station-module': P(6, ['lift'], lift(ALL, [12, 12], 1)),
  'inflatable-habitat': P(5, ['pop'], pop(ALL, [12, 12], 0.08)),
  'airlock-chamber': P(6, ['press'], press([1, 2, 3, 4, 5], [12.5, 13.5], 1)),
  'glovebox-station': P(5, ['press'], press([1, 2], [12, 17], 1)),
  'space-treadmill': P(6, ['lift'], lift([0, 1, 2, 3], [10.25, 10.25], 1)),
  'space-sleeping-bag': P(6, ['swing'], swing(ALL, [12, 2.5], 5)),
}
