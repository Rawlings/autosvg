// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, flicker, P, type PoseSpec, pop, swing } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'floor-box': 'industry',
  'meter-box': 'industry',
  'neon-tube': 'industry',
  'fluorescent-tube': 'industry',
  'halogen-bulb': 'industry',
  'filament-bulb': 'industry',
  'high-bay-light': 'industry',
  'flood-light': 'industry',
  'bulkhead-light': 'industry',
  'emergency-light': 'industry',
}

export const recipes: Record<string, Recipe> = {
  'floor-box': (p) => [
    poly(
      [
        [5, 13],
        [19, 13],
        [21.5, 21],
        [2.5, 21],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    pline(
      [
        [6.5, 13],
        [7.5, 3.5],
        [16.5, 3.5],
        [17.5, 13],
      ],
      [0, 2, 2, 0],
      p,
    ),
    round(9, 17, 1.5, p),
    round(15, 17, 1.5, p),
  ],
  'meter-box': (p) => [
    rect(4, 2.5, 16, 19, R(2.5, p, 8)),
    rect(7.5, 6, 9, 5.5, R(1, p, 2.75)),
    path('M10 8.75L14 8.75'),
    round(12, 16.5, 2, p),
  ],
  'neon-tube': () => [
    path('M4 18.5L4 8C4 4.5 9.5 4.5 9.5 8L9.5 16C9.5 19.5 15 19.5 15 16L15 5.5'),
    path('M4 18.5L4 21.5'),
    path('M15 5.5L15 2.5'),
    path('M18 9L20.5 8'),
    path('M18 13L20.5 13'),
  ],
  'fluorescent-tube': (p) => [
    rect(2.5, 5.5, 19, 6, R(2, p, 3)),
    path('M6.5 5.5L6.5 11.5'),
    path('M17.5 5.5L17.5 11.5'),
    path('M7 15.5L6 19'),
    path('M12 15.5L12 19.5'),
    path('M17 15.5L18 19'),
  ],
  'halogen-bulb': (p) => [
    path('M7.5 15L7.5 8C7.5 4.8 9.5 2.5 12 2.5S16.5 4.8 16.5 8L16.5 15Z'),
    path('M10 15L10 9.5C10 8 11 8 11 9.5S13 11 13 9.5S14 8 14 9.5L14 15'),
    rect(8.5, 15, 7, 3, R(0.5, p, 1.5)),
    path('M10 18L10 21.5'),
    path('M14 18L14 21.5'),
  ],
  'filament-bulb': (p) => [
    path('M9 16L9 14.5C9 13 5.5 12 5.5 8.5C5.5 5 8.4 2.5 12 2.5S18.5 5 18.5 8.5C18.5 12 15 13 15 14.5L15 16Z'),
    path('M10 16L9.5 8.5L11 10.5L12 8.5L13 10.5L14.5 8.5L14 16'),
    rect(9, 16, 6, 3.5, R(1, p, 1.75)),
    path('M10.5 21.5L13.5 21.5'),
  ],
  'high-bay-light': (p) => [
    path('M12 2.5L12 5.5'),
    rect(9, 5.5, 6, 4, R(1, p, 2)),
    path('M9.29 9.21C9 12 4 12 3.5 15.5L20.5 15.5C20 12 15 12 14.71 9.21'),
    path('M7 18L6 21'),
    path('M12 18L12 21.5'),
    path('M17 18L18 21'),
  ],
  'flood-light': (p) => [
    poly(
      [
        [3.5, 4.5],
        [16.5, 3],
        [16.5, 15],
        [3.5, 13.5],
      ],
      [2, 2, 2, 2],
      p,
    ),
    path('M10 14.25L10 19'),
    path('M5.5 21L14.5 21'),
    path('M19.5 5.5L21 4.5'),
    path('M19.5 9L21 9'),
    path('M19.5 12.5L21 13.5'),
  ],
  'bulkhead-light': (p) => [
    rect(2.5, 4.5, 19, 15, R(7.5, p, 7.5)),
    rect(6, 8, 12, 8, R(4, p, 4)),
    path('M10 8L10 16'),
    path('M14 8L14 16'),
  ],
  'emergency-light': (p) => [
    rect(3, 11, 18, 10, R(2.5, p, 5)),
    round(8, 16, 2.5, p),
    round(16, 16, 2.5, p),
    path('M12 3L12 7.5'),
    path('M5 5L7.5 8'),
    path('M19 5L16.5 8'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'floor-box': P(4, ['press'], swing(1, [12, 13], 6)),
  'meter-box': P(4, ['turn'], swing(3, [12, 16.5], 30)),
  'neon-tube': P(5, ['flicker'], flicker([3, 4], [18, 10.5])),
  'fluorescent-tube': P(6, ['flicker'], flicker([3, 4, 5], [12, 15.5])),
  'halogen-bulb': P(5, ['flicker'], flicker(1, [12, 15])),
  'filament-bulb': P(4, ['flicker'], flicker(1, [12, 16])),
  'high-bay-light': P(6, ['flicker'], flicker([3, 4, 5], [12, 18])),
  'flood-light': P(6, ['flicker'], flicker([3, 4, 5], [19.5, 9])),
  'bulkhead-light': P(4, ['flicker'], pop(ALL, [12, 12], 0.08)),
  'emergency-light': P(6, ['flicker'], flicker([3, 4, 5], [12, 8])),
}
