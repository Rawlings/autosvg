// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, pop, press, rattle, swing } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'wing-nut': 'industry',
  'cap-nut': 'industry',
  'square-nut': 'industry',
  'lock-washer': 'industry',
  'flat-washer': 'industry',
  'machine-screw': 'industry',
  'socket-head-screw': 'industry',
  'self-tapping-screw': 'industry',
  'lag-screw': 'industry',
  'u-bolt': 'industry',
}

export const recipes: Record<string, Recipe> = {
  'wing-nut': (p) => [
    poly(
      [
        [8.5, 11.5],
        [15.5, 11.5],
        [16.5, 17],
        [7.5, 17],
      ],
      [1, 1, 1, 1],
      p,
    ),
    pline(
      [
        [7.78, 15.46],
        [3, 11.5],
        [3, 3.5],
        [6, 3.5],
        [10, 11.5],
      ],
      [0, 1.5, 1.5, 1.5, 0],
      p,
    ),
    pline(
      [
        [16.22, 15.46],
        [21, 11.5],
        [21, 3.5],
        [18, 3.5],
        [14, 11.5],
      ],
      [0, 1.5, 1.5, 1.5, 0],
      p,
    ),
    pline(
      [
        [10, 17],
        [10, 21.5],
        [14, 21.5],
        [14, 17],
      ],
      [0, 1, 1, 0],
      p,
    ),
    path('M10 19.2L14 19.2'),
  ],
  'cap-nut': (p) => [
    path('M7 14L7 9.5A5 5 0 0 1 17 9.5L17 14'),
    rect(4, 14, 16, 6, R(1.5, p, 3)),
    path('M9 14L9 20'),
    path('M15 14L15 20'),
  ],
  'square-nut': (p) => [rect(4, 4, 16, 16, R(2.5, p, 8)), round(12, 12, 4.5, p)],
  'lock-washer': () => [
    path(
      'M13 3.5C17.5 4 21 7.5 21 12C21 17 17 20.5 12 20.5S3 17 3 12C3 8 5.5 4.5 9.5 3.5L10.5 8.5C8.5 9 8 10.5 8 12C8 14.5 10 16 12 16S16 14.5 16 12C16 10 15 8.5 13 8Z',
    ),
  ],
  'flat-washer': (p) => [round(12, 12, 9, p), round(12, 12, 3.5, p)],
  'machine-screw': (p) => [
    path('M5 8C5 4 8.5 2.5 12 2.5S19 4 19 8Z'),
    rect(8.5, 8, 7, 13.5, R(1.5, p, 3.5)),
    path('M12 2.5L12 5.5'),
    path('M8.5 12L15.5 11'),
    path('M8.5 15.5L15.5 14.5'),
    path('M8.5 19L15.5 18'),
  ],
  'socket-head-screw': (p) => [
    rect(6, 2.5, 12, 8, R(1.5, p, 4)),
    poly(
      [
        [10, 4.5],
        [14, 4.5],
        [15, 6.5],
        [14, 8.5],
        [10, 8.5],
        [9, 6.5],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    rect(9, 10.5, 6, 11, R(1, p, 3)),
    path('M9 14.5L15 13.5'),
    path('M9 18L15 17'),
  ],
  'self-tapping-screw': (p) => [
    path('M6 6.5C6 3.5 9 2.5 12 2.5S18 3.5 18 6.5Z'),
    poly(
      [
        [9.5, 6.5],
        [14.5, 6.5],
        [14.5, 16.5],
        [12, 21.5],
        [9.5, 16.5],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M7.5 10.5L16.5 8.5'),
    path('M7.5 14L16.5 12'),
    path('M8.5 17L14.5 15.5'),
  ],
  'lag-screw': (p) => [
    poly(
      [
        [8, 2.5],
        [16, 2.5],
        [17.5, 4.5],
        [16, 6.5],
        [8, 6.5],
        [6.5, 4.5],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M9.5 6.5L9.5 17.5L12 21.5L14.5 17.5L14.5 6.5'),
    path('M7 11.5L17 9'),
    path('M7 15.5L17 13'),
  ],
  'u-bolt': (p) => [
    path('M5 3L5 14C5 23.5 19 23.5 19 14L19 3L15.5 3L15.5 14C15.5 18.5 8.5 18.5 8.5 14L8.5 3Z'),
    rect(3.5, 6, 6.5, 3.5, R(1, p, 1.75)),
    rect(14, 6, 6.5, 3.5, R(1, p, 1.75)),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'wing-nut': P(5, ['turn'], swing(ALL, [12, 12.5], 20)),
  'cap-nut': P(4, ['turn'], swing(ALL, [12, 12.25], 15)),
  'square-nut': P(2, ['turn'], swing(ALL, [12, 12], 20)),
  'lock-washer': P(1, ['turn'], swing(ALL, [12, 12], 40)),
  'flat-washer': P(2, ['turn'], pop(ALL, [12, 12], 0.1)),
  'machine-screw': P(6, ['turn'], press(ALL, [12, 12], 1)),
  'socket-head-screw': P(5, ['turn'], press(ALL, [12, 12], 1)),
  'self-tapping-screw': P(5, ['turn'], press(ALL, [12, 11.7], 1)),
  'lag-screw': P(4, ['turn'], press(ALL, [11.99, 12], 1)),
  'u-bolt': P(3, ['rattle'], rattle(ALL, [12, 12.06], 0.8)),
}
