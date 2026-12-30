// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, on, P, type PoseSpec, pop, press, pulse, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'spoil-heap': 'industry',
  'brick-pallet': 'industry',
  'glass-pane-carrier': 'industry',
  'window-frame': 'industry',
  'door-frame': 'industry',
  lintel: 'industry',
  keystone: 'industry',
  archway: 'industry',
  'formwork-panel': 'industry',
  'shoring-prop': 'industry',
}

export const recipes: Record<string, Recipe> = {
  'spoil-heap': () => [
    path('M2.5 20.5C6 19 6.5 11 10 11s3.5 3 6 4.5 4 3.5 5.5 5z'),
    path('M13.63 13.02L18 4.5'),
    path('M16 3.5L20 5.5'),
    dot(8.5, 16.5),
    dot(14, 17.5),
  ],
  'brick-pallet': (p) => [
    rect(4, 3, 16, 12, R(1, p, 6)),
    path('M4 9L20 9'),
    path('M12 3L12 9'),
    path('M8 9L8 15'),
    path('M16 9L16 15'),
    poly(
      [
        [2.5, 17.5],
        [21.5, 17.5],
        [21.5, 20.5],
        [2.5, 20.5],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
  ],
  'glass-pane-carrier': (p) => [
    rect(4, 3, 16, 13, R(1, p, 6.5)),
    path('M8 11L12 7'),
    path('M11 13L15 9'),
    path('M2.5 18L21.5 18'),
    round(6.5, 20, 1.5, p),
    round(17.5, 20, 1.5, p),
  ],
  'window-frame': (p) => [
    rect(3.5, 3, 17, 16, R(1.5, p, 8)),
    rect(6.5, 6, 11, 10, R(0.5, p, 5)),
    path('M12 6L12 16'),
    path('M6.5 11L17.5 11'),
    path('M2.5 21L21.5 21'),
  ],
  'door-frame': (p) => [
    poly(
      [
        [3.5, 21],
        [3.5, 3],
        [20.5, 3],
        [20.5, 21],
        [16.5, 21],
        [16.5, 7],
        [7.5, 7],
        [7.5, 21],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M3.65 3.15L7.65 7.15'),
    path('M20.35 3.15L16.35 7.15'),
  ],
  lintel: (p) => [
    poly(
      [
        [2.5, 21.5],
        [2.5, 2.5],
        [21.5, 2.5],
        [21.5, 21.5],
        [17, 21.5],
        [17, 12.5],
        [7, 12.5],
        [7, 21.5],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    rect(4.5, 9, 15, 3.5, R(0.5, p, 1.75)),
    path('M2.5 6L21.5 6'),
    path('M9 2.5L9 6M15 2.5L15 6M12 6L12 9'),
  ],
  keystone: (p) => [
    poly(
      [
        [8, 3.5],
        [16, 3.5],
        [14, 13],
        [10, 13],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M8.6 6.2C5 7.5 2.5 11.5 2.5 16L2.5 20.5L7.5 20.5L7.5 16C7.5 14 8.7 12.3 9.78 11.93'),
    path('M15.4 6.2C19 7.5 21.5 11.5 21.5 16L21.5 20.5L16.5 20.5L16.5 16C16.5 14 15.3 12.3 14.22 11.93'),
  ],
  archway: () => [
    path('M3.5 21L3.5 11C3.5 6.3 7.3 2.5 12 2.5S20.5 6.3 20.5 11L20.5 21'),
    path('M8 21L8 11C8 8.8 9.8 7 12 7S16 8.8 16 11L16 21'),
    path('M6 5L9.2 8.2'),
    path('M18 5L14.8 8.2'),
    path('M3.5 21L20.5 21'),
  ],
  'formwork-panel': (p) => [
    rect(3, 3, 12, 18.5, R(1, p, 6)),
    path('M9 3L9 21.5M3 12L15 12'),
    dot(6, 7.5),
    dot(12, 16.5),
    path('M15 7L21 21.5'),
    path('M17 21.5L21 21.5'),
  ],
  'shoring-prop': (p) => [
    path('M4.5 2.5L16.5 2.5M4.5 21.5L16.5 21.5'),
    path('M9 2.5L9 10M12 2.5L12 10'),
    rect(6, 10, 9, 3.5, R(1, p, 1.75)),
    path('M8 13.5L8 21.5M13 13.5L13 21.5'),
    path('M15 11.5L19.5 8.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'spoil-heap': P(5, ['rattle'], swing([1, 2], [13, 13.5], 6)),
  'brick-pallet': P(6, ['pop'], pop(ALL, [12, 20.5], 0.08)),
  'glass-pane-carrier': P(6, ['rattle'], rattle(ALL, [12, 21.5], 0.8)),
  'window-frame': P(5, ['pop'], pop(ALL, [12, 12], 0.06)),
  'door-frame': P(3, ['pop'], pop(ALL, [12, 21], 0.08)),
  lintel: P(4, ['press'], press(1, [12, 10.75], 1)),
  keystone: P(
    3,
    ['press'],
    press(0, [12, 8.25], 1.2),
    on(1, [6.14, 20.5], pulse(1, { t: 0.4, w: 0.5, s: 0.04 })),
    on(2, [17.86, 20.5], pulse(1, { t: 0.4, w: 0.5, s: 0.04 })),
  ),
  archway: P(5, ['pop'], pop(ALL, [12, 21], 0.08)),
  'formwork-panel': P(6, ['lift'], lift(ALL, [12, 21.5], 1)),
  'shoring-prop': P(5, ['lift'], lift(1, [10.5, 6.25], 1)),
}
