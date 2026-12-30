// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, press, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'highway-overpass': 'transport',
  interchange: 'transport',
  'tunnel-entrance': 'transport',
  'road-fork': 'transport',
  'traffic-mirror': 'transport',
  'weigh-station': 'transport',
  'car-dealership': 'transport',
  'auto-shop': 'transport',
  'bus-shelter': 'transport',
  'bus-terminal': 'transport',
}

export const recipes: Record<string, Recipe> = {
  'highway-overpass': (p) => [
    rect(2.5, 8, 19, 3.5, R(0.5, p, 1.75)),
    poly(
      [
        [8, 8],
        [8, 6],
        [10, 3.5],
        [14, 3.5],
        [16, 6],
        [16, 8],
      ],
      [1, 1, 1, 1, 1, 1],
      p,
    ),
    path('M5 11.5L5 21'),
    path('M19 11.5L19 21'),
    path('M10.5 14.5L9 21'),
    path('M13.5 14.5L15 21'),
  ],
  interchange: (p) => [
    path('M12 2.5L12 21.5'),
    path('M2.5 12L21.5 12'),
    round(9, 9, 3, p),
    round(15, 9, 3, p),
    round(9, 15, 3, p),
    round(15, 15, 3, p),
  ],
  'tunnel-entrance': () => [
    path('M3 20.5L3 12C3 7 7 3.5 12 3.5S21 7 21 12L21 20.5'),
    path('M7.5 20.5L7.5 13C7.5 10 9.5 8.5 12 8.5S16.5 10 16.5 13L16.5 20.5'),
    path('M3 20.5L21 20.5'),
    path('M12 14.5L12 17.5'),
  ],
  'road-fork': (p) => [
    pline(
      [
        [8, 21.5],
        [8, 13.5],
        [2.5, 6],
      ],
      [0, 2, 0],
      p,
    ),
    pline(
      [
        [16, 21.5],
        [16, 13.5],
        [21.5, 6],
      ],
      [0, 2, 0],
      p,
    ),
    pline(
      [
        [7.5, 3],
        [12, 9.5],
        [16.5, 3],
      ],
      [0, 1, 0],
      p,
    ),
    path('M12 15L12 19.5'),
  ],
  'traffic-mirror': (p) => [
    round(12, 10.5, 6, p),
    path('M3.5 9.5C4 4.5 8 2.5 12 2.5s8 2 8.5 7'),
    path('M9.5 11L12.5 8'),
    path('M12 16.5L12 21.5'),
    path('M8 21.5L16 21.5'),
  ],
  'weigh-station': (p) => [
    rect(4, 4, 11, 8, R(1, p, 4)),
    pline(
      [
        [15, 7],
        [19, 7],
        [21.5, 10],
        [21.5, 14],
        [20, 14],
      ],
      [0, 1, 1, 1, 0],
      p,
    ),
    round(7, 14, 2, p),
    round(18, 14, 2, p),
    path('M2.5 18L21.5 18'),
    pline(
      [
        [6, 18],
        [6, 21],
        [18, 21],
        [18, 18],
      ],
      [0, 0.5, 0.5, 0],
      p,
    ),
    path('M9 14L16 14'),
  ],
  'car-dealership': (p) => [
    pline(
      [
        [3, 21],
        [3, 9],
        [12, 3],
        [21, 9],
        [21, 21],
      ],
      [0, 1.5, 1.5, 1.5, 0],
      p,
    ),
    path('M3 21L21 21'),
    path('M7.5 15L9 11.5L15 11.5L16.5 15'),
    rect(6, 15, 12, 4, R(1, p, 2)),
    dot(9, 17),
    dot(15, 17),
  ],
  'auto-shop': (p) => [
    pline(
      [
        [3, 21],
        [3, 9],
        [12, 3],
        [21, 9],
        [21, 21],
      ],
      [0, 1.5, 1.5, 1.5, 0],
      p,
    ),
    path('M8.5 18.5L11.68 15.38'),
    path('M13 16C10.5 15.5 10 12.5 11.5 11C12.5 10 14 10 15 10.5L13 12.5L14.5 14L16.5 12C17.3 14.5 15.5 16.5 13 16Z'),
  ],
  'bus-shelter': (p) => [
    rect(2.5, 3.5, 19, 3.5, R(1.5, p, 1.75)),
    path('M4.5 7L4.5 21'),
    path('M19.5 7L19.5 21'),
    path('M8 15.5L16 15.5'),
    path('M9.5 15.5V19M14.5 15.5V19'),
    path('M8 11.5L16 11.5'),
  ],
  'bus-terminal': (p) => [
    pline(
      [
        [2.5, 7],
        [12, 2.5],
        [21.5, 7],
      ],
      [0, 1, 0],
      p,
    ),
    path('M2.5 21.5L21.5 21.5'),
    rect(6.5, 9, 11, 9, R(2, p, 4.5)),
    path('M6.5 13.5L17.5 13.5'),
    path('M9 18v2M15 18v2'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'highway-overpass': P(6, ['drive'], press(1, [12, 5.75], 0.8)),
  interchange: P(6, ['merge'], pop(ALL, [12, 12], 0.08)),
  'tunnel-entrance': P(4, ['enter'], press(3, [12, 17.5], 1)),
  'road-fork': P(4, ['choose'], lift([0, 1, 2, 3], [12, 12.25], 1)),
  'traffic-mirror': P(5, ['glint'], pop(2, [11, 9.5], 0.15)),
  'weigh-station': P(7, ['weigh'], press([0, 1, 2, 3, 6], [12.75, 16], 1)),
  'car-dealership': P(6, ['sell'], pop([2, 3, 4, 5], [12, 19], 0.1)),
  'auto-shop': P(3, ['repair'], swing([1, 2], [12.6, 14.34], 10)),
  'bus-shelter': P(6, ['wait'], press(0, [12, 3.5], 0.8)),
  'bus-terminal': P(5, ['arrive'], rattle([2, 3, 4], [12, 20], 0.8)),
}
