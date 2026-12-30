// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, flicker, lift, P, type PoseSpec, pop, rattle, swing } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'floating-roof-tank': 'energy',
  'oil-tanker': 'energy',
  'lng-carrier': 'energy',
  'tank-truck': 'energy',
  'rail-tank-car': 'energy',
  pipeline: 'energy',
  'pipeline-valve-wheel': 'energy',
  'pipeline-pig': 'energy',
  'compressor-station': 'energy',
  'metering-skid': 'energy',
}

export const recipes: Record<string, Recipe> = {
  'floating-roof-tank': (p) => [
    path('M3 4v14.5c0 1.4 1.1 2.5 2.5 2.5h13c1.4 0 2.5-1.1 2.5-2.5V4'),
    rect(6, 9, 12, 3.5, R(1, p, 1.75)),
    path('M6.5 17C7.7 16 8.9 16 10.1 17S12.5 18 13.8 17S16.2 16 17.5 17'),
    path('M12 9L12 6'),
    path('M9.5 6L14.5 6'),
  ],
  'oil-tanker': (p) => [
    path('M2.5 12.5L21.5 12.5L19 18L5 18Z'),
    poly(
      [
        [16, 12.5],
        [16, 6],
        [20, 6],
        [20, 12.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M3.5 9.5L13.5 9.5'),
    path('M6 9.5L6 12.5'),
    path('M11 9.5L11 12.5'),
  ],
  'lng-carrier': (p) => [
    path('M2.5 12.5L21.5 12.5L19 18L5 18Z'),
    path('M4 12.5A3 3.5 0 0 1 10 12.5'),
    path('M10 12.5A3 3.5 0 0 1 16 12.5'),
    rect(18, 6.5, 3, 6, R(1, p, 1.5)),
  ],
  'tank-truck': (p) => [
    rect(2.5, 6, 12, 8, R(4, p, 4)),
    path('M14.38 9L18 9L21.5 13L21.5 16.5L2.5 16.5L2.5 14'),
    round(7, 16.5, 2, p),
    round(17, 16.5, 2, p),
  ],
  'rail-tank-car': (p) => [
    rect(3, 6, 18, 10, R(5, p, 5)),
    pline(
      [
        [10, 6],
        [10, 4],
        [14, 4],
        [14, 6],
      ],
      [0, 1, 1, 0],
      p,
    ),
    path('M3 16L21 16'),
    round(6.5, 18.5, 2, p),
    round(17.5, 18.5, 2, p),
  ],
  pipeline: (p) => [
    rect(2.5, 7, 19, 6, R(1, p, 3)),
    rect(10, 5, 4, 10, R(1, p, 2)),
    path('M6 13L6 19'),
    path('M18 13L18 19'),
    path('M3 19L21 19'),
  ],
  'pipeline-valve-wheel': (p) => [
    round(12, 8, 5.5, p),
    round(12, 8, 1.5, p),
    path('M12 6.5L12 2.5M13.3 8.75L16.8 10.75M10.7 8.75L7.2 10.75'),
    path('M12 13.5L12 17'),
    rect(8, 17, 8, 4, R(1, p, 2)),
    path('M2.5 19L8 19'),
    path('M16 19L21.5 19'),
  ],
  'pipeline-pig': (p) => [
    path('M2.5 4L21.5 4'),
    path('M2.5 20L21.5 20'),
    rect(9, 9.5, 6, 5, R(1, p, 2.5)),
    rect(5.5, 7.5, 3.5, 9, R(1.5, p, 1.75)),
    rect(15, 7.5, 3.5, 9, R(1.5, p, 1.75)),
  ],
  'compressor-station': (p) => [
    round(9, 11, 6, p),
    round(9, 11, 2, p),
    path('M9 5L21.5 5'),
    path('M15 11L21.5 11'),
    path('M5.25 15.69L3.5 19'),
    path('M12.75 15.69L14.5 19'),
  ],
  'metering-skid': (p) => [
    path('M2.5 13L21.5 13'),
    round(12, 8, 4.5, p),
    path('M12 8L14 6'),
    path('M6 13L6 18'),
    path('M18 13L18 18'),
    rect(3, 18, 18, 3, R(1, p, 1.5)),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'floating-roof-tank': P(5, ['float'], lift([1, 3, 4], [12, 9.25], 1.5)),
  'oil-tanker': P(5, ['sail'], swing(ALL, [12, 18], 4)),
  'lng-carrier': P(4, ['sail'], swing(ALL, [12, 18], 4)),
  'tank-truck': P(4, ['drive'], lift(ALL, [12, 18.5], 1)),
  'rail-tank-car': P(5, ['roll'], rattle(ALL, [12, 20.5], 0.8)),
  pipeline: P(5, ['flow'], flicker(1, [12, 10])),
  'pipeline-valve-wheel': P(7, ['turn'], swing([0, 1, 2], [12, 8], 45)),
  'pipeline-pig': P(5, ['travel'], lift([2, 3, 4], [12, 12], 1)),
  'compressor-station': P(6, ['spin'], pop(1, [9, 11], 0.25)),
  'metering-skid': P(6, ['read'], swing(2, [12, 8], 60)),
}
