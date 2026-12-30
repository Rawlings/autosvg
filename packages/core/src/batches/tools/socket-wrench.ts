// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, press, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'socket-wrench': 'tools',
  'pipe-wrench': 'tools',
  nail: 'tools',
  screw: 'tools',
  'bolt-and-nut': 'tools',
  hinge: 'tools',
  wheelbarrow: 'tools',
  'cement-mixer': 'tools',
  jackhammer: 'tools',
}

export const recipes: Record<string, Recipe> = {
  'socket-wrench': (p) => [
    round(15, 9, 5, p),
    poly(
      [
        [15.25, 6.28],
        [17.72, 8.75],
        [15.25, 11.22],
        [12.78, 8.75],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M10.64 11.45L7.85 14.18M12.73 13.04L9.82 16.15'),
    poly(
      [
        [7.82, 13.35],
        [10.65, 16.18],
        [5.7, 21.13],
        [2.87, 18.3],
      ],
      [2, 2, 2, 2],
      p,
    ),
  ],
  'pipe-wrench': (p) => [
    path(
      'M8.11 10.94L13.41 5.64C15.18 3.87 17.3 4.58 19.07 6.34C21.4 8.68 21.69 11.51 19.42 13.77L16.95 11.29C17.66 10.3 17.52 9.31 16.81 8.61L16.1 7.9L10.59 13.41Z',
    ),
    path('M12.35 11.65L13.91 11.79L14.12 13.41L15.75 13.63L15.89 15.18L14.12 16.95L10.59 13.41'),
    poly(
      [
        [7.4, 10.23],
        [11.65, 14.47],
        [9.88, 16.24],
        [5.64, 12],
      ],
      [0.75, 0.75, 0.75, 0.75],
      p,
    ),
    poly(
      [
        [6.34, 12.71],
        [9.17, 15.54],
        [5.28, 19.42],
        [2.45, 16.6],
      ],
      [2, 2, 2, 2],
      p,
    ),
  ],
  nail: () => [path('M7 4L17 4'), path('M10 4L14 4L14 16L12 21L10 16Z')],
  screw: () => [
    path('M7 6c0-4 10-4 10 0z'),
    path('M10 6L14 6L14 17L12 21.5L10 17Z'),
    path('M8 10L16 9'),
    path('M8 14L16 13'),
  ],
  'bolt-and-nut': (p) => [
    rect(3, 3, 8, 4.5, R(1, p, 2.25)),
    path('M5 7.5V20c0 .6.4 1 1 1h2c.6 0 1-.4 1-1V7.5'),
    path('M5 13l4-1.5 M5 17l4-1.5'),
    poly(
      [
        [16.5, 10.5],
        [21, 13],
        [21, 18],
        [16.5, 20.5],
        [12, 18],
        [12, 13],
      ],
      [1, 1, 1, 1, 1, 1],
      p,
    ),
    round(16.5, 15.5, 2, p),
  ],
  hinge: (p) => [
    poly(
      [
        [9.5, 5],
        [3, 5],
        [3, 19],
        [9.5, 19],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    poly(
      [
        [14.5, 5],
        [21, 5],
        [21, 19],
        [14.5, 19],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    rect(9.5, 3, 5, 18, R(1, p, 2.5)),
    path('M9.5 9H14.5M9.5 15H14.5'),
    dot(6, 9),
    dot(6, 15),
    dot(18, 9),
    dot(18, 15),
  ],
  wheelbarrow: (p) => [
    poly(
      [
        [7, 5],
        [22, 5],
        [18, 12],
        [10, 12],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    pline(
      [
        [3.5, 5],
        [7, 5],
        [13, 15.5],
        [19, 15.5],
      ],
      [0, 1, 1, 0],
      p,
    ),
    round(8, 16, 2.5, p),
    path('M16 12L19 19'),
  ],
  'cement-mixer': (p) => [
    path('M13.61 3.34L18.85 7.01L17.69 12.67C15.98 15.99 12.22 16.65 9.52 14.76S6.15 9.11 8.68 6.36Z'),
    path('M12.54 2.59L19.91 7.76'),
    path('M8.06 7.15C10.01 10.22 13.61 12.74 17.17 13.52'),
    round(6.5, 19, 2.5, p),
    pline(
      [
        [9, 19],
        [11.5, 15.5],
        [19, 21],
      ],
      [0, 1, 0],
      p,
    ),
  ],
  jackhammer: (p) => [
    pline(
      [
        [4, 6.5],
        [4, 3.5],
        [20, 3.5],
        [20, 6.5],
      ],
      [0, 1.5, 1.5, 0],
      p,
    ),
    poly(
      [
        [8.5, 3.5],
        [15.5, 3.5],
        [15.5, 12.5],
        [13.5, 15],
        [10.5, 15],
        [8.5, 12.5],
      ],
      [1, 1, 1, 1, 1, 1],
      p,
    ),
    path('M12 15L12 21'),
    path('M3 21L8.5 21L7 18.5M21 21L15.5 21L17 18.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'socket-wrench': P(4, ['swing'], swing(ALL, [11.85, 12.15], 8)),
  'pipe-wrench': P(4, ['swing'], swing(ALL, [12.13, 18.59], 6)),
  nail: P(2, ['press'], press(ALL, [12, 4], 1.2)),
  screw: P(4, ['swing'], swing(ALL, [12, 12.25], 8)),
  'bolt-and-nut': P(5, ['lift'], lift([3, 4], [16.5, 15.5], 1.2)),
  hinge: P(8, ['swing'], swing([1, 6, 7], [14.5, 12], 10)),
  wheelbarrow: P(4, ['rattle'], rattle(ALL, [12.21, 19], 0.9)),
  'cement-mixer': P(5, ['swing'], swing([0, 1, 2], [12.5, 10.5], 10)),
  jackhammer: P(4, ['press'], press([0, 1, 2], [12, 3.5], 1.2)),
}
