// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, press, swing } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'butcher-apron': 'tools',
  'knife-block': 'tools',
  'knife-sharpener': 'tools',
  'meat-tray': 'tools',
  'marinade-injector': 'tools',
  'meat-rail': 'tools',
}

export const recipes: Record<string, Recipe> = {
  'butcher-apron': () => [
    path('M8 7L16 7C16 10.5 17.5 12 20 12.5L20 21L4 21L4 12.5C6.5 12 8 10.5 8 7Z'),
    path('M9 7c0-6 6-6 6 0'),
    path('M9 10.5L9 21'),
    path('M12 10.5L12 21'),
    path('M15 10.5L15 21'),
  ],
  'knife-block': (p) => [
    poly(
      [
        [6.5, 14.5],
        [14.5, 7.5],
        [21, 16],
        [19.5, 20],
        [9, 20],
      ],
      [1, 1, 1, 1, 1],
      p,
    ),
    poly(
      [
        [3.07, 8.84],
        [5.34, 6.87],
        [9.93, 12.16],
        [7.66, 14.13],
      ],
      [0.75, 0.75, 0.75, 0.75],
      p,
    ),
    poly(
      [
        [6.57, 5.34],
        [8.84, 3.37],
        [13.43, 8.66],
        [11.16, 10.63],
      ],
      [0.75, 0.75, 0.75, 0.75],
      p,
    ),
    path('M9 17L18 12'),
  ],
  'knife-sharpener': (p) => [
    rect(2.5, 15.5, 19, 5.5, R(1.5, p, 2.75)),
    path('M10 10.5C13 6 17 3 21.5 2.5C21 7.5 18 11.5 13.5 13.5Z'),
    poly(
      [
        [2.2, 12.32],
        [11.6, 8.9],
        [12.8, 12.18],
        [3.4, 15.6],
      ],
      [1.75, 1.75, 1.75, 1.75],
      p,
    ),
  ],
  'meat-tray': (p) => [
    poly(
      [
        [3, 6.5],
        [21, 6.5],
        [19, 17.5],
        [5, 17.5],
      ],
      [2, 2, 2, 2],
      p,
    ),
    path('M8 10.5C9 8 14 8.5 15.5 10C17 12 15.5 15 12.5 14.5C10.5 14.2 10.5 13.5 9 14C7.5 14 7.5 12 8 10.5Z'),
    dot(10.5, 11.5),
  ],
  'marinade-injector': (p) => [
    poly(
      [
        [5.99, 13.06],
        [14.47, 4.58],
        [18.72, 8.82],
        [10.23, 17.3],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M8.46 15.53L3 21'),
    path('M15.5 8.5L19.5 4.5'),
    path('M17.5 2.5L21.5 6.5'),
    path('M9.52 9.53L12 12'),
    dot(6.5, 21),
  ],
  'meat-rail': () => [
    path('M2.5 3.5L21.5 3.5'),
    path('M8 3.5L8 7C11 7 11 11 8 11.28'),
    path('M16 3.5L16 7C19 7 19 11 16 11.28'),
    path('M7 11C11 12 12 15 11 18S9 21.5 8 21.5S7 20.5 5.5 20S3 17 3.5 15S5 11 7 11Z'),
    path('M15 11C19 12 20 15 19 18S17 21.5 16 21.5S15 20.5 13.5 20S11 17 11.5 15S13 11 15 11Z'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'butcher-apron': P(5, ['swing'], swing(ALL, [12, 2.5], 6)),
  'knife-block': P(4, ['lift'], lift(1, [6.5, 10.5], 1), lift(2, [10, 7], 1.2)),
  'knife-sharpener': P(3, ['swing'], swing([1, 2], [12, 12], 8)),
  'meat-tray': P(3, ['pop'], pop([1, 2], [11.89, 11.65], 0.12)),
  'marinade-injector': P(6, ['press'], press([2, 3], [18.5, 5.5], 1)),
  'meat-rail': P(5, ['swing'], swing([1, 3], [8, 3.5], 8), swing([2, 4], [16, 3.5], 8)),
}
