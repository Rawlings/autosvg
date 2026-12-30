// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, flicker, on, P, type PoseSpec, pop, pulse, rattle } from '../../poses/dsl.ts'
import { path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'portable-power-station': 'energy',
  'heat-pipe-collector': 'energy',
  'anemometer-mast': 'energy',
  pyranometer: 'energy',
  'nuclear-reactor': 'energy',
  'coal-power-station': 'energy',
  'gas-turbine': 'energy',
  'aa-cell': 'energy',
  'coin-cell': 'energy',
  'pouch-cell': 'energy',
}

export const recipes: Record<string, Recipe> = {
  'portable-power-station': (p) => [
    rect(2.5, 7, 19, 13.5, R(2.5, p, 6.75)),
    path('M7 7V5.5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2V7'),
    rect(5.5, 10, 6.5, 4.5, R(1, p, 2.25)),
    round(17, 13, 2, p),
    path('M6 17.5h2M10 17.5h2'),
  ],
  'heat-pipe-collector': (p) => [
    rect(2.5, 3, 19, 4.5, R(1.5, p, 2.25)),
    rect(4, 7.5, 3.5, 13.5, R(1.75, p, 1.75)),
    rect(10.5, 7.5, 3.5, 13.5, R(1.75, p, 1.75)),
    rect(16.5, 7.5, 3.5, 13.5, R(1.75, p, 1.75)),
  ],
  'anemometer-mast': () => [
    path('M7.5 3.5c-3 0-3 5 0 5z'),
    path('M17.5 3.5c3 0 3 5 0 5z'),
    path('M7.5 6L17.5 6'),
    path('M12 6L12 21'),
    path('M5 21L12 12L19 21'),
  ],
  pyranometer: (p) => [
    path('M7 14c0-6.5 10-6.5 10 0'),
    rect(3, 14, 18, 4, R(1.5, p, 2)),
    path('M6.5 18v3M17.5 18v3'),
    path('M12 3v2.5M5 6l1.8 1.8M19 6l-1.8 1.8'),
    round(12, 11.5, 0.5, p),
  ],
  'nuclear-reactor': (p) => [
    path('M3.5 21V11.5C3.5 6.5 7.3 3 12 3s8.5 3.5 8.5 8.5V21z'),
    path(
      'M11.13 11.43L9.33 8.19C10.99 7.27 13.01 7.27 14.67 8.19L12.87 11.43C12.33 11.12 11.67 11.12 11.13 11.43zM13.80 13.03L17.50 13.10C17.47 14.99 16.46 16.74 14.83 17.71L12.93 14.54C13.46 14.22 13.79 13.65 13.80 13.03zM11.07 14.54L9.17 17.71C7.54 16.74 6.53 14.99 6.50 13.10L10.20 13.03C10.21 13.65 10.54 14.22 11.07 14.54z',
    ),
    round(12, 13, 0.5, p),
  ],
  'coal-power-station': (p) => [
    poly(
      [
        [2.5, 21],
        [3.5, 7],
        [7, 7],
        [8, 21],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    poly(
      [
        [8, 21],
        [8.8, 11],
        [11.7, 11],
        [12.5, 21],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    poly(
      [
        [12.5, 21],
        [15, 16.5],
        [17, 17.5],
        [18.5, 14.5],
        [21.5, 21],
      ],
      [1, 1, 1, 1, 1],
      p,
    ),
    path('M5 4c.5-2 3-2 4-.8s3.5 1 4-.7'),
  ],
  'gas-turbine': (p) => [
    poly(
      [
        [3, 4.5],
        [9, 8],
        [15, 8],
        [21, 4.5],
        [21, 19.5],
        [15, 16],
        [9, 16],
        [3, 19.5],
      ],
      [1, 1, 1, 1, 1, 1, 1, 1],
      p,
    ),
    path('M6 9v6M18 9v6'),
    round(12, 12, 2, p),
    path('M3 12L10 12'),
    path('M14 12L21 12'),
  ],
  'aa-cell': (p) => [
    rect(7.5, 5, 9, 16.5, R(2, p, 4.5)),
    rect(10, 2.5, 4, 2.5, R(0.5, p, 1.25)),
    path('M7.5 9L16.5 9'),
    path('M12 12v4M10 14h4'),
    path('M10.5 18.5L13.5 18.5'),
  ],
  'coin-cell': (p) => [round(12, 12, 9, p), round(12, 12, 6, p), path('M12 9.5v5M9.5 12h5')],
  'pouch-cell': (p) => [
    rect(4.5, 6.5, 15, 15, R(1, p, 7.5)),
    rect(7.5, 9.5, 9, 9, R(1, p, 4.5)),
    path('M7 6.5v-4h3.5v4'),
    path('M13.5 6.5v-4H17v4'),
    path('M10 14h4'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'portable-power-station': P(5, ['pop'], pop([2, 3], [12.25, 12.5], 0.12)),
  'heat-pipe-collector': P(4, ['rattle'], rattle(ALL, [12, 3], 0.8)),
  'anemometer-mast': P(
    5,
    ['turn'],
    on([0, 1, 2], [12, 6], pulse(1, { t: 0, w: 0.6, h: 0.4 }), pulse(1, { t: 0.4, w: 0.6, h: 0.25 })),
  ),
  pyranometer: P(5, ['flicker'], flicker(3, [12, 5.4])),
  'nuclear-reactor': P(3, ['flicker'], flicker(1, [12, 13])),
  'coal-power-station': P(
    4,
    ['flow'],
    on(3, [9, 3.19], pulse(1, { t: 0, w: 0.7, x: 1, y: -0.5 }), pulse(1, { t: 0.4, w: 0.6, x: 0.6 })),
  ),
  'gas-turbine': P(5, ['rattle'], rattle(ALL, [12, 12], 0.8)),
  'aa-cell': P(5, ['pop'], pop(3, [12, 14], 0.12)),
  'coin-cell': P(3, ['pop'], pop(ALL, [12, 12], 0.1)),
  'pouch-cell': P(5, ['pop'], pop([2, 3], [12, 6.5], 0.12)),
}
