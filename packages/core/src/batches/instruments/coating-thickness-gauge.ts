// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, press, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'coating-thickness-gauge': 'instruments',
  'moisture-meter': 'instruments',
  'viscosity-cup': 'instruments',
  hydrometer: 'instruments',
  manometer: 'instruments',
  'barometer-dial': 'instruments',
  dynamometer: 'instruments',
  'load-cell': 'instruments',
  'crane-scale': 'instruments',
  'platform-scale': 'instruments',
}

export const recipes: Record<string, Recipe> = {
  'coating-thickness-gauge': (p) => [
    rect(2.5, 3.5, 10, 15, R(2.5, p, 5)),
    rect(5, 6, 5, 4.5, R(1, p, 2.25)),
    dot(7.5, 14.5),
    path('M12.5 8.5C16 8.5 18 10 18 13'),
    rect(16, 13, 4, 8.5, R(1, p, 2)),
    path('M2.5 21.5L21.5 21.5'),
  ],
  'moisture-meter': (p) => [
    rect(6.5, 7, 11, 14.5, R(2.5, p, 5.5)),
    path('M9.5 7L9.5 2.5'),
    path('M14.5 7L14.5 2.5'),
    path('M12 11C13.5 12.8 14.5 14 14.5 15.3A2.5 2.5 0 0 1 9.5 15.3C9.5 14 10.5 12.8 12 11Z'),
  ],
  'viscosity-cup': (p) => [
    path('M5 6L19 6L19 11L13.5 16L10.5 16L5 11Z'),
    pline(
      [
        [5, 6],
        [5, 3],
        [19, 3],
        [19, 6],
      ],
      [0, 2, 2, 0],
      p,
    ),
    path('M12 18C13 19.1 13.5 19.8 13.5 20.3C13.5 21 12.8 21.5 12 21.5S10.5 21 10.5 20.3C10.5 19.8 11 19.1 12 18Z'),
  ],
  hydrometer: (p) => [
    pline(
      [
        [5.5, 6],
        [5.5, 21],
        [18.5, 21],
        [18.5, 6],
      ],
      [0, 2.5, 2.5, 0],
      p,
    ),
    path(
      'M10.75 2.5L13.25 2.5L13.25 12.3C14.45 12.9 15.25 14 15.25 15.4A3.25 3.25 0 0 1 8.75 15.4C8.75 14 9.55 12.9 10.75 12.3Z',
    ),
    path('M5.5 9.5L8 9.5'),
    path('M16 9.5L18.5 9.5'),
  ],
  manometer: () => [
    path('M5.5 3L5.5 14.5C5.5 18.1 8.4 21 12 21S18.5 18.1 18.5 14.5L18.5 3'),
    path('M9.5 3L9.5 14.5C9.5 15.9 10.6 17 12 17S14.5 15.9 14.5 14.5L14.5 3'),
    path('M5.5 13L9.5 13'),
    path('M14.5 8L18.5 8'),
  ],
  'barometer-dial': (p) => [
    round(12, 12, 9.5, p),
    round(12, 12, 7, p),
    path('M8 12C8 9.8 9.8 8 12 8s4 1.8 4 4'),
    path('M11 15L14.6 8.97'),
  ],
  dynamometer: (p) => [
    round(12, 4.5, 2, p),
    rect(8.5, 6.5, 7, 11, R(2, p, 3.5)),
    path('M8.5 10L12 10'),
    path('M8.5 13.5L12 13.5'),
    path('M12 17.5L12 19.5A1.75 1.75 0 0 0 15.5 19.5'),
  ],
  'load-cell': (p) => [
    poly(
      [
        [5, 5],
        [19, 5],
        [19, 13.5],
        [10, 13.5],
        [10, 16],
        [19, 16],
        [19, 19],
        [5, 19],
        [5, 10.5],
        [14, 10.5],
        [14, 8],
        [5, 8],
      ],
      [0.8, 0.8, 0.8, 0.8, 0.8, 0.8, 0.8, 0.8, 0.8, 0.8, 0.8, 0.8],
      p,
    ),
    round(12, 3.5, 1.5, p),
    round(12, 20.5, 1.5, p),
  ],
  'crane-scale': (p) => [
    path('M10 5.5L10 4.5C10 3.4 10.9 2.5 12 2.5S14 3.4 14 4.5L14 5.5'),
    rect(5.5, 5.5, 13, 9, R(2.5, p, 4.5)),
    path('M9 10L15 10'),
    path('M12 14.5L12 16.5C13.5 16.5 14.5 17.4 14.5 18.7C14.5 19.9 13.5 20.9 12.25 20.9S10 19.9 10 18.7'),
  ],
  'platform-scale': (p) => [
    rect(3, 17.5, 18, 3.5, R(1, p, 1.75)),
    path('M6 17.5L6 8'),
    rect(3, 3, 9, 5, R(1.5, p, 2.5)),
    rect(11, 10.5, 8.5, 7, R(1, p, 3.5)),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'coating-thickness-gauge': P(6, ['press'], press([3, 4], [16.25, 21.5], 1)),
  'moisture-meter': P(4, ['press'], lift(ALL, [12, 12], -1)),
  'viscosity-cup': P(3, ['drip'], lift(2, [12, 19.75], -1)),
  hydrometer: P(4, ['bob'], lift(1, [12, 10.57], 1)),
  manometer: P(4, ['rattle'], lift(2, [7.5, 13], 1), lift(3, [16.5, 8], -1)),
  'barometer-dial': P(4, ['swing'], swing(3, [12, 13.5], -40)),
  dynamometer: P(5, ['stretch'], lift(4, [13.75, 17.5], -1)),
  'load-cell': P(3, ['press'], press([0, 1], [12, 10.5], 1)),
  'crane-scale': P(4, ['swing'], swing(ALL, [12, 3], 8)),
  'platform-scale': P(4, ['drop'], press(3, [15.25, 17.5], 1)),
}
