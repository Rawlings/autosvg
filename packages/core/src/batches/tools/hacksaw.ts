// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, press, rattle, swing } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  hacksaw: 'tools',
  'cold-chisel': 'tools',
  'center-punch': 'tools',
  'pin-punch': 'tools',
  scriber: 'tools',
  'metal-file': 'tools',
  'deburring-blade': 'tools',
  'tap-wrench': 'tools',
  'threading-die': 'tools',
  'thread-tap': 'tools',
}

export const recipes: Record<string, Recipe> = {
  hacksaw: (p) => [
    pline(
      [
        [2.5, 13],
        [2.5, 7],
        [16, 7],
        [16, 13],
      ],
      [0, 2, 2, 0],
      p,
    ),
    path('M2.5 13L3.85 14.5L5.2 13L6.55 14.5L7.9 13L9.25 14.5L10.6 13L11.95 14.5L13.3 13L14.65 14.5L16 13'),
    poly(
      [
        [16, 6],
        [19.5, 6.5],
        [21.5, 17],
        [18, 17.5],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
  ],
  'cold-chisel': (p) => [
    poly(
      [
        [16.6, 3.16],
        [20.84, 7.4],
        [18.36, 8.46],
        [9.88, 16.95],
        [7.4, 20.84],
        [3.16, 16.6],
        [7.05, 14.12],
        [15.54, 5.64],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M7.05 14.12L9.88 16.95'),
  ],
  'center-punch': (p) => [
    rect(10, 2.5, 4, 3.5, R(1, p, 1.75)),
    rect(8.5, 6, 7, 9.5, R(1.5, p, 3.5)),
    path('M9.5 15.5L14.5 15.5L12 21.5Z'),
    path('M8.5 9L15.5 9'),
    path('M8.5 12.5L15.5 12.5'),
  ],
  'pin-punch': (p) => [
    rect(8, 2.5, 8, 10, R(2, p, 4)),
    path('M8 6L16 6'),
    path('M8 9L16 9'),
    rect(10.5, 12.5, 3, 9, R(0.5, p, 1.5)),
  ],
  scriber: (p) => [
    poly(
      [
        [14.47, 5.7],
        [17.66, 8.88],
        [9.88, 16.66],
        [6.7, 13.47],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M8.11 14.89L3.5 19.5'),
    path('M15.89 7.11L18.5 4.5C20 3 22 5 20.5 6.5'),
    path('M9 21L21 21'),
  ],
  'metal-file': (p) => [
    poly(
      [
        [9.53, 11.65],
        [18.01, 3.87],
        [20.13, 5.99],
        [12.35, 14.47],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M10.94 13.06L9.53 14.47'),
    poly(
      [
        [7.76, 12.71],
        [11.29, 16.24],
        [6.34, 21.19],
        [2.81, 17.66],
      ],
      [2, 2, 2, 2],
      p,
    ),
    path('M13.59 7.92L17.77 8.56'),
    path('M11.01 10.29L15.4 11.14'),
  ],
  'deburring-blade': (p) => [
    poly(
      [
        [11.15, 9.82],
        [14.68, 13.35],
        [6.2, 21.84],
        [2.66, 18.3],
      ],
      [2, 2, 2, 2],
      p,
    ),
    path('M14.2 10.3L16.5 8C18 6.5 17.5 4 15 3.5C19 2.5 22 6 19.5 9'),
  ],
  'tap-wrench': (p) => [
    rect(8.5, 8.5, 7, 7, R(1.5, p, 3.5)),
    rect(10.5, 10.5, 3, 3, 0),
    path('M3 12L8.5 12'),
    path('M15.5 12L21 12'),
    path('M3 10L3 14'),
    path('M21 10L21 14'),
  ],
  'threading-die': (p) => [
    round(12, 12, 9, p),
    path('M10 9C10 6.3 14 6.3 14 9L15 10C17.7 10 17.7 14 15 14L14 15C14 17.7 10 17.7 10 15L9 14C6.3 14 6.3 10 9 10Z'),
    path('M12 3L12 7'),
  ],
  'thread-tap': (p) => [
    rect(10, 2.5, 4, 4, R(0.5, p, 2)),
    path('M12 6.5L12 9'),
    poly(
      [
        [9, 9],
        [15, 9],
        [15, 18],
        [13, 21.5],
        [11, 21.5],
        [9, 18],
      ],
      [1, 1, 1, 1, 1, 1],
      p,
    ),
    path('M9 13L15 11.5'),
    path('M9 16L15 14.5'),
    path('M9.43 18.76L15 17.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  hacksaw: P(3, ['saw'], rattle(ALL, [11.87, 11.77], 1.2)),
  'cold-chisel': P(2, ['strike'], press(ALL, [3.46, 20.54], 1)),
  'center-punch': P(5, ['strike'], press(ALL, [12, 21.5], 1)),
  'pin-punch': P(4, ['strike'], press(ALL, [12, 21.5], 1)),
  scriber: P(4, ['scratch'], rattle([0, 1, 2], [12.27, 11.73], 1)),
  'metal-file': P(5, ['file'], rattle(ALL, [11.69, 12.31], 1)),
  'deburring-blade': P(2, ['scrape'], swing(ALL, [3.49, 21.01], 5)),
  'tap-wrench': P(6, ['turn'], swing(ALL, [12, 12], 10)),
  'threading-die': P(3, ['cut'], swing(ALL, [12, 12], 12)),
  'thread-tap': P(6, ['turn'], rattle(ALL, [12, 12], 0.8)),
}
