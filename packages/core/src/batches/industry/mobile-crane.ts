// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, on, P, type PoseSpec, pulse, rattle, swing } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'mobile-crane': 'industry',
  'crawler-crane': 'industry',
  'skid-steer-loader': 'industry',
  trencher: 'industry',
  'pile-driver': 'industry',
  'plate-compactor': 'industry',
  'tamping-rammer': 'industry',
  'power-trowel': 'industry',
  'concrete-pump-truck': 'industry',
  'motor-grader': 'industry',
}

export const recipes: Record<string, Recipe> = {
  'mobile-crane': (p) => [
    poly(
      [
        [2.5, 17.5],
        [2.5, 10.5],
        [6, 10.5],
        [8, 14.5],
        [21.5, 14.5],
        [21.5, 17.5],
      ],
      [1, 1, 1, 1, 1, 1],
      p,
    ),
    poly(
      [
        [8.5, 14.5],
        [13, 7.5],
        [15.5, 9],
        [12, 14.5],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M14.5 8.5L20 2.5V9c0 2.2-3 2.2-3 0'),
    round(8.5, 19.5, 2, p),
    round(15.5, 19.5, 2, p),
    path('M3.5 17.5L3.5 21.5M2.5 21.5L3.5 21.5M20.5 17.5L20.5 21.5M19.5 21.5L20.5 21.5'),
  ],
  'crawler-crane': (p) => [
    rect(3.5, 17, 13, 4.5, R(2.25, p, 2.25)),
    poly(
      [
        [5, 17],
        [5, 12.5],
        [10, 12.5],
        [10, 17],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M9.89 13.05L21 2.5L14 17'),
    path('M12.5 10.5L15 13L14.5 8.5L17.7 9.34'),
    path('M21 2.5L21 13.5C21 15.7 18 15.7 18 13.5'),
  ],
  'skid-steer-loader': (p) => [
    round(6, 17.5, 2.5, p),
    round(13, 17.5, 2.5, p),
    poly(
      [
        [6, 15],
        [6, 4.5],
        [12, 4.5],
        [15, 15],
      ],
      [1, 1, 1, 1],
      p,
    ),
    pline(
      [
        [3, 15.5],
        [3, 9],
        [18, 13],
      ],
      [0, 1, 0],
      p,
    ),
    path('M18 13L18 16C18 18 19.5 19.5 21.5 19.5'),
  ],
  trencher: (p) => [
    poly(
      [
        [2.5, 12.5],
        [2.5, 5],
        [7, 5],
        [10.5, 8.5],
        [10.5, 12.5],
      ],
      [1.5, 1.5, 1.5, 1.5, 1.5],
      p,
    ),
    rect(2.5, 12.5, 9, 4.5, R(2.25, p, 2.25)),
    poly(
      [
        [11.85, 7.3],
        [20.71, 16.81],
        [18.15, 19.2],
        [9.29, 9.69],
      ],
      [1.75, 1.75, 1.75, 1.75],
      p,
    ),
    path('M14.5 10L16 8.5M17.5 13L19 11.5M20 16L21.5 14.5'),
    path('M2.5 19.5L21.5 19.5'),
  ],
  'pile-driver': (p) => [
    path('M3 18.5L21.5 18.5'),
    path('M8 18.5V2.5h8V5'),
    rect(12, 5, 8, 6, R(1.5, p, 3)),
    poly(
      [
        [14.5, 13.5],
        [17.5, 13.5],
        [17.5, 20],
        [16, 21.5],
        [14.5, 20],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M8 7L3 18.5'),
  ],
  'plate-compactor': (p) => [
    path('M2.5 17.5C3 19.5 4 20.5 5.5 20.5h10c1.5 0 2.5-1 3-3'),
    poly(
      [
        [5, 20.5],
        [5, 13.5],
        [8, 13.5],
        [8, 11],
        [13, 11],
        [13, 13.5],
        [15, 13.5],
        [15, 20.5],
      ],
      [1, 1, 1, 1, 1, 1, 1, 1],
      p,
    ),
    pline(
      [
        [13.29, 13.21],
        [18, 4.5],
        [21.5, 4.5],
      ],
      [0, 1, 0],
      p,
    ),
  ],
  'tamping-rammer': (p) => [
    poly(
      [
        [8.23, 6.15],
        [15.96, 4.08],
        [17.64, 10.36],
        [9.91, 12.43],
      ],
      [2, 2, 2, 2],
      p,
    ),
    path('M9.03 9.13L4.14 4.62'),
    path('M2.5 6.5L6 2.5'),
    path(
      'M11.5 12C9.5 13 10.5 14.5 12 14.5C10 15.5 11 17 12.5 17M16 11C18 11.5 17.5 13.5 16 13.5C18 14 18 16.5 16.5 17',
    ),
    rect(9.5, 17, 11, 2.5, R(1, p, 1.25)),
    path('M2.5 21.5L21.5 21.5'),
  ],
  'power-trowel': (p) => [
    rect(2.5, 13, 19, 3.5, R(1.75, p, 1.75)),
    poly(
      [
        [8, 13],
        [8, 8.5],
        [15, 8.5],
        [15, 13],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M3.5 19.5L8.5 21M9.5 19.5L14.5 21M15.5 19.5L20.5 21'),
    path('M13.5 8.5L18.38 3.71'),
    path('M17 2.5L21 6'),
  ],
  'concrete-pump-truck': (p) => [
    poly(
      [
        [2.5, 17.5],
        [2.5, 11.5],
        [6, 11.5],
        [7.5, 14.5],
        [21.5, 14.5],
        [21.5, 17.5],
      ],
      [1, 1, 1, 1, 1, 1],
      p,
    ),
    round(6, 19.5, 2, p),
    round(17.5, 19.5, 2, p),
    pline(
      [
        [18, 14.5],
        [9, 10.5],
        [19.5, 7.5],
        [9, 3],
      ],
      [0, 0.5, 0.5, 0],
      p,
    ),
    path('M9 3C6 3 4.5 4.5 4.5 8.5'),
  ],
  'motor-grader': (p) => [
    path('M5 14.5C5 9.5 8 8.5 13.5 8.5'),
    poly(
      [
        [13.5, 14],
        [13.5, 4],
        [18.5, 4],
        [18.5, 9.5],
        [21.5, 9.5],
        [21.5, 14],
      ],
      [1, 1, 1, 1, 1, 1],
      p,
    ),
    path('M9.96 8.72L10.67 15.65'),
    poly(
      [
        [11.72, 14.4],
        [13.64, 16.01],
        [9.46, 20.98],
        [7.54, 19.38],
      ],
      [1.2, 1.2, 1.2, 1.2],
      p,
    ),
    round(5, 17, 2.5, p),
    round(15.5, 17, 2, p),
    round(19.5, 17, 2, p),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'mobile-crane': P(6, ['lift'], swing(2, [20, 2.5], 5)),
  'crawler-crane': P(5, ['swing'], swing(4, [21, 2.5], 6)),
  'skid-steer-loader': P(5, ['lift'], lift([3, 4], [12.25, 14.4], 1)),
  trencher: P(5, ['rattle'], rattle([2, 3], [15.76, 13.25], 0.8)),
  'pile-driver': P(
    5,
    ['press'],
    on(2, [16, 8], pulse(1, { y: 2, w: 0.6 })),
    on(3, [16, 17.4], pulse(1, { t: 0.35, w: 0.5, y: 0.8 })),
  ),
  'plate-compactor': P(3, ['rattle'], rattle(ALL, [12, 20.5], 0.8)),
  'tamping-rammer': P(6, ['rattle'], rattle([0, 1, 2, 3, 4], [11.5, 19.5], 1)),
  'power-trowel': P(5, ['rattle'], rattle(ALL, [12, 21], 0.8)),
  'concrete-pump-truck': P(5, ['lift'], swing(4, [9, 3], 6)),
  'motor-grader': P(7, ['rattle'], rattle(ALL, [12, 20.5], 0.8)),
}
