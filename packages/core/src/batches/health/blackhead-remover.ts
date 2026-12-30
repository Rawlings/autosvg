// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, swing } from '../../poses/dsl.ts'
import { path, poly, type Recipe } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'blackhead-remover': 'health',
  'dermaplaning-blade': 'health',
  'moxa-stick': 'health',
}

export const recipes: Record<string, Recipe> = {
  'blackhead-remover': (p) => [
    path('M19.07 4.93A3 3 45 1 1 14.83 9.17A3 3 45 1 1 19.07 4.93Z'),
    path('M14.83 9.17L13.77 10.23'),
    poly(
      [
        [12.71, 9.17],
        [15.18, 11.65],
        [10.23, 16.6],
        [7.76, 14.12],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M8.82 15.18L7.76 16.24'),
    path('M7.76 16.24C9.38 17.87 6.2 21.05 4.58 19.42S6.13 14.62 7.76 16.24Z'),
  ],
  'dermaplaning-blade': (p) => [
    poly(
      [
        [15.54, 3.1],
        [18.36, 5.93],
        [11.29, 13],
        [8.46, 10.17],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M17.3 6.99L17.66 7.34A2 2 45 0 1 17.66 10.17L7.4 20.42A1.25 1.25 45 0 1 5.64 18.66L11.29 12.59'),
  ],
  'moxa-stick': (p) => [
    poly(
      [
        [13.83, 8.34],
        [17.01, 11.53],
        [7.11, 21.42],
        [3.93, 18.24],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M11 11.17L14.18 14.35'),
    path('M16 8C14.5 6.5 17 5.5 15.5 3.5M19.5 9.5C18 8 20.5 7 19 5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'blackhead-remover': P(5, ['press'], lift(ALL, [12.08, 11.92], 1)),
  'dermaplaning-blade': P(2, ['swing'], swing(ALL, [11.8, 12.11], 10)),
  'moxa-stick': P(3, ['swing'], swing(2, [17.5, 9.5], 8)),
}
