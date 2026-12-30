// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, flicker, P, type PoseSpec, press, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'basin-wrench': 'tools',
  'strap-wrench': 'tools',
  'adjustable-wrench': 'tools',
  'pipe-cutter': 'tools',
  'tube-bender': 'tools',
  'flaring-tool': 'tools',
  'deburring-tool': 'tools',
  'drain-snake': 'tools',
  plunger: 'tools',
  'drain-auger': 'tools',
  blowtorch: 'tools',
  'press-fitting-tool': 'tools',
  'crimping-ring-tool': 'tools',
}

export const recipes: Record<string, Recipe> = {
  'basin-wrench': (p) => [
    path('M5.75 18.25L15 9'),
    path('M3 15.5L8.5 21'),
    path('M15 9C12 6.5 13 3 16.5 3S22 6.5 20.5 10.5L17.5 9'),
    round(15, 9, 1, p),
  ],
  'strap-wrench': (p) => [
    rect(6, 3, 15.5, 3.5, R(1.75, p, 1.75)),
    round(9, 15, 4, p),
    path('M8 6.5C4 9 2.5 12 2.5 15C2.5 18.8 5.4 21.5 9 21.5S15.5 18.8 15.5 15C15.5 11.5 14 9 12 6.5'),
    path('M13.5 8.5C17.5 10 19.5 13 18.5 18'),
  ],
  'adjustable-wrench': (p) => [
    poly(
      [
        [15.04, 3.31],
        [16.45, 4.72],
        [12.91, 8.26],
        [15.74, 11.09],
        [19.28, 7.55],
        [20.34, 9.32],
        [19.28, 13.21],
        [16.1, 15.68],
        [11.85, 14.97],
        [6.2, 20.63],
        [3.37, 17.8],
        [9.03, 12.15],
        [8.32, 7.9],
        [10.79, 4.72],
      ],
      [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
      p,
    ),
    path('M10.79 10.38L13.62 13.21'),
  ],
  'pipe-cutter': (p) => [
    pline(
      [
        [18.5, 5.5],
        [5.5, 5.5],
        [5.5, 21],
        [17.72, 21],
      ],
      [0, 3, 3, 0],
      p,
    ),
    round(13, 14, 4, p),
    round(13, 8, 2, p),
    dot(13, 8),
    round(10, 19.5, 2, p),
    round(16, 19.5, 2, p),
    path('M13 6L13 3M10.5 3L15.5 3'),
  ],
  'tube-bender': (p) => [
    path('M2.5 6L10 6C14.5 6 18 9.5 18 14L18 21.5'),
    path('M2.5 9L10 9C13 9 15 11 15 14L15 21.5'),
    round(10, 14, 5, p),
    dot(10, 14),
    path('M9.65 13.65L2.5 21.5'),
    path('M15.69 8.31L21.5 2.5'),
  ],
  'flaring-tool': (p) => [
    rect(2.5, 13, 19, 4.5, R(1, p, 2.25)),
    path('M9.5 17.5L9.5 21.5M14.5 17.5L14.5 21.5'),
    path('M7.5 10L9.5 13'),
    path('M16.5 10L14.5 13'),
    pline(
      [
        [5, 13],
        [5, 4.5],
        [19, 4.5],
        [19, 13],
      ],
      [0, 2, 2, 0],
      p,
    ),
    path('M12 2.5L12 7M9.5 2.5L14.5 2.5'),
    path('M10 7L14 7L12 11Z'),
  ],
  'deburring-tool': (p) => [
    poly(
      [
        [1.7, 18.27],
        [8.77, 11.2],
        [12.3, 14.73],
        [5.23, 21.8],
      ],
      [2.5, 2.5, 2.5, 2.5],
      p,
    ),
    path('M10.5 13L13.5 10C15 8.5 18 8 18 11'),
    pline(
      [
        [16, 21],
        [16, 11],
        [21.5, 11],
        [21.5, 21],
      ],
      [0, 1, 1, 0],
      p,
    ),
    path('M21.21 11.29C22 6.5 20.5 3.5 18 3.5S15.5 6.5 17.5 6.5'),
  ],
  'drain-snake': (p) => [
    round(10, 9.5, 6.5, p),
    round(11.5, 9.5, 5, p),
    rect(2, 7, 3.5, 6, R(1.5, p, 1.75)),
    path('M10 16C10 19 11.5 20 13.5 19.5C15 19 14.5 16.5 16 16.5S16.5 20.5 18 20.5S19.5 17 21.5 17'),
  ],
  plunger: (p) => [
    rect(10.5, 2.5, 3, 11, R(1.5, p, 1.5)),
    path('M5 18.5C5 15 7.5 13.5 10 13.5L14 13.5C16.5 13.5 19 15 19 18.5'),
    rect(3.5, 18.5, 17, 3, R(1.5, p, 1.5)),
  ],
  'drain-auger': (p) => [
    round(9.5, 9, 6.5, p),
    dot(9.5, 9),
    path('M9.15 8.65L12.79 5.71'),
    round(13.5, 5, 1, p),
    poly(
      [
        [7, 15.2],
        [11.5, 15.3],
        [10, 21.5],
        [6, 21],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M16 9L18 9C20 9 21 10.5 21 12.5L21 13.5C21 15 18 15 18 16.5S21 17.5 21 19S18 20 18 21.5'),
  ],
  blowtorch: (p) => [
    rect(4, 11, 9, 10.5, R(2.5, p, 4.5)),
    rect(5.5, 7.5, 6, 3.5, R(1, p, 1.75)),
    path('M5.5 9.25L2.5 9.25'),
    path('M2.5 7.5L2.5 11'),
    pline(
      [
        [8.5, 7.5],
        [9, 6],
        [13, 5],
      ],
      [0, 1, 0],
      p,
    ),
    poly(
      [
        [12.67, 4],
        [16.05, 3.1],
        [16.83, 6],
        [13.45, 6.9],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M16 3.2C18.2 2.6 20 2.6 21.5 3C20.5 4.5 19 5.6 16.8 6Z'),
  ],
  'press-fitting-tool': (p) => [
    rect(2.5, 7, 11, 6, R(2, p, 3)),
    path('M6 13L5 19L9 19L9.5 13'),
    path('M13.5 8.5L16.5 8.5C16.5 5 21.5 4.5 21.5 7'),
    path('M13.5 11.5L16.5 11.5C16.5 15 21.5 15.5 21.5 13'),
  ],
  'crimping-ring-tool': (p) => [
    path('M10 3C8 3.5 7 5.5 7 7.5C7 12 11 13 12 14.5C13.5 16.5 16 19.5 18 21.5'),
    path('M14 3C16 3.5 17 5.5 17 7.5C17 12 13 13 12 14.5C10.5 16.5 8 19.5 6 21.5'),
    round(12, 8, 2.5, p),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'basin-wrench': P(4, ['swing'], swing(2, [15, 9], 16)),
  'strap-wrench': P(4, ['swing'], swing(ALL, [12, 3], 10)),
  'adjustable-wrench': P(2, ['swing'], swing(ALL, [5.5, 18.5], 14)),
  'pipe-cutter': P(7, ['swing'], swing(6, [13, 3], 20)),
  'tube-bender': P(6, ['swing'], swing(5, [16, 8], -12)),
  'flaring-tool': P(7, ['press'], press([5, 6], [12, 6.75], 1)),
  'deburring-tool': P(4, ['swing'], swing([0, 1], [7, 16.5], 8)),
  'drain-snake': P(4, ['rattle'], rattle(ALL, [11.75, 11.75], 0.8)),
  plunger: P(3, ['press'], press(ALL, [12, 21.5], 1)),
  'drain-auger': P(6, ['rattle'], rattle(ALL, [12, 12], 0.8)),
  blowtorch: P(7, ['flicker'], flicker(6, [16, 4.36])),
  'press-fitting-tool': P(4, ['press'], press([2, 3], [13.5, 10], 1)),
  'crimping-ring-tool': P(3, ['press'], press([0, 1], [12, 12.25], 1)),
}
