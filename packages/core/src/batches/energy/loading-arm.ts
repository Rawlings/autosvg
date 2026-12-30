// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, flicker, lift, P, type PoseSpec, pop, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'loading-arm': 'energy',
  'fuel-dispenser-nozzle': 'energy',
  'gas-flare-boom': 'energy',
  'coiled-tubing-reel': 'energy',
  'wireline-truck': 'energy',
  'orifice-plate': 'energy',
  'pressure-transmitter': 'energy',
  'level-gauge-glass': 'energy',
  'sight-glass': 'energy',
}

export const recipes: Record<string, Recipe> = {
  'loading-arm': (p) => [
    path('M4.5 21L4.5 11'),
    path('M2.5 21L8.5 21'),
    pline(
      [
        [4.5, 11],
        [11, 4],
        [17, 4],
        [17, 11.5],
      ],
      [0, 2, 2, 0],
      p,
    ),
    round(4.5, 11, 2, p),
    path('M14.5 11.5L19.5 11.5'),
    rect(11, 15, 10.5, 6, R(3, p, 3)),
  ],
  'fuel-dispenser-nozzle': (p) => [
    poly(
      [
        [7.5, 4.5],
        [16.5, 4.5],
        [21, 8.5],
        [21, 12],
        [16.5, 12],
        [16.5, 9.5],
        [7.5, 9.5],
      ],
      [1, 1, 1, 1, 1, 1, 1],
      p,
    ),
    pline(
      [
        [7.5, 7],
        [5.5, 7],
        [3.5, 12],
      ],
      [0, 1, 0],
      p,
    ),
    path('M9.5 9.5L9.5 13C9.5 14.1 10.4 15 11.5 15L14.5 15C15.6 15 16.5 14.1 16.5 13L16.5 11.71'),
    path('M19 12L19 19.5'),
    path('M11.5 9.5L13.5 12'),
  ],
  'gas-flare-boom': (p) => [
    rect(3, 12, 3.5, 9.5, R(0.5, p, 1.75)),
    path('M6.5 13.5L16 10'),
    path('M6.5 20L16 10'),
    path('M6.5 13.5L10 16.3L11 11.8'),
    path('M16 10c-1.8-.6-1.8-3.5 1-7.5.2 2.5 3 3 3 5.3 0 2-2 3-4 2.2z'),
  ],
  'coiled-tubing-reel': (p) => [
    round(10, 11, 7.5, p),
    round(10, 11, 4, p),
    dot(10, 11),
    pline(
      [
        [17.5, 11],
        [21, 11],
        [21, 21],
      ],
      [0, 2, 0],
      p,
    ),
    path('M6.07 17.39L4 21'),
    path('M13.93 17.39L16 21'),
    path('M4 21L21 21'),
  ],
  'wireline-truck': (p) => [
    rect(2.5, 14, 10, 3.5, R(1, p, 1.75)),
    poly(
      [
        [12.5, 10.5],
        [17.5, 10.5],
        [21.5, 14],
        [21.5, 17.5],
        [12.5, 17.5],
      ],
      [1, 1, 1, 1, 1],
      p,
    ),
    round(6.5, 19.5, 2, p),
    round(17, 19.5, 2, p),
    round(7, 10, 4, p),
    dot(7, 10),
    pline(
      [
        [7, 6],
        [18, 3],
        [18, 8],
      ],
      [0, 1, 0],
      p,
    ),
  ],
  'orifice-plate': (p) => [
    round(12, 14, 7.5, p),
    round(12, 14, 2.5, p),
    pline(
      [
        [10, 6.8],
        [10, 2.5],
        [14, 2.5],
        [14, 6.8],
      ],
      [0, 1.5, 1.5, 0],
      p,
    ),
  ],
  'pressure-transmitter': (p) => [
    round(12, 8.5, 6, p),
    rect(8.5, 7, 7, 3.5, R(1, p, 1.75)),
    path('M12 14.5L12 17'),
    rect(8, 17, 8, 4, R(1, p, 2)),
  ],
  'level-gauge-glass': (p) => [
    rect(11.5, 5, 6, 14, R(1, p, 3)),
    rect(10, 2.5, 9, 2.5, R(1, p, 1.25)),
    rect(10, 19, 9, 2.5, R(1, p, 1.25)),
    path('M11.5 12L17.5 12'),
    path('M5 3.8L10 3.8'),
    path('M5 20.2L10 20.2'),
  ],
  'sight-glass': (p) => [
    round(12, 12, 5.5, p),
    rect(3, 7.5, 2.5, 9, R(1, p, 1.25)),
    rect(18.5, 7.5, 2.5, 9, R(1, p, 1.25)),
    path('M5.5 12L6.5 12'),
    path('M17.5 12L18.5 12'),
    path('M9.5 12.5c.8-.8 1.7-.8 2.5 0s1.7.8 2.5 0'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'loading-arm': P(6, ['lower'], swing([2, 3, 4], [4.5, 11], -8)),
  'fuel-dispenser-nozzle': P(5, ['pour'], swing(ALL, [3.5, 19.5], 6)),
  'gas-flare-boom': P(5, ['flare'], flicker(4, [16, 10])),
  'coiled-tubing-reel': P(7, ['spin'], swing([1, 2], [10, 11], 30)),
  'wireline-truck': P(7, ['reel'], pop([4, 5], [7, 10], 0.1)),
  'orifice-plate': P(3, ['seat'], lift(ALL, [12, 21.5], 1)),
  'pressure-transmitter': P(4, ['send'], pop(1, [12, 8.5], 0.15)),
  'level-gauge-glass': P(6, ['fill'], lift(3, [14.5, 12], 2.5)),
  'sight-glass': P(6, ['flow'], flicker(5, [12, 12.5])),
}
