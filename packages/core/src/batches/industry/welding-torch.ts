// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, pop, press, swing } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'welding-torch': 'industry',
  'mig-welder': 'industry',
  'tig-torch': 'industry',
  'welding-electrode': 'industry',
}

export const recipes: Record<string, Recipe> = {
  'welding-torch': (p) => [
    poly(
      [
        [18.12, 2.34],
        [21.66, 5.88],
        [13.88, 13.66],
        [10.34, 10.12],
      ],
      [2, 2, 2, 2],
      p,
    ),
    path('M12.11 11.89C11 13 8.5 12 8 15'),
    poly(
      [
        [6, 14.5],
        [10, 15.5],
        [9, 18.5],
        [6.5, 18],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M6 20L5 21.5'),
    path('M4.5 18L2.5 18.5'),
    path('M9 20.5L10 21.5'),
  ],
  'mig-welder': (p) => [
    rect(2.5, 7, 13, 12, R(2, p, 6)),
    round(9, 13, 3.5, p),
    dot(9, 13),
    path('M5 19L5 20.5'),
    path('M13 19L13 20.5'),
    path('M15.5 15C21.5 15 16.5 4 21.5 4L21.5 8.5'),
  ],
  'tig-torch': (p) => [
    poly(
      [
        [4.5, 5],
        [8.5, 4],
        [8.5, 10],
        [4.5, 9],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    rect(8.5, 4, 6, 6, R(1, p, 3)),
    path('M14.5 5C17.5 5 20.5 6 21.5 7C20.5 8 17.5 9 14.5 9Z'),
    rect(9.5, 10, 4, 10, R(1.5, p, 2)),
    path('M2.5 7L4.5 7'),
  ],
  'welding-electrode': (p) => [
    poly(
      [
        [17.95, 3.22],
        [20.78, 6.05],
        [11.59, 15.24],
        [8.76, 12.41],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M10.17 13.83L6.28 17.72'),
    path('M4 12.5L6 14'),
    path('M11.5 20.5L10 18.5'),
    path('M4 20L5 19'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'welding-torch': P(6, ['spark'], pop([3, 4, 5], [6.25, 19.75], 0.2)),
  'mig-welder': P(6, ['feed'], swing([1, 2], [9, 13], 20)),
  'tig-torch': P(5, ['arc'], press(ALL, [2.5, 12], 0.8)),
  'welding-electrode': P(5, ['spark'], pop([2, 3, 4], [7.75, 16.5], 0.25)),
}
