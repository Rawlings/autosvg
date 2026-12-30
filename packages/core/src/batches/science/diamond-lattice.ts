// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, flicker, P, type PoseSpec, pop } from '../../poses/dsl.ts'
import { path, pline, type Recipe, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'diamond-lattice': 'science',
  'alchemy-still': 'science',
}

export const recipes: Record<string, Recipe> = {
  'diamond-lattice': (p) => [
    round(12, 4.5, 2, p),
    round(4.5, 11, 2, p),
    round(19.5, 11, 2, p),
    round(12, 19.5, 2, p),
    round(10.5, 12, 2, p),
    path(
      'M10.5 5.8L6 9.7M13.5 5.8L18 9.7M6 12.3L10.5 18.2M18 12.3L13.5 18.2M11.7 6.5L10.8 10M6.5 11.2L8.5 11.7M12.5 12L17.5 11.2M11 14L11.6 17.5',
    ),
  ],
  'alchemy-still': (p) => [
    round(7.5, 15.5, 5, p),
    path('M5.5 10.9C4.5 8.5 5 5 7.5 3.5C9.5 2.3 12 3.5 11.5 6L11.2 7.5L9.5 10.9'),
    pline(
      [
        [11.5, 5.5],
        [18.5, 13],
        [18.5, 15.5],
      ],
      [0, 1, 0],
      p,
    ),
    round(18.5, 18.5, 3, p),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'diamond-lattice': P(6, ['pop'], pop(ALL, [12, 12], 0.08)),
  'alchemy-still': P(4, ['flicker'], flicker(3, [18.5, 21.5])),
}
