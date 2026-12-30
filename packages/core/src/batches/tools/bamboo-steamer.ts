// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, on, P, type PoseSpec, ramp, swing, withStates } from '../../poses/dsl.ts'
import { path, poly, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'bamboo-steamer': 'tools',
  'wok-spatula': 'tools',
}

export const recipes: Record<string, Recipe> = {
  'bamboo-steamer': (p) => [
    path('M3 8.5C5 5.5 8.5 4.5 12 4.5S19 5.5 21 8.5Z'),
    rect(3, 8.5, 18, 5.5, R(1, p, 2.75)),
    rect(3, 14, 18, 5.5, R(1, p, 2.75)),
    path('M8 11.5L16 11.5'),
    path('M8 17L16 17'),
  ],
  'wok-spatula': (p) => [
    path(
      'M10.9 10.98L13.02 13.1C15 15.79 15.21 18.55 13.09 21.23C8.57 20.1 3.9 15.43 2.77 10.91C5.45 8.79 8.21 9 10.9 10.98Z',
    ),
    path('M6.3 12.04C7.08 14.37 9.63 16.92 11.96 17.7'),
    path('M11.96 12.04L16.56 7.44'),
    poly(
      [
        [19.71, 2.14],
        [21.83, 4.26],
        [17.59, 8.51],
        [15.47, 6.38],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'bamboo-steamer': withStates(P(5, ['lift', 'open'], lift(0, [12, 6.5], 1), on(0, [21, 8.5], ramp(2, { r: 12 }))), [
    'open',
  ]),
  'wok-spatula': P(4, ['toss'], swing(ALL, [21.21, 2.76], 8)),
}
