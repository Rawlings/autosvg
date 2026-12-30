// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { P, type PoseSpec, pop, swing } from '../../poses/dsl.ts'
import { path, pline, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'pasta-machine': 'appliances',
  'pizza-oven': 'appliances',
}

export const recipes: Record<string, Recipe> = {
  'pasta-machine': (p) => [
    rect(3.5, 8, 13, 6.5, R(1.5, p, 3.25)),
    pline(
      [
        [6.5, 8],
        [6.5, 3],
        [13.5, 3],
        [13.5, 8],
      ],
      [0, 1, 1, 0],
      p,
    ),
    pline(
      [
        [16.5, 11],
        [20, 11],
        [20, 16],
      ],
      [0, 1, 0],
      p,
    ),
    round(20, 17.5, 1.5, p),
    path('M6.5 14.5C5.5 16 7.5 17.5 6.5 19M10 14.5C9 16 11 17.5 10 19M13.5 14.5C12.5 16 14.5 17.5 13.5 19'),
    path('M3 21.5L17 21.5'),
  ],
  'pizza-oven': (p) => [
    path('M3 20.5L3 15C3 10 7 6 12 6S21 10 21 15L21 20.5Z'),
    path('M7.5 20.5L7.5 17.5C7.5 15 9.5 13 12 13S16.5 15 16.5 17.5L16.5 20.5'),
    pline(
      [
        [15.5, 6.74],
        [15.5, 3],
        [18, 3],
        [18, 8.36],
      ],
      [0, 0.5, 0.5, 0],
      p,
    ),
    path('M12 15.5C13.2 16.5 13.8 17.3 13.8 18.2A1.8 1.8 0 0 1 10.2 18.2C10.2 17.3 10.8 16.5 12 15.5Z'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'pasta-machine': P(6, ['swing'], swing([2, 3], [16.5, 11], 25)),
  'pizza-oven': P(4, ['pop'], pop(3, [12, 20], 0.15)),
}
