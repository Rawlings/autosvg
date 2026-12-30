// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, rattle } from '../../poses/dsl.ts'
import { pline, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'bottom-bracket': 'transport',
}

export const recipes: Record<string, Recipe> = {
  'bottom-bracket': (p) => [
    rect(8.5, 8, 7, 8, R(0.5, p, 3.5)),
    rect(6, 6, 2.5, 12, R(1, p, 1.25)),
    rect(15.5, 6, 2.5, 12, R(1, p, 1.25)),
    pline(
      [
        [6, 10.5],
        [2.5, 10.5],
        [2.5, 13.5],
        [6, 13.5],
      ],
      [0, 1, 1, 0],
      p,
    ),
    pline(
      [
        [18, 10.5],
        [21.5, 10.5],
        [21.5, 13.5],
        [18, 13.5],
      ],
      [0, 1, 1, 0],
      p,
    ),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'bottom-bracket': P(5, ['rattle'], rattle(ALL, [12, 12], 0.8)),
}
