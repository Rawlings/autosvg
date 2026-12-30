// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, flicker, P, type PoseSpec, pop, press, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  weighbridge: 'instruments',
  'tachometer-handheld': 'instruments',
  'plumb-laser': 'instruments',
  'stud-finder': 'instruments',
  'cable-locator': 'instruments',
  'decibel-horn': 'instruments',
  'calibration-weight': 'instruments',
  'torque-screwdriver': 'instruments',
}

export const recipes: Record<string, Recipe> = {
  weighbridge: (p) => [
    rect(3.5, 3.5, 10.5, 9.5, R(1.5, p, 4.75)),
    path('M14 6.5L17.5 6.5L20.5 10L20.5 14.5L18.5 14.5'),
    round(7.5, 14.5, 2, p),
    round(16.5, 14.5, 2, p),
    pline(
      [
        [2.5, 21.5],
        [5.5, 19],
        [18.5, 19],
        [21.5, 21.5],
      ],
      [0, 1, 1, 0],
      p,
    ),
  ],
  'tachometer-handheld': (p) => [
    rect(2, 7, 7, 5, R(1.5, p, 2.5)),
    poly(
      [
        [3, 12],
        [7, 12],
        [6, 20],
        [2, 20],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M12 9.5L11 9.5'),
    path('M15 9.5L14 9.5'),
    path('M19.5 3.5C20.9 3.5 22 6.2 22 9.5S20.9 15.5 19.5 15.5S17 12.8 17 9.5S18.1 3.5 19.5 3.5Z'),
    path('M19.5 15.5L19.5 20'),
  ],
  'plumb-laser': (p) => [
    rect(5.5, 8, 13, 6.5, R(2, p, 3.25)),
    rect(8.5, 14.5, 7, 2.5, R(0.5, p, 1.25)),
    dot(12, 2.5),
    path('M12 5.5L12 4.5'),
    path('M12 19.5L12 19'),
    dot(12, 21.5),
  ],
  'stud-finder': (p) => [
    poly(
      [
        [5, 9],
        [19, 9],
        [19, 14],
        [16, 16],
        [16, 21.5],
        [8, 21.5],
        [8, 16],
        [5, 14],
      ],
      [2, 2, 2, 2, 2, 2, 2, 2],
      p,
    ),
    pline(
      [
        [9.5, 14],
        [12, 11.5],
        [14.5, 14],
      ],
      [0, 0.5, 0],
      p,
    ),
    path('M9 6C10.8 4.5 13.2 4.5 15 6'),
    path('M7 3c3-2 7-2 10 0'),
  ],
  'cable-locator': (p) => [
    pline(
      [
        [5, 3],
        [9, 3],
        [12.5, 11],
      ],
      [0, 1, 0],
      p,
    ),
    rect(9, 11, 9, 3.5, R(1.5, p, 1.75)),
    path('M3 17L21 17'),
    path('M3.5 20.5C5.6 19 7.7 22 9.9 20.5S14.1 22 16.3 20.5S19.3 19.7 20.5 20.5'),
  ],
  'decibel-horn': (p) => [
    rect(5, 14, 9, 7.5, R(2, p, 3.75)),
    path('M9.5 11L9.5 14'),
    poly(
      [
        [4.5, 6],
        [9.5, 6],
        [19.5, 2.5],
        [19.5, 14.5],
        [9.5, 11],
        [4.5, 11],
      ],
      [1, 1, 1, 1, 1, 1],
      p,
    ),
  ],
  'calibration-weight': (p) => [
    rect(8, 2.5, 8, 4.5, R(2, p, 2.25)),
    path('M10 7L10 10'),
    path('M14 7L14 10'),
    rect(5, 10, 14, 11.5, R(2, p, 5.75)),
    path('M9 16L15 16'),
  ],
  'torque-screwdriver': (p) => [
    poly(
      [
        [15.74, 3.31],
        [20.69, 8.26],
        [14.33, 14.62],
        [9.38, 9.67],
      ],
      [2.5, 2.5, 2.5, 2.5],
      p,
    ),
    poly(
      [
        [10.09, 10.38],
        [13.62, 13.91],
        [10.79, 16.74],
        [7.26, 13.21],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M9.03 14.97L4.78 19.22'),
    path('M11.85 12.15L10.44 13.56'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  weighbridge: P(5, ['press'], press([0, 1, 2, 3], [12, 16.5], 0.8)),
  'tachometer-handheld': P(6, ['flicker'], flicker([2, 3], [13, 9.5])),
  'plumb-laser': P(6, ['flicker'], flicker([2, 3, 4, 5], [12, 12])),
  'stud-finder': P(4, ['flicker'], flicker([2, 3], [12, 3.75])),
  'cable-locator': P(4, ['swing'], swing([0, 1], [7, 3], 10)),
  'decibel-horn': P(3, ['pop'], pop(ALL, [12, 12.21], 0.1)),
  'calibration-weight': P(5, ['press'], press(ALL, [12, 21.5], 1)),
  'torque-screwdriver': P(4, ['swing'], swing(ALL, [11.5, 12.5], 12)),
}
