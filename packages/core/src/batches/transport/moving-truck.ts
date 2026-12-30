// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec } from '../../poses/dsl.ts'
import { path, pline, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'moving-truck': 'transport',
  'furniture-dolly': 'transport',
}

export const recipes: Record<string, Recipe> = {
  'moving-truck': (p) => [
    pline(
      [
        [14.5, 15.5],
        [2.5, 15.5],
        [2.5, 5],
        [14.5, 5],
        [14.5, 15.5],
        [21.5, 15.5],
        [21.5, 12],
        [18.5, 8],
        [14.5, 8],
      ],
      [0, 1, 1, 1, 1, 1, 1, 1, 0],
      p,
    ),
    round(6.5, 17.5, 2, p),
    round(17.5, 17.5, 2, p),
    path('M5.5 10.5L10.59 10.5'),
    pline(
      [
        [8.5, 8],
        [11, 10.5],
        [8.5, 13],
      ],
      [0, 1, 0],
      p,
    ),
  ],
  'furniture-dolly': (p) => [
    rect(3.5, 13, 17, 3.5, R(1.5, p, 1.75)),
    round(7, 19, 2, p),
    round(17, 19, 2, p),
    rect(7, 4, 10, 9, R(1.5, p, 4.5)),
    pline(
      [
        [10, 4],
        [10, 7],
        [14, 7],
        [14, 4],
      ],
      [0, 1, 1, 0],
      p,
    ),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'moving-truck': P(5, ['drive'], lift(ALL, [12, 19.5], 1)),
  'furniture-dolly': P(5, ['roll'], lift(ALL, [12, 21], 1)),
}
