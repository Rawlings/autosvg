// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { lift, P, type PoseSpec } from '../../poses/dsl.ts'
import { pline, poly, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'school-backpack-books': 'learning',
}

export const recipes: Record<string, Recipe> = {
  'school-backpack-books': (p) => [
    rect(5, 9, 14, 12, R(3, p, 6)),
    pline(
      [
        [7.5, 9],
        [7.5, 3],
        [11, 3],
        [11, 9],
      ],
      [0, 1, 1, 0],
      p,
    ),
    poly(
      [
        [12.5, 9],
        [13.5, 4],
        [17, 4.7],
        [16, 9],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    pline(
      [
        [8.5, 21],
        [8.5, 15],
        [15.5, 15],
        [15.5, 21],
      ],
      [0, 1, 1, 0],
      p,
    ),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'school-backpack-books': P(4, ['bounce'], lift([1, 2], [12.2, 6], 1)),
}
