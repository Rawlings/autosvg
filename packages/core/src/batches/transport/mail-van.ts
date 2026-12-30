// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, press, rattle, swing } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'mail-van': 'transport',
  'helicopter-sling': 'transport',
  'parachute-drop': 'transport',
  'shipping-pallet-wrapped': 'transport',
  'bubble-wrap': 'transport',
  'box-cutter': 'transport',
  'cardboard-tube': 'transport',
  'wooden-barrel': 'transport',
  'drum-dolly': 'transport',
  'gas-bottle-cage': 'transport',
}

export const recipes: Record<string, Recipe> = {
  'mail-van': (p) => [
    pline(
      [
        [4.5, 16.5],
        [2.5, 16.5],
        [2.5, 5],
        [15, 5],
        [18.5, 10],
        [21.5, 11],
        [21.5, 16.5],
        [19.5, 16.5],
      ],
      [0, 1.5, 1.5, 1.5, 1.5, 1.5, 1.5, 0],
      p,
    ),
    path('M9.5 16.5L14.5 16.5'),
    round(7, 17, 2.5, p),
    round(17, 17, 2.5, p),
    rect(5, 7.5, 8, 5.5, R(1, p, 2.75)),
    pline(
      [
        [5.29, 7.79],
        [9, 10.5],
        [12.71, 7.79],
      ],
      [0, 0.5, 0],
      p,
    ),
  ],
  'helicopter-sling': (p) => [
    path('M4 3.5h16M12.5 3.5V6'),
    path('M9 8.8C9 7.2 10.4 6 12.3 6h1c2.4 0 4.2 1.4 4.2 3.1s-1.4 2.4-3.2 2.4h-2.8C10 11.5 9 10.2 9 8.8z'),
    path('M9 8.5H3.5M3.5 6v5'),
    path('M8.44 15.94L12.5 11.5L16.56 15.94'),
    rect(8, 15.5, 9, 5.5, R(1.5, p, 2.75)),
  ],
  'parachute-drop': (p) => [
    path('M3 10c0-4 4-7 9-7s9 3 9 7c-1.5-1.3-4.5-1.3-6 0-1.5-1.3-4.5-1.3-6 0-1.5-1.3-4.5-1.3-6 0z'),
    path('M3 10L9.17 15.75'),
    path('M21 10L14.83 15.75'),
    path('M12 9.02L12 15.5'),
    rect(8.5, 15.5, 7, 5.5, R(1.5, p, 2.75)),
  ],
  'shipping-pallet-wrapped': (p) => [
    rect(5, 3, 14, 15, R(2.5, p, 7)),
    path('M5 9.5L19 6'),
    path('M5 15L19 11.5'),
    path('M3 18L21 18'),
    path('M4.5 18v3M12 18v3M19.5 18v3'),
  ],
  'bubble-wrap': (p) => [
    poly(
      [
        [3, 3],
        [21, 3],
        [21, 15],
        [15, 21],
        [3, 21],
      ],
      [2, 2, 2, 2, 2],
      p,
    ),
    pline(
      [
        [20.85, 15],
        [15, 15],
        [15, 20.85],
      ],
      [0, 1.5, 0],
      p,
    ),
    round(8, 8, 2.5, p),
    round(16, 8, 2.5, p),
    round(8, 16, 2.5, p),
  ],
  'box-cutter': (p) => [
    poly(
      [
        [3.16, 15.6],
        [12.35, 6.4],
        [16.6, 10.65],
        [7.4, 19.84],
      ],
      [2, 2, 2, 2],
      p,
    ),
    path('M12.99 7.33L15.54 4.64L20.49 5.34L15.67 10.01'),
    pline(
      [
        [5.64, 13.12],
        [4.22, 11.71],
        [7.05, 8.88],
        [8.46, 10.29],
      ],
      [0, 0.5, 0.5, 0],
      p,
    ),
  ],
  'cardboard-tube': () => [
    path(
      'M13.06 5.28C12.07 6.27 12.57 8.32 14.12 9.88S17.73 11.93 18.72 10.94S19.21 7.9 17.66 6.34S14.05 4.29 13.06 5.28Z',
    ),
    path('M13.06 5.28L4.58 13.77C3.59 14.76 4.08 16.81 5.64 18.36S9.24 20.41 10.23 19.42L18.72 10.94'),
    path('M6.34 12C7.33 11.01 9.38 11.51 10.94 13.06S12.99 16.67 12 17.66'),
  ],
  'wooden-barrel': () => [
    path('M7.5 3h9c2.2 2.6 3 5.6 3 9s-.8 6.4-3 9h-9c-2.2-2.6-3-5.6-3-9s.8-6.4 3-9z'),
    path('M5.09 7.5L18.91 7.5'),
    path('M5.09 16.5L18.91 16.5'),
    path('M10 7.5c-.8 3-.8 6 0 9'),
    path('M14 7.5c.8 3 .8 6 0 9'),
  ],
  'drum-dolly': (p) => [
    rect(6.5, 2.5, 11, 12.5, R(2, p, 5.5)),
    path('M6.5 6.5L17.5 6.5'),
    path('M6.5 11L17.5 11'),
    pline(
      [
        [3.5, 14.5],
        [3.5, 17.5],
        [20.5, 17.5],
        [20.5, 14.5],
      ],
      [0, 1, 1, 0],
      p,
    ),
    round(7, 20, 1.5, p),
    round(17, 20, 1.5, p),
  ],
  'gas-bottle-cage': (p) => [
    rect(3, 3, 18, 18, R(2, p, 9)),
    path('M6.5 21V11c0-1.6 1.1-2.8 2.2-2.8s2.3 1.2 2.3 2.8v10M8.8 8.2V6'),
    path('M13 21V11c0-1.6 1.1-2.8 2.2-2.8s2.3 1.2 2.3 2.8v10M15.2 8.2V6'),
    path('M3 15L21 15'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'mail-van': P(6, ['rattle'], rattle(ALL, [12, 19.5], 0.8)),
  'helicopter-sling': P(5, ['swing'], swing([3, 4], [12.5, 11.5], 6)),
  'parachute-drop': P(5, ['swing'], swing(ALL, [12, 3], 6)),
  'shipping-pallet-wrapped': P(5, ['press'], press(ALL, [12, 21], 0.8)),
  'bubble-wrap': P(5, ['pop'], pop(2, [8, 8], 0.2)),
  'box-cutter': P(3, ['press'], lift(1, [16.74, 7.32], 1)),
  'cardboard-tube': P(3, ['rattle'], rattle(ALL, [11.65, 12.35], 0.8)),
  'wooden-barrel': P(5, ['rattle'], swing(ALL, [12, 21], 6)),
  'drum-dolly': P(6, ['rattle'], rattle(ALL, [12, 21.5], 0.8)),
  'gas-bottle-cage': P(4, ['rattle'], rattle([1, 2], [12, 21], 0.8)),
}
