// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, rattle, swing } from '../../poses/dsl.ts'
import { path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'door-chain': 'home',
  'balcony-rail': 'home',
  'rollaway-bed': 'home',
}

export const recipes: Record<string, Recipe> = {
  'door-chain': (p) => [
    rect(2.5, 5, 4, 8, R(1.5, p, 2)),
    rect(17.5, 5, 4, 8, R(1.5, p, 2)),
    poly(
      [
        [7.73, 11.21],
        [10.95, 15.04],
        [8.27, 17.29],
        [5.05, 13.46],
      ],
      [1.75, 1.75, 1.75, 1.75],
      p,
    ),
    rect(9.5, 16, 5, 3.5, R(1.75, p, 1.75)),
    poly(
      [
        [13.05, 15.04],
        [16.27, 11.21],
        [18.95, 13.46],
        [15.73, 17.29],
      ],
      [1.75, 1.75, 1.75, 1.75],
      p,
    ),
  ],
  'balcony-rail': () => [
    path('M7.5 11.5L7.5 7.5C7.5 1.5 16.5 1.5 16.5 7.5L16.5 11.5'),
    path('M2.5 11.5L21.5 11.5'),
    path('M2.5 20L21.5 20'),
    path('M5 11.5L5 20'),
    path('M9.7 11.5L9.7 20'),
    path('M14.3 11.5L14.3 20'),
    path('M19 11.5L19 20'),
  ],
  'rollaway-bed': (p) => [
    rect(3, 9, 18, 4.5, R(1.5, p, 2.25)),
    path('M3 3.5L3 11'),
    rect(5, 5.5, 5.5, 3.5, R(1, p, 1.75)),
    path('M6 13.5L6 16.5'),
    path('M18 13.5L18 16.5'),
    round(6, 18.5, 2, p),
    round(18, 18.5, 2, p),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'door-chain': P(5, ['swing'], swing([2, 3, 4], [12, 9], 6)),
  'balcony-rail': P(7, ['lift'], lift(ALL, [12, 20], 0.8)),
  'rollaway-bed': P(7, ['rattle'], rattle(ALL, [12, 12], 1)),
}
