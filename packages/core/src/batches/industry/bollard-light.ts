// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, flicker, lift, P, type PoseSpec, pop, press, swing } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'bollard-light': 'industry',
  'solar-garden-light': 'industry',
  'inspection-lamp': 'industry',
  headlamp: 'industry',
  'tower-light': 'industry',
  'festoon-lights': 'industry',
  'distribution-board': 'industry',
  'surge-protector': 'industry',
  'din-rail': 'industry',
  'cable-trunking': 'industry',
}

export const recipes: Record<string, Recipe> = {
  'bollard-light': () => [
    path('M7.5 7.5c0-6 9-6 9 0z'),
    path('M9 7.5v14M15 7.5v14'),
    path('M9 12L15 12'),
    path('M5 21.5L19 21.5'),
    path('M6 9.5l-2 1M18 9.5l2 1'),
  ],
  'solar-garden-light': (p) => [
    poly(
      [
        [8, 3],
        [16, 3],
        [18, 6],
        [6, 6],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    rect(8, 6, 8, 7, R(1, p, 3.5)),
    path('M12 13L12 21.5'),
    path('M8 21.5L16 21.5'),
    path('M5 9.5H3.5M19 9.5h1.5'),
  ],
  'inspection-lamp': (p) => [
    path('M12 5V4a1.5 1.5 0 0 1 3 0'),
    rect(7.5, 5, 9, 9.5, R(4.5, p, 4.5)),
    path('M12 5v9.5M7.5 9.75h9'),
    rect(10, 14.5, 4, 5, R(1, p, 2)),
    path('M12 19.5c0 3 3 2 5 1.5'),
  ],
  headlamp: (p) => [
    rect(7, 10, 10, 10, R(2.5, p, 5)),
    round(12, 15, 2.5, p),
    path('M7 12.5L2.5 12.5M7 17.5L2.5 17.5M17 12.5L21.5 12.5M17 17.5L21.5 17.5'),
    path('M2.5 12.5L2.5 17.5'),
    path('M21.5 12.5L21.5 17.5'),
    path('M12 7L12 4.5M7.5 7L6 5M16.5 7L18 5'),
  ],
  'tower-light': (p) => [
    rect(8, 2.5, 8, 5, R(2.5, p, 2.5)),
    rect(8, 7.5, 8, 5, 0),
    rect(8, 12.5, 8, 5, 0),
    path('M12 17.5v4M7.5 21.5h9'),
    path('M5 5H3M19 5h2'),
  ],
  'festoon-lights': (p) => [
    path('M2.5 5.5C5.5 12.5 18.5 12.5 21.5 5.5'),
    round(6, 14.5, 2.5, p),
    round(12, 16.5, 2.5, p),
    round(18, 14.5, 2.5, p),
    path('M6 9.25L6 12M12 10.75L12 14M18 9.25L18 12'),
  ],
  'distribution-board': (p) => [
    rect(2.5, 4, 19, 16, R(2, p, 8)),
    rect(5.5, 8, 3, 8, R(0.5, p, 1.5)),
    rect(10.5, 8, 3, 8, R(0.5, p, 1.5)),
    rect(15.5, 8, 3, 8, R(0.5, p, 1.5)),
    path('M5.5 11h3M10.5 11h3M15.5 13h3'),
  ],
  'surge-protector': (p) => [
    rect(2.5, 12.5, 19, 8, R(2.5, p, 4)),
    round(7.5, 16.5, 1.5, p),
    round(16.5, 16.5, 1.5, p),
    path('M13.5 2.5L10 7L14 7L10.5 12.5'),
  ],
  'din-rail': () => [
    path('M2.5 19.5L5.5 19.5L5.5 14.5L12.5 14.5L12.5 19.5L15.5 19.5'),
    path('M8.5 10.5L11.5 5.5'),
    path('M11.5 5.5L18.5 5.5L18.5 10.5L21.5 10.5'),
    path('M2.5 19.5l6-9M5.5 14.5l6-9M12.5 14.5l6-9M15.5 19.5l6-9'),
  ],
  'cable-trunking': (p) => [
    pline(
      [
        [3.5, 9],
        [3.5, 21],
        [20.5, 21],
        [20.5, 9],
      ],
      [0, 2, 2, 0],
      p,
    ),
    pline(
      [
        [2.5, 6.5],
        [2.5, 3.5],
        [21.5, 3.5],
        [21.5, 6.5],
      ],
      [0, 1, 1, 0],
      p,
    ),
    round(9, 15.5, 2.5, p),
    round(15.5, 15.5, 2.5, p),
    path('M3.5 9H6M20.5 9H18'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'bollard-light': P(5, ['flicker'], flicker(0, [12, 7.5])),
  'solar-garden-light': P(5, ['rise'], lift(0, [12, 6], 1)),
  'inspection-lamp': P(5, ['sway'], swing(ALL, [12, 3], 8)),
  headlamp: P(6, ['flicker'], flicker(5, [12, 6])),
  'tower-light': P(5, ['flicker'], flicker(0, [12, 5])),
  'festoon-lights': P(5, ['sway'], swing(1, [6, 9.5], 8), swing(2, [12, 11], -8)),
  'distribution-board': P(5, ['press'], press(3, [17, 12], 1)),
  'surge-protector': P(4, ['zap'], pop(3, [12, 7], 0.15)),
  'din-rail': P(4, ['slide'], lift(ALL, [21.5, 12.5], 1)),
  'cable-trunking': P(5, ['lift'], lift(1, [12, 3.5], 1)),
}
