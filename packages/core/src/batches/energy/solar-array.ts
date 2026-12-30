// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, flicker, P, type PoseSpec, pop, swing } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'solar-array': 'energy',
  'solar-tracker': 'energy',
  'rooftop-solar': 'energy',
  'solar-inverter': 'energy',
  'solar-water-heater': 'energy',
  'solar-cell': 'energy',
  heliostat: 'energy',
  'solar-tower': 'energy',
}

export const recipes: Record<string, Recipe> = {
  'solar-array': (p) => [
    poly(
      [
        [6, 3.5],
        [21.5, 3.5],
        [18, 10],
        [2.5, 10],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    poly(
      [
        [6, 13],
        [21.5, 13],
        [18, 19.5],
        [2.5, 19.5],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M11.2 3.5L7.7 10M16.3 3.5L12.8 10'),
    path('M11.2 13l-3.5 6.5M16.3 13l-3.5 6.5'),
  ],
  'solar-tracker': (p) => [
    poly(
      [
        [2.5, 11.5],
        [15, 3],
        [18.5, 8],
        [6, 16.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M8.75 7.25L12.25 12.25'),
    path('M11 13L11 21'),
    path('M7 21L15 21'),
    path('M20.5 12c0 3.5-1.5 5.5-4.5 6.5M18.5 19.5l-2.5-1 1-2.5'),
  ],
  'rooftop-solar': (p) => [
    poly(
      [
        [2.5, 13],
        [7, 3.5],
        [17, 3.5],
        [21.5, 13],
      ],
      [1, 1, 1, 1],
      p,
    ),
    poly(
      [
        [8.5, 6],
        [15.5, 6],
        [17, 10.5],
        [7, 10.5],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M12 6L12 10.5'),
    pline(
      [
        [5, 13],
        [5, 20.5],
        [19, 20.5],
        [19, 13],
      ],
      [0, 1.5, 1.5, 0],
      p,
    ),
    path('M10 20.5V16h4v4.5'),
  ],
  'solar-inverter': (p) => [
    rect(5, 2.5, 14, 15.5, R(2, p, 7)),
    round(12, 8, 1.5, p),
    path('M12 3.8L12 6.5M7.3 8L9 8M15 8L16.7 8'),
    path('M8 13.5c1.3-2.5 2.7-2.5 4 0s2.7 2.5 4 0'),
    path('M9 18L9 21.5'),
    path('M15 18L15 21.5'),
  ],
  'solar-water-heater': (p) => [
    rect(4, 3, 16, 6, R(3, p, 3)),
    poly(
      [
        [6, 9],
        [18, 9],
        [21, 19],
        [3, 19],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M10 9L9 19'),
    path('M14 9L15 19'),
    path('M5 19v2.5M19 19v2.5'),
  ],
  'solar-cell': (p) => [
    poly(
      [
        [7, 3],
        [17, 3],
        [21, 7],
        [21, 17],
        [17, 21],
        [7, 21],
        [3, 17],
        [3, 7],
      ],
      [1, 1, 1, 1, 1, 1, 1, 1],
      p,
    ),
    path('M9 3L9 21'),
    path('M15 3L15 21'),
  ],
  heliostat: (p) => [
    round(6, 5.5, 2.5, p),
    path('M8.5 8L11 13L19.5 4'),
    path('M15.5 4L20 4L20 8.5'),
    poly(
      [
        [3, 16],
        [18, 11],
        [19, 14],
        [4, 19],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M11.5 16.5L11.5 21'),
    path('M8 21L15 21'),
  ],
  'solar-tower': (p) => [
    poly(
      [
        [9.5, 21],
        [11, 10],
        [13, 10],
        [14.5, 21],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    rect(9.5, 5, 5, 5, R(1.5, p, 2.5)),
    path('M4.5 7.5H7M17 7.5h2.5M6 3l2 1.5M18 3l-2 1.5'),
    path('M2.5 17.5l5-2.5M5 16.25V21M21.5 17.5l-5-2.5M19 16.25V21'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'solar-array': P(4, ['pop'], pop([0, 2], [12, 6.75], 0.1)),
  'solar-tracker': P(5, ['swing'], swing([0, 1], [11, 13], 8)),
  'rooftop-solar': P(5, ['pop'], pop([1, 2], [12, 8.25], 0.12)),
  'solar-inverter': P(6, ['pop'], pop(3, [12, 13.5], 0.12)),
  'solar-water-heater': P(5, ['pop'], pop(0, [12, 9], 0.1)),
  'solar-cell': P(3, ['pop'], pop(ALL, [12, 12], 0.1)),
  heliostat: P(6, ['swing'], swing(3, [11.5, 15], 8)),
  'solar-tower': P(4, ['flicker'], flicker(2, [12, 7.5])),
}
