// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { P, type PoseSpec, swing } from '../../poses/dsl.ts'
import { path, pline, type Recipe, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'rosette-badge': 'office',
}

export const recipes: Record<string, Recipe> = {
  'rosette-badge': (p) => [
    path(
      'M12 3.2C12.58 1.82 15.75 2.86 15.41 4.31C16.68 3.53 18.65 6.23 17.52 7.21C19 7.33 19 10.67 17.52 10.79C18.65 11.77 16.68 14.47 15.41 13.69C15.75 15.14 12.58 16.18 12 14.8C11.42 16.18 8.25 15.14 8.59 13.69C7.32 14.47 5.35 11.77 6.48 10.79C5 10.67 5 7.33 6.48 7.21C5.35 6.23 7.32 3.53 8.59 4.31C8.25 2.86 11.42 1.82 12 3.2z',
    ),
    round(12, 9, 2.5, p),
    pline(
      [
        [8.7, 14.39],
        [7, 21.5],
        [10, 19.5],
      ],
      [0, 0.5, 0],
      p,
    ),
    pline(
      [
        [15.3, 14.39],
        [17, 21.5],
        [14, 19.5],
      ],
      [0, 0.5, 0],
      p,
    ),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'rosette-badge': P(4, ['swing'], swing([2, 3], [12, 14], 6)),
}
