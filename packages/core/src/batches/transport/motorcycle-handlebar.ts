// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, on, P, type PoseSpec, press, pulse, rattle, stagger, swing } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'motorcycle-handlebar': 'transport',
  'motorcycle-exhaust': 'transport',
  'fuel-tank-teardrop': 'transport',
  saddlebag: 'transport',
  'bike-chain': 'transport',
  'bike-pedal': 'transport',
  'bike-saddle': 'transport',
}

export const recipes: Record<string, Recipe> = {
  'motorcycle-handlebar': (p) => [
    path('M6.5 16C9.5 16 8.5 11 11 11L13 11C15.5 11 14.5 16 17.5 16'),
    rect(2, 14.5, 4.5, 3, R(1.5, p, 1.5)),
    rect(17.5, 14.5, 4.5, 3, R(1.5, p, 1.5)),
    path('M7.26 15.87C7 19 5.5 20.5 2.5 20.5M16.5 16.5C17 19 18.5 20.5 21.5 20.5'),
    path(
      'M8.89 13.64L5.5 7.5M15.5 13.5L18.5 7.5M2.5 5.5C2.5 2.8 8.5 2.8 8.5 5.5S2.5 8.2 2.5 5.5ZM15.5 5.5C15.5 2.8 21.5 2.8 21.5 5.5S15.5 8.2 15.5 5.5Z',
    ),
  ],
  'motorcycle-exhaust': (p) => [
    path('M2.5 4.5L2.5 9.5C2.5 14.5 5.5 17.5 10.73 17.34M6 4.5L6 9.5C6 12.3 7.5 14 10.75 14.19'),
    poly(
      [
        [10.5, 14],
        [18, 12],
        [18, 20],
        [10.5, 17.5],
      ],
      [1.2, 1.2, 1.2, 1.2],
      p,
    ),
    pline(
      [
        [18, 13.5],
        [20, 13.5],
        [20, 18.5],
        [18, 18.5],
      ],
      [0, 0.5, 0.5, 0],
      p,
    ),
    round(20, 8.5, 1.5, p),
    round(15.5, 6, 2, p),
  ],
  'fuel-tank-teardrop': (p) => [
    path(
      'M2.5 12C2.5 8 6 6 10.5 6C16.5 6 21 10 21.5 14.5C21.7 16 20.5 16.5 19 16.5C15 16.5 13 17 9 17C5 17 2.5 15.5 2.5 12Z',
    ),
    path('M8 6.2L8 5C8 3.7 12.5 3.7 12.5 5L12.5 6.2'),
    path('M7 11C10.5 11 14 12.2 15.5 14.5'),
    pline(
      [
        [8, 17],
        [8, 20.5],
        [11, 20.5],
      ],
      [0, 0.5, 0],
      p,
    ),
  ],
  saddlebag: () => [
    path('M4 7h16v9c0 3-2 5-5 5H9c-3 0-5-2-5-5z'),
    path('M4 11C8 14.5 16 14.5 20 11'),
    path('M7 7C7 1.5 17 1.5 17 7'),
    path('M12 13.6L12 17'),
  ],
  'bike-chain': (p) => [
    path(
      'M4.58 14.47C6.34 12.71 7.76 14.12 8.46 13.41S7.76 11.29 9.53 9.53S12.71 9.17 13.41 8.46S12.71 6.34 14.47 4.58C17.8 1.25 22.75 6.2 19.42 9.53C17.66 11.29 16.24 9.88 15.54 10.59S16.24 12.71 14.47 14.47S11.29 14.83 10.59 15.54S11.29 17.66 9.53 19.42C6.2 22.75 1.25 17.8 4.58 14.47Z',
    ),
    round(7, 17, 1.5, p),
    round(12, 12, 1.5, p),
    round(17, 7, 1.5, p),
  ],
  'bike-pedal': (p) => [
    rect(8, 3.5, 13.5, 17, R(2.5, p, 6.75)),
    rect(11.5, 7, 7, 3.5, R(1, p, 1.75)),
    rect(11.5, 13.5, 7, 3.5, R(1, p, 1.75)),
    path('M5.5 12L8 12'),
    rect(2.5, 9.5, 3, 11, R(1.5, p, 1.5)),
  ],
  'bike-saddle': (p) => [
    path(
      'M3 4.5C5.5 3.5 8 6 12 6.5S19 6 20.5 6.7C22 7.5 21.2 9.3 19 9.5C16 9.7 14 9.7 11.5 10.7S5.5 11.5 4 9.5S2 5 3 4.5Z',
    ),
    pline(
      [
        [6, 11],
        [8, 14],
        [15.5, 14],
        [18, 9.5],
      ],
      [0, 1, 1, 0],
      p,
    ),
    poly(
      [
        [10, 14],
        [13, 14],
        [11, 20],
        [8, 20],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'motorcycle-handlebar': P(5, ['swing'], swing(ALL, [12, 12], 8)),
  'motorcycle-exhaust': P(
    5,
    ['rattle'],
    rattle([1, 2], [15.25, 15.95], 0.8),
    on([3, 4], [18, 8], pulse(1, { t: 0.2, w: 0.6, y: -1, s: 0.08 })),
  ),
  'fuel-tank-teardrop': P(4, ['rattle'], rattle(ALL, [12.01, 12.26], 0.8)),
  saddlebag: P(4, ['swing'], swing(ALL, [12, 3], 8)),
  'bike-chain': P(4, ['slide'], ...stagger([1, 2, 3], { x: 1, y: -1 })),
  'bike-pedal': P(5, ['spin'], swing([0, 1, 2], [8, 12], 8)),
  'bike-saddle': P(3, ['press'], press(ALL, [11.87, 20], 1)),
}
