// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, on, P, type PoseSpec, pulse, ramp, swing, wave, withStates } from '../../poses/dsl.ts'
import { path, pline, poly, type Recipe } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'spider-strainer': 'tools',
  'takeout-box': 'tools',
  'lazy-susan': 'tools',
  'porcelain-spoon': 'tools',
  gaiwan: 'tools',
}

export const recipes: Record<string, Recipe> = {
  'spider-strainer': () => [
    path(
      'M10.41 7.03C14.79 7.03 18.37 9.51 18.37 12.5S14.79 17.97 10.41 17.97S2.45 15.48 2.45 12.5S6.03 7.03 10.41 7.03z',
    ),
    path('M2.45 12.5C2.75 18.27 6.13 20.95 10.41 20.95S18.07 18.27 18.37 12.5'),
    path(
      'M10.41 10.01C12.3 10.01 13.89 11.1 13.89 12.5S12.3 14.98 10.41 14.98S6.93 13.89 6.93 12.5S8.52 10.01 10.41 10.01z',
    ),
    path('M10.41 7.03L10.41 17.97M3.54 9.76L17.27 15.23M17.27 9.76L3.54 15.23'),
    path('M16.08 8.62L21.55 3.05'),
  ],
  'takeout-box': (p) => [
    poly(
      [
        [3.5, 11.64],
        [13.89, 11.64],
        [12.94, 21.55],
        [4.92, 21.55],
      ],
      [0.94, 0.94, 0.94, 0.94],
      p,
    ),
    pline(
      [
        [13.89, 11.64],
        [20.5, 10.22],
        [19.08, 19.66],
        [12.72, 21.31],
      ],
      [0, 0.57, 0.57, 0],
      p,
    ),
    pline(
      [
        [3.87, 11.96],
        [8.22, 8.33],
        [17.67, 6.91],
        [20.5, 10.22],
      ],
      [0, 0.57, 0.57, 0],
      p,
    ),
    pline(
      [
        [8.22, 8.33],
        [13.89, 11.64],
        [17.67, 6.91],
      ],
      [0, 0.38, 0],
      p,
    ),
    path('M13.89 11.64L16.72 17.3L20.5 10.22'),
    path('M8.22 8.33C7.75 1.25 18.14 0.3 17.67 6.91'),
  ],
  'lazy-susan': (p) => [
    path(
      'M4.44 12.87C3.5 13.1 2.5 13.9 2.5 15C2.5 16.9 6.8 18.5 12 18.5S21.5 16.9 21.5 15C21.5 13.9 20.5 13.1 19.56 12.87',
    ),
    pline(
      [
        [7.5, 18],
        [7.5, 21.5],
        [16.5, 21.5],
        [16.5, 18],
      ],
      [0, 0.5, 0.5, 0],
      p,
    ),
    path('M4 10.5L11 10.5C11 13.3 9.5 15 7.5 15S4 13.3 4 10.5ZM5 10.5C5 7.5 10 7.5 10 10.5'),
    path('M13 10.5L20 10.5C20 13.3 18.5 15 16.5 15S13 13.3 13 10.5ZM14.5 10.5L16 8L18.5 10.5'),
    path('M8 5C10.5 3 13.5 3 16 5M16 2.5L16 5L13.5 5'),
  ],
  'porcelain-spoon': () => [
    path(
      'M3 13C3 12 4 11.5 5.5 11.5L11 11.5C13 11.5 14 11 15 9.5L18 5C19 3.8 21 5 20.2 6.5L16.5 12.5C15 16.5 13 18.5 9 18.5C5 18.5 3 16 3 13Z',
    ),
    path('M5.5 13.5C7 15 11.5 15 13 13.5'),
  ],
  gaiwan: () => [
    path('M5 10L19 10C18.5 14.5 16 17.5 14 18L10 18C8 17.5 5.5 14.5 5 10Z'),
    path('M5 10C5 7 8 5.5 12 5.5S19 7 19 10'),
    path('M10 5.63L10 3.5L14 3.5L14 5.63'),
    path('M2.5 18L21.5 18C20.5 20.5 18 21.5 16.5 21.5L7.5 21.5C6 21.5 3.5 20.5 2.5 18Z'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'spider-strainer': P(5, ['toss'], swing(ALL, [21.55, 3.05], 6)),
  'takeout-box': P(6, ['wobble'], swing(ALL, [12.07, 21.55], 5)),
  'lazy-susan': P(
    5,
    ['spin'],
    on([2, 3], [12, 11.5], wave(1, { n: 2, x: 1 })),
    on(4, [12, 3.75], pulse(1, { t: 0.2, w: 0.6, r: 12 })),
  ),
  'porcelain-spoon': P(2, ['tip'], swing(ALL, [11.69, 18.5], 8)),
  gaiwan: withStates(P(4, ['lift', 'open'], lift([1, 2], [12, 6.75], 1), on([1, 2], [20, 10], ramp(2, { r: 14 }))), [
    'open',
  ]),
}
