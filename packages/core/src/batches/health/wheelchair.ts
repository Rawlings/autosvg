// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, flicker, P, type PoseSpec, pop, press, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  wheelchair: 'health',
  'face-mask': 'health',
  'medical-glove': 'health',
  pacemaker: 'health',
  'heart-pulse': 'health',
  'reflex-hammer': 'health',
  inhaler: 'health',
  'x-ray': 'health',
}

export const recipes: Record<string, Recipe> = {
  wheelchair: (p) => [
    pline(
      [
        [4, 3],
        [6.5, 3],
        [7.5, 12],
        [16, 12],
        [18, 17],
        [21, 17],
      ],
      [0, 1.5, 1.5, 1.5, 1.5, 0],
      p,
    ),
    round(9, 15, 6, p),
    round(17, 20, 1.5, p),
    pline(
      [
        [15.5, 12],
        [15.5, 17],
        [17, 18.5],
      ],
      [0, 1, 0],
      p,
    ),
    dot(9, 15),
  ],
  'face-mask': () => [
    path('M6 8C9 8 10 6.5 12 6.5S15 8 18 8v7.5c-2 1.5-3.5 2.5-6 2.5s-4-1-6-2.5z'),
    path('M6 9.5C2 8.5 2 15.5 6 14.5'),
    path('M18 9.5C22 8.5 22 15.5 18 14.5'),
    path('M9 11L15 11'),
    path('M9 14L15 14'),
  ],
  'medical-glove': () => [
    path(
      'M8 21L8 18C8 16.5 7.2 15.5 6.2 14.3L4.4 12.3C3.2 10.7 5.3 9.2 6.8 10.7L8 12L8 6C8 4 10.7 4 10.7 6L10.7 4.5C10.7 2.5 13.5 2.5 13.5 4.5L13.5 6C13.5 4 16.2 4 16.2 6L16.2 8C16.2 6 19 6 19 8L19 14C19 16.5 17.5 16.5 17.5 18L17.5 21Z',
    ),
    path('M8 18L17.5 18'),
    path('M10.7 6L10.7 11'),
    path('M13.5 6L13.5 11'),
    path('M16.2 8L16.2 11.5'),
  ],
  pacemaker: (p) => [
    rect(4, 11, 13, 10, R(4.5, p, 5)),
    path('M9 11V8c0-6 11-6 11 1v5'),
    path('M7 16L9 16L10.5 13.5L12 18.5L13 16L14 16'),
  ],
  'heart-pulse': () => [
    path('M12 19.5S4 15 4 9A4.5 4.5 0 0 1 12 6.5A4.5 4.5 0 0 1 20 9C20 15 12 19.5 12 19.5Z'),
    path('M6.5 11.5L9 11.5L10.5 9L13 14.5L14.5 11.5L17.5 11.5'),
  ],
  'reflex-hammer': (p) => [
    poly(
      [
        [12.41, 2.19],
        [20.9, 14.21],
        [18.78, 16.33],
        [6.76, 7.84],
      ],
      [2, 2, 2, 2],
      p,
    ),
    pline(
      [
        [11.4, 11.11],
        [3.22, 19.16],
        [5.34, 21.28],
        [13.83, 12.79],
      ],
      [0, 1.5, 1.5, 0],
      p,
    ),
  ],
  inhaler: (p) => [
    poly(
      [
        [4, 9],
        [11.5, 9],
        [11.5, 15],
        [15.5, 15],
        [15.5, 21],
        [4, 21],
      ],
      [2, 2, 2, 2, 2, 2],
      p,
    ),
    pline(
      [
        [5.5, 9],
        [5.5, 3],
        [10, 3],
        [10, 9],
      ],
      [0, 1.5, 1.5, 0],
      p,
    ),
    path('M13 15L13 21'),
    path('M18 16.5L20 15.5M18 19.5L20 20.5'),
  ],
  'x-ray': (p) => [
    rect(3, 3, 18, 18, R(2.5, p, 9)),
    path('M12 6.5L12 18'),
    path('M6.5 6.5C8 8 10.5 8 12 6.5C13.5 8 16 8 17.5 6.5'),
    path(
      'M12 11C9.5 10 7 11 6.5 13.5M12 11C14.5 10 17 11 17.5 13.5M12 15C10 14.2 8 15 7.5 17M12 15C14 14.2 16 15 16.5 17',
    ),
  ],
}

export const poses: Record<string, PoseSpec> = {
  wheelchair: P(5, ['rattle'], rattle(ALL, [12, 21.5], 0.8)),
  'face-mask': P(5, ['pop'], pop(ALL, [12, 12.25], 0.08)),
  'medical-glove': P(5, ['swing'], swing(ALL, [11.52, 21], 8)),
  pacemaker: P(3, ['pop'], pop([0, 2], [10.5, 16], 0.1)),
  'heart-pulse': P(2, ['pop'], pop(ALL, [12, 12.16], 0.12)),
  'reflex-hammer': P(2, ['swing'], swing(ALL, [3.85, 20.66], 14)),
  inhaler: P(4, ['press'], press(1, [7.75, 9], 1.5)),
  'x-ray': P(4, ['flicker'], flicker([1, 2, 3], [12, 12.25])),
}
