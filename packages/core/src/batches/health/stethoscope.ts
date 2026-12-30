// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, on, P, type PoseSpec, pop, pulse, rattle, swing, wave } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  stethoscope: 'health',
  'blood-pressure-cuff': 'health',
  'medical-cross': 'health',
  'first-aid-kit': 'health',
  defibrillator: 'health',
  stretcher: 'health',
  'iv-bag': 'health',
  'hospital-bed': 'health',
}

export const recipes: Record<string, Recipe> = {
  stethoscope: (p) => [
    pline(
      [
        [6, 3.5],
        [4, 3.5],
        [4, 8],
      ],
      [0, 1, 0],
      p,
    ),
    path('M4 8C4 11.3 6.2 14 9 14S14 11.3 14 8'),
    pline(
      [
        [14, 8],
        [14, 3.5],
        [12, 3.5],
      ],
      [0, 1, 0],
      p,
    ),
    path('M9 14L9 16C9 18.8 11 20.5 13.5 20.5S18 18.8 18 16L18 13.5'),
    round(18, 11, 2.5, p),
  ],
  'blood-pressure-cuff': (p) => [
    rect(3, 4, 13, 10, R(2, p, 5)),
    path('M12 4L12 14'),
    path('M7.5 14c0 3.5 2.5 4.5 5.5 3.5'),
    round(17, 17, 4, p),
    path('M17 17L18.5 15.5'),
  ],
  'medical-cross': (p) => [
    poly(
      [
        [9, 3.5],
        [15, 3.5],
        [15, 9],
        [20.5, 9],
        [20.5, 15],
        [15, 15],
        [15, 20.5],
        [9, 20.5],
        [9, 15],
        [3.5, 15],
        [3.5, 9],
        [9, 9],
      ],
      [1.5, 1.5, 1.5, 1.5, 1.5, 1.5, 1.5, 1.5, 1.5, 1.5, 1.5, 1.5],
      p,
    ),
  ],
  'first-aid-kit': (p) => [
    rect(3, 7, 18, 13.5, R(2.5, p, 6.75)),
    pline(
      [
        [8.5, 7],
        [8.5, 3.5],
        [15.5, 3.5],
        [15.5, 7],
      ],
      [0, 1.5, 1.5, 0],
      p,
    ),
    path('M12 10.5L12 17'),
    path('M8.75 13.75L15.25 13.75'),
  ],
  defibrillator: () => [
    path(
      'M12 20.5C7 17.3 3 13.7 3 9.2C3 6.3 5.2 4 7.8 4C9.7 4 11.2 5 12 6.6C12.8 5 14.3 4 16.2 4C18.8 4 21 6.3 21 9.2C21 13.7 17 17.3 12 20.5Z',
    ),
    path('M13.5 8L8.5 12.5L15.5 12.5L10.5 17'),
  ],
  stretcher: (p) => [
    poly(
      [
        [2, 5.5],
        [5, 3.5],
        [9, 8.5],
        [21, 8.5],
        [21, 12],
        [7.5, 12],
      ],
      [1.2, 1.2, 1.2, 1.2, 1.2, 1.2],
      p,
    ),
    path('M7.55 11.89L15.78 16.95'),
    path('M18.5 12L10.22 16.95'),
    round(8.5, 18, 2, p),
    round(17.5, 18, 2, p),
  ],
  'iv-bag': (p) => [
    path('M10 4.5V4c0-2 4-2 4 0v.5'),
    path('M7 6.5c0-1.2.8-2 2-2h6c1.2 0 2 .8 2 2v6c0 1.7-2.7 2.8-5 2.8s-5-1.1-5-2.8z'),
    path('M7 10c1.7-1.2 3.3-1.2 5 0s3.3 1.2 5 0'),
    rect(10.5, 16.5, 3, 3, R(1, p, 1.5)),
    path('M12 15.3v1.2M12 19.5v2'),
  ],
  'hospital-bed': (p) => [
    path('M3 6L3 20'),
    path('M3 16.5L21 16.5L21 20'),
    rect(5.5, 11, 4.5, 3, R(1, p, 1.5)),
    path('M12.5 16.5v-2.5c0-1.1.9-2 2-2H19c1.1 0 2 .9 2 2v2.5'),
    path('M16 3.5L16 9'),
    path('M13.25 6.25L18.75 6.25'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  stethoscope: P(5, ['swing'], swing([3, 4], [9, 14], 6)),
  'blood-pressure-cuff': P(
    5,
    ['press'],
    on([0, 1], [9.5, 9], pulse(1, { t: 0, w: 0.6, s: -0.06 })),
    on(4, [17, 17], wave(1, { n: 2, r: 30 })),
  ),
  'medical-cross': P(1, ['pop'], pop(ALL, [12, 12], 0.1)),
  'first-aid-kit': P(4, ['pop'], pop([2, 3], [12, 13.75], 0.15)),
  defibrillator: P(2, ['pop'], pop(ALL, [12, 12.25], 0.1)),
  stretcher: P(5, ['rattle'], rattle(ALL, [11.79, 20], 0.8)),
  'iv-bag': P(5, ['swing'], swing(ALL, [12, 2.5], 6)),
  'hospital-bed': P(6, ['pop'], pop([4, 5], [16, 6.25], 0.15)),
}
