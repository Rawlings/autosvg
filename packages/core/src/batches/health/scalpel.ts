// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, rattle, swing } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  scalpel: 'health',
  'pill-bottle': 'health',
  'blister-pack': 'health',
  'mortar-pestle': 'health',
  'blood-bag': 'health',
  'eye-dropper': 'health',
}

export const recipes: Record<string, Recipe> = {
  scalpel: (p) => [
    poly(
      [
        [4.22, 18.36],
        [12, 10.59],
        [14.12, 12.71],
        [6.34, 20.49],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M12 10.59L14.83 7.76C16.95 5.64 18.72 4.58 19.78 4.93C20.84 8.11 18.36 11.29 14.12 12.71Z'),
  ],
  'pill-bottle': (p) => [
    rect(6, 3, 12, 4, R(1, p, 2)),
    path('M7 7v12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2V7'),
    path('M7 11L17 11'),
    path('M7 17L17 17'),
  ],
  'blister-pack': (p) => [
    rect(5, 2.5, 14, 19, R(3, p, 7)),
    round(9, 6.5, 1.5, p),
    round(15, 6.5, 1.5, p),
    round(9, 12, 1.5, p),
    round(15, 12, 1.5, p),
    round(9, 17.5, 1.5, p),
    round(15, 17.5, 1.5, p),
  ],
  'mortar-pestle': () => [
    path('M4 11h16c0 4.5-3.5 8-8 8s-8-3.5-8-8z'),
    path('M8.5 21L15.5 21'),
    path('M12 11L17 4C18.5 2 21.5 4.3 20 6.2L16 11'),
  ],
  'blood-bag': (p) => [
    poly(
      [
        [6, 6],
        [9, 6],
        [9, 2.5],
        [15, 2.5],
        [15, 6],
        [18, 6],
        [18, 17],
        [6, 17],
      ],
      [2, 2, 2, 2, 2, 2, 2, 2],
      p,
    ),
    path('M11 5L13 5'),
    path('M6 11.5C8 10 10 10 12 11.5S16 13 18 11.5'),
    path('M12 17C12 20 13.5 21.5 15.5 21.5S18.5 20 18.5 19'),
  ],
  'eye-dropper': (p) => [
    path('M14.06 5.9L15.83 4.14C17.03 2.93 18.73 2.79 19.72 3.78S20.57 6.47 19.36 7.67L17.6 9.44'),
    poly(
      [
        [12.65, 4.49],
        [19.01, 10.85],
        [17.24, 12.62],
        [10.88, 6.26],
      ],
      [1, 1, 1, 1],
      p,
    ),
    pline(
      [
        [12.65, 8.03],
        [8.76, 11.91],
        [8.05, 15.45],
        [11.59, 14.74],
        [15.47, 10.85],
      ],
      [0, 1, 1, 1, 0],
      p,
    ),
    path('M5.5 16C6.5 17.4 7.2 18.3 7.2 19.2C7.2 20.2 6.4 20.8 5.5 20.8S3.8 20.2 3.8 19.2C3.8 18.3 4.5 17.4 5.5 16Z'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  scalpel: P(2, ['slice'], lift(ALL, [12.43, 12.36], 1.2)),
  'pill-bottle': P(4, ['rattle'], rattle(ALL, [12, 21], 1)),
  'blister-pack': P(7, ['pop'], pop(1, [9, 6.5], 0.2)),
  'mortar-pestle': P(3, ['grind'], swing(2, [14, 11], -12)),
  'blood-bag': P(4, ['sway'], swing(ALL, [12.25, 2.5], 5)),
  'eye-dropper': P(4, ['drip'], lift(3, [5.5, 18.4], 1)),
}
