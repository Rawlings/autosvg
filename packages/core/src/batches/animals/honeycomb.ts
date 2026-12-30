// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { P, type PoseSpec, pop, swing } from '../../poses/dsl.ts'
import { path, poly, type Recipe } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  honeycomb: 'animals',
  'queen-bee': 'animals',
}

export const recipes: Record<string, Recipe> = {
  honeycomb: (p) => [
    poly(
      [
        [8, 4],
        [12, 6.3],
        [12, 10.9],
        [8, 13.2],
        [4, 10.9],
        [4, 6.3],
      ],
      [1, 1, 1, 1, 1, 1],
      p,
    ),
    poly(
      [
        [16, 4],
        [20, 6.3],
        [20, 10.9],
        [16, 13.2],
        [12, 10.9],
        [12, 6.3],
      ],
      [1, 1, 1, 1, 1, 1],
      p,
    ),
    poly(
      [
        [12, 10.9],
        [16, 13.2],
        [16, 17.8],
        [12, 20.1],
        [8, 17.8],
        [8, 13.2],
      ],
      [1, 1, 1, 1, 1, 1],
      p,
    ),
  ],
  'queen-bee': (p) => [
    poly(
      [
        [7.5, 6.5],
        [7.5, 2.5],
        [10, 4.5],
        [12, 2.5],
        [14, 4.5],
        [16.5, 2.5],
        [16.5, 6.5],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M12 9C14.5 9 16 11 16 14.5S13.5 21.5 12 21.5S8 18 8 14.5S9.5 9 12 9Z'),
    path('M8.11 13L15.89 13'),
    path('M8.45 17L15.55 17'),
    path('M8.5 11.5C5.5 9 2.5 9.5 2.5 12S5.5 15.5 8 14.5M15.5 11.5C18.5 9 21.5 9.5 21.5 12S18.5 15.5 16 14.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  honeycomb: P(3, ['pop'], pop(2, [12, 15.5], 0.12)),
  'queen-bee': P(5, ['swing'], swing(4, [12, 12], 8)),
}
