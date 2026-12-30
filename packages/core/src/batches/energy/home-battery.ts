// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, flicker, on, P, type PoseSpec, pop, pulse, rattle, wave } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'home-battery': 'energy',
  'container-battery': 'energy',
  'flow-battery': 'energy',
  'flywheel-storage': 'energy',
  'pumped-storage': 'energy',
  'microgrid-house': 'energy',
  'charge-controller': 'energy',
  'solar-lantern': 'energy',
  'solar-charger': 'energy',
  'hand-crank-generator': 'energy',
}

export const recipes: Record<string, Recipe> = {
  'home-battery': (p) => [
    poly(
      [
        [3, 21],
        [3, 10.5],
        [12, 3],
        [21, 10.5],
        [21, 21],
      ],
      [1.5, 1.5, 1.5, 1.5, 1.5],
      p,
    ),
    rect(7, 12, 9, 5.5, R(1, p, 2.75)),
    path('M18 13.5L18 16'),
    path('M12 12L10.5 14.8L12.5 14.8L11 17.5'),
  ],
  'container-battery': (p) => [
    rect(2.5, 5, 19, 12, R(1.5, p, 6)),
    path('M6 8L6 14'),
    path('M18 8L18 14'),
    path('M13 7.5L9.5 11.5L13.5 11.5L10 15.5'),
    path('M4.5 17L4.5 19M19.5 17L19.5 19'),
  ],
  'flow-battery': (p) => [
    rect(2.5, 7.5, 5.5, 13, R(2.5, p, 2.75)),
    rect(16, 7.5, 5.5, 13, R(2.5, p, 2.75)),
    rect(10.5, 8.5, 3, 10, R(1, p, 1.5)),
    path('M5 7.5L5 4L12 4L12 8.5'),
    path('M19 7.5L19 4L12 4'),
    path('M8 16L10.5 16M13.5 16L16 16'),
  ],
  'flywheel-storage': (p) => [
    round(12, 12, 5, p),
    round(12, 12, 1.5, p),
    path('M3.5 12a8.5 8.5 0 0 1 12-7.75'),
    path('M20.5 12a8.5 8.5 0 0 1-12 7.75'),
    path('M13 2.5L15.5 4.25L13.65 7.28'),
    path('M11 21.5L8.5 19.75L10.35 16.72'),
  ],
  'pumped-storage': () => [
    path('M2.5 3.5v6h9v-6'),
    path('M12.5 14.5v6h9v-6'),
    path('M2.5 6c1.5 1 3-1 4.5 0s3 1 4.5 0'),
    path('M12.5 17c1.5 1 3-1 4.5 0s3 1 4.5 0'),
    path('M6 9.5V14l6.5 4'),
    path('M16.5 4v7M14 6.5L16.5 4 19 6.5'),
  ],
  'microgrid-house': (p) => [
    poly(
      [
        [2.5, 21],
        [2.5, 12],
        [8, 7],
        [13.5, 12],
        [13.5, 21],
      ],
      [1, 1, 1, 1, 1],
      p,
    ),
    path('M9 12L6.5 16L9.5 16L7 21'),
    path('M18.5 9L18.5 21'),
    path('M18.5 9V3.5M18.5 9l3 3M18.5 9l-3 3'),
    path('M5 21L21.5 21'),
  ],
  'charge-controller': (p) => [
    rect(3, 3.5, 18, 15, R(2, p, 7.5)),
    rect(7, 7, 10, 6, R(1, p, 3)),
    path('M11 10h2'),
    dot(7.5, 16),
    dot(16.5, 16),
    path('M7.5 18.5v3M12 18.5v3M16.5 18.5v3'),
  ],
  'solar-lantern': (p) => [
    poly(
      [
        [4.5, 8.5],
        [7.5, 3.5],
        [16.5, 3.5],
        [19.5, 8.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M12 3.5L12 8.5'),
    path('M8 8.5L8 17.5M16 8.5L16 17.5'),
    rect(6, 17.5, 12, 3.5, R(1, p, 1.75)),
    path('M12 11.5L12 14.5'),
    path('M2.5 13L5 13M19 13L21.5 13'),
  ],
  'solar-charger': (p) => [
    rect(2.5, 4, 11, 14, R(1.5, p, 5.5)),
    path('M8 4L8 18'),
    path('M2.5 11L13.5 11'),
    rect(15.5, 11.5, 6, 10, R(1.5, p, 3)),
    path('M8 18c0 1.3.7 2 2 2h5.5'),
    round(18.5, 5.5, 2.5, p),
  ],
  'hand-crank-generator': (p) => [
    rect(3, 7.5, 12, 12, R(2, p, 6)),
    path('M10.5 10L7.5 14L11 14L9 17.5'),
    pline(
      [
        [15, 13.5],
        [18, 13.5],
        [18, 4.5],
        [21, 4.5],
      ],
      [0, 1, 1, 0],
      p,
    ),
    round(18, 13.5, 0.5, p),
    path('M6 7.5L6 5L12 5L12 7.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'home-battery': P(4, ['pop'], pop([1, 2, 3], [12.5, 14.75], 0.12)),
  'container-battery': P(5, ['pop'], pop(3, [11.5, 11.5], 0.15)),
  'flow-battery': P(
    6,
    ['flow'],
    on(0, [5.25, 20.5], pulse(1, { t: 0, w: 0.6, s: 0.06 })),
    on(1, [18.75, 20.5], pulse(1, { t: 0.4, w: 0.6, s: 0.06 })),
  ),
  'flywheel-storage': P(
    6,
    ['turn'],
    on(ALL, [12, 12], pulse(1, { t: 0, w: 0.2, r: -12 }), pulse(1, { t: 0.2, w: 0.8, r: 50 })),
  ),
  'pumped-storage': P(
    6,
    ['flow'],
    on(5, [16.5, 7.5], wave(1, { n: 2, y: -1 })),
    on(2, [7, 6.23], wave(1, { n: 2, x: 0.5 })),
  ),
  'microgrid-house': P(
    5,
    ['turn'],
    on(3, [18.5, 9], pulse(1, { t: 0, w: 0.8, r: 60 })),
    on(1, [8, 16.5], pulse(1, { t: 0.3, w: 0.6, s: 0.1 })),
  ),
  'charge-controller': P(6, ['pop'], pop([1, 2], [12, 10], 0.12)),
  'solar-lantern': P(6, ['flicker'], flicker(4, [12, 13])),
  'solar-charger': P(6, ['pop'], pop(5, [18.5, 5.5], 0.12)),
  'hand-crank-generator': P(5, ['rattle'], rattle(ALL, [12, 19.5], 0.8)),
}
