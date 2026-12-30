// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { lift, on, P, type PoseSpec, pulse, swing, wave } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'exhaust-fan': 'industry',
  'inline-duct-fan': 'industry',
  'centrifugal-blower': 'industry',
  'roof-cowl': 'industry',
  'turbine-vent': 'industry',
  'chimney-cap': 'industry',
  'flue-pipe': 'industry',
  'compressor-scroll': 'industry',
  'evaporator-coil': 'industry',
  'heat-exchanger': 'industry',
}

export const recipes: Record<string, Recipe> = {
  'exhaust-fan': (p) => [
    rect(3, 3, 18, 18, R(3, p, 9)),
    path('M12 12C9 10 9.5 6 12.5 6.5S14 10.5 12 12z'),
    path('M12 12c2-3 6-2.5 5.5.5S13.5 14 12 12z'),
    path('M12 12c3 2 2.5 6-.5 5.5S10 13.5 12 12z'),
    path('M12 12c-2 3-6 2.5-5.5-.5S10.5 10 12 12z'),
  ],
  'inline-duct-fan': (p) => [
    rect(7, 4.5, 10, 15, R(2.5, p, 5)),
    pline(
      [
        [7, 8],
        [2.5, 8],
        [2.5, 16],
        [7, 16],
      ],
      [0, 0.5, 0.5, 0],
      p,
    ),
    pline(
      [
        [17, 8],
        [21.5, 8],
        [21.5, 16],
        [17, 16],
      ],
      [0, 0.5, 0.5, 0],
      p,
    ),
    path('M12 12L12 8.5M12 12L15 13.75M12 12L9 13.75'),
  ],
  'centrifugal-blower': (p) => [
    path('M11.5 3.5L21 3.5L21 10.5L19.5 10.5C19.8 11.1 20 11.8 20 12.5A8.5 8.5 0 1 1 11.5 3.5Z'),
    round(11.5, 12, 3.5, p),
    dot(11.5, 12),
  ],
  'roof-cowl': () => [
    path('M5.5 8C5.5 1.5 18.5 1.5 18.5 8Z'),
    path('M9.5 8v3M14.5 8v3'),
    path('M8 11L16 11L16 16.22M8 11L8 19.35'),
    path('M2.5 21.5L21.5 14'),
  ],
  'turbine-vent': (p) => [
    path('M5 13.5C5 0.5 19 0.5 19 13.5Z'),
    path('M12 3.75C8.5 6.25 7.5 9.75 8.5 13.5M12 3.75C14 6.75 14.5 10.25 14.5 13.5'),
    path('M8 13.5L8 16.5M16 13.5L16 16.5'),
    rect(5, 16.5, 14, 4, R(1, p, 2)),
  ],
  'chimney-cap': (p) => [
    poly(
      [
        [3.5, 8],
        [12, 2.5],
        [20.5, 8],
      ],
      [1, 1, 1],
      p,
    ),
    path('M8 8v5M16 8v5'),
    rect(5, 13, 14, 3, R(0.5, p, 1.5)),
    path('M7 16L7 21.5L17 21.5L17 16'),
  ],
  'flue-pipe': (p) => [
    path('M7 7l5-4.5 5 4.5z'),
    path('M10 7v2M14 7v2'),
    rect(9, 9, 6, 12.5, R(0.5, p, 3)),
    path('M7.5 14h9M7.5 18h9'),
  ],
  'compressor-scroll': (p) => [
    round(12, 12, 9.5, p),
    path('M12 12A1.5 1.5 0 0 1 15 12A3 3 0 0 1 9 12A4.5 4.5 0 0 1 18 12A6 6 0 0 1 6 12'),
  ],
  'evaporator-coil': () => [
    path('M2.5 3.5L17.5 3.5C21.5 3.5 21.5 9.5 17.5 9.5L6.5 9.5C2.5 9.5 2.5 15.5 6.5 15.5L21.5 15.5'),
    path('M8 18.5L8 21M12 18.5L12 21M16 18.5L16 21'),
  ],
  'heat-exchanger': (p) => [round(12, 12, 8.5, p), path('M3.5 12L6.5 12L9.5 7.5L14.5 16.5L17.5 12L20.5 12')],
}

export const poses: Record<string, PoseSpec> = {
  'exhaust-fan': P(5, ['turn'], swing([1, 2, 3, 4], [12, 12], 45)),
  'inline-duct-fan': P(4, ['turn'], swing(3, [12, 12], 60)),
  'centrifugal-blower': P(3, ['turn'], swing([1, 2], [11.5, 12], 30), on(0, [12.01, 12], wave(1, { n: 2, x: 0.6 }))),
  'roof-cowl': P(4, ['lift'], lift(0, [12, 3.13], 1)),
  'turbine-vent': P(
    4,
    ['spin'],
    on(1, [11.32, 8.63], wave(1, { n: 2, x: 1.5 })),
    on(0, [12, 8.63], pulse(1, { t: 0, w: 0.6, y: -0.8 })),
  ),
  'chimney-cap': P(4, ['lift'], lift(0, [12, 2.69], 1.2)),
  'flue-pipe': P(4, ['lift'], lift(0, [12, 2.5], 1)),
  'compressor-scroll': P(2, ['turn'], swing(1, [12, 12], 40)),
  'evaporator-coil': P(2, ['drip'], lift(1, [12, 18.5], 1)),
  'heat-exchanger': P(
    2,
    ['flow'],
    on(1, [12, 12], wave(1, { n: 2, x: 1 })),
    on(0, [12, 12], pulse(1, { t: 0.2, w: 0.6, s: 0.04 })),
  ),
}
