// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, rattle, swing } from '../../poses/dsl.ts'
import { path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'laundry-chute': 'tools',
  'bellhop-hat': 'tools',
  'cambro-box': 'tools',
  trivet: 'tools',
  'garlic-press': 'tools',
}

export const recipes: Record<string, Recipe> = {
  'laundry-chute': (p) => [
    path('M6 3L6 8'),
    path('M18 3L18 8'),
    path('M3 3L21 3'),
    poly(
      [
        [10, 6],
        [14, 6],
        [17, 8],
        [15.8, 10],
        [14.5, 9.3],
        [14.5, 12.5],
        [9.5, 12.5],
        [9.5, 9.3],
        [8.2, 10],
        [7, 8],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    poly(
      [
        [4, 15],
        [20, 15],
        [18, 21],
        [6, 21],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
  ],
  'bellhop-hat': (p) => [
    poly(
      [
        [6, 6],
        [18, 6],
        [19, 15],
        [5, 15],
      ],
      [2, 2, 2, 2],
      p,
    ),
    path('M5.4 11.5L18.6 11.5'),
    path('M5 15C7 22.5 17 22.5 19 15'),
    round(12, 4.5, 1.5, p),
  ],
  'cambro-box': (p) => [
    rect(3, 4, 18, 4, R(1.5, p, 2)),
    rect(4, 8, 16, 13, R(2.5, p, 6.5)),
    path('M8 8L8 11.5'),
    path('M16 8L16 11.5'),
    path('M9 16L15 16'),
  ],
  trivet: (p) => [
    path('M6 5L18 5L18 9C18 11 16.5 12 15 12L9 12C7.5 12 6 11 6 9Z'),
    path('M3 6L6 6'),
    path('M18 6L21 6'),
    rect(4, 14.5, 16, 2.5, R(1.2, p, 1.25)),
    path('M7 17L7 19'),
    path('M17 17L17 19'),
  ],
  'garlic-press': (p) => [
    poly(
      [
        [3, 11],
        [12, 11],
        [21, 13],
        [21, 15.5],
        [11, 14.5],
        [10, 17.5],
        [4, 17.5],
      ],
      [1, 1, 1, 1, 1, 1, 1],
      p,
    ),
    poly(
      [
        [8, 8.5],
        [19, 3],
        [20.5, 6],
        [12, 11],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M5 19.5L4.5 21'),
    path('M7 19.5L7 21.5'),
    path('M9 19.5L9.5 21'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'laundry-chute': P(5, ['lift'], lift(3, [12, 6], -1.2)),
  'bellhop-hat': P(4, ['lift'], lift(ALL, [12, 20.63], 1)),
  'cambro-box': P(5, ['rattle'], rattle(ALL, [12, 21], 0.8)),
  trivet: P(6, ['lift'], lift([0, 1, 2], [12, 12], 1)),
  'garlic-press': P(5, ['press'], swing(1, [12, 11], 8)),
}
