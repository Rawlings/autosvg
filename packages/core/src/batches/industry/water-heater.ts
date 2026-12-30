// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, press, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'water-heater': 'industry',
  'septic-tank': 'industry',
  'grease-trap': 'industry',
  cistern: 'industry',
  bidet: 'industry',
  urinal: 'industry',
  'utility-sink': 'industry',
  'mop-sink': 'industry',
  'kitchen-faucet': 'industry',
  'inspection-chamber': 'industry',
}

export const recipes: Record<string, Recipe> = {
  'water-heater': (p) => [
    rect(5.5, 5, 13, 14, R(3, p, 6.5)),
    path('M9 5V2.5'),
    path('M15 5V2.5'),
    path('M12 8C13.5 10 14.5 11.4 14.5 12.9A2.5 2.5 0 0 1 9.5 12.9C9.5 11.4 10.5 10 12 8Z'),
    path('M8.5 19L8.5 21.5'),
    path('M15.5 19L15.5 21.5'),
  ],
  'septic-tank': (p) => [
    path('M2.5 4.5L21.5 4.5'),
    rect(4, 9, 16, 11, R(3, p, 5.5)),
    path('M9 4.5L9 9'),
    path('M15 4.5L15 9'),
    path('M4 14C5.3 13 6.7 13 8 14S10.7 15 12 14S14.7 13 16 14S18.7 15 20 14'),
  ],
  'grease-trap': (p) => [
    rect(5, 5, 14, 14, R(2, p, 7)),
    path('M2.5 9L5 9'),
    path('M19 9L21.5 9'),
    path('M10 5L10 14.5'),
    path('M14.5 19L14.5 9.5'),
  ],
  cistern: (p) => [
    rect(4, 4, 16, 3.5, R(1, p, 1.75)),
    pline(
      [
        [5.5, 7.5],
        [6.5, 17],
        [17.5, 17],
        [18.5, 7.5],
      ],
      [0, 2, 2, 0],
      p,
    ),
    path('M8 11L11 11'),
    path('M12 17L12 21'),
  ],
  bidet: (p) => [
    path('M3.5 11L20.5 11C20.5 14.5 17.5 16.3 14.5 16.5L15.5 20.5L8.5 20.5L9.5 16.5C6.5 16.3 3.5 14.5 3.5 11Z'),
    pline(
      [
        [18, 11],
        [18, 7],
        [15, 7],
      ],
      [0, 1, 0],
      p,
    ),
    path('M9 8L8 5'),
    path('M11 8L11 4'),
  ],
  urinal: () => [
    path('M6.5 5L17.5 5L17.5 12C17.5 16.5 15 19 12 19S6.5 16.5 6.5 12Z'),
    path('M9.5 9L9.5 12C9.5 14.5 10.5 15.5 12 15.5S14.5 14.5 14.5 12L14.5 9'),
    path('M12 5L12 2.5'),
    path('M12 19L12 21.5'),
  ],
  'utility-sink': (p) => [
    path('M3 10L21 10'),
    pline(
      [
        [4.5, 10],
        [5.5, 17],
        [18.5, 17],
        [19.5, 10],
      ],
      [0, 2, 2, 0],
      p,
    ),
    path('M7 17L7 21.5'),
    path('M17 17L17 21.5'),
    path('M12 10L12 5.5C12 2.5 16.5 2.5 16.5 5.5L16.5 6.5'),
  ],
  'mop-sink': (p) => [
    poly(
      [
        [3, 16],
        [21, 16],
        [19.5, 21],
        [4.5, 21],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M19 2.5L14.5 11'),
    path('M14.5 11L11 16M14.5 11L14.5 16M14.5 11L18 16'),
    path('M3 7L6.5 7C8 7 8.5 8 8.5 9.5'),
  ],
  'kitchen-faucet': (p) => [
    path('M7.5 21L7.5 8C7.5 2 16.5 2 16.5 8L16.5 11'),
    rect(15, 11, 3, 3.5, R(1, p, 1.5)),
    path('M7.5 16L11.5 13.5'),
    path('M3 21L21 21'),
    dot(16.5, 18),
  ],
  'inspection-chamber': (p) => [
    rect(6, 3, 12, 3, R(1, p, 1.5)),
    pline(
      [
        [8, 6],
        [8, 21],
        [16, 21],
        [16, 6],
      ],
      [0, 1.5, 1.5, 0],
      p,
    ),
    path('M8 10.5L11 10.5'),
    path('M8 14L11 14'),
    path('M2.5 17.5L8 17.5'),
    path('M16 17.5L21.5 17.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'water-heater': P(6, ['boil'], rattle(ALL, [12, 21.5], 0.8)),
  'septic-tank': P(5, ['slosh'], lift(4, [12, 14], 0.8)),
  'grease-trap': P(5, ['rattle'], rattle(ALL, [12, 19], 0.8)),
  cistern: P(4, ['flush'], swing(2, [8, 11], -25)),
  bidet: P(4, ['spray'], lift([2, 3], [9.5, 8], 1)),
  urinal: P(4, ['flush'], press(ALL, [12, 12], 0.8)),
  'utility-sink': P(5, ['drip'], press(4, [14.25, 10], 0.8)),
  'mop-sink': P(4, ['mop'], swing([1, 2], [19, 2.5], 8)),
  'kitchen-faucet': P(5, ['drip'], lift(4, [16.5, 18], 1.5)),
  'inspection-chamber': P(6, ['lift'], lift(0, [12, 4.5], 1.2)),
}
