// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, rattle } from '../../poses/dsl.ts'
import { path, pline, type Recipe, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  ambulance: 'transport',
}

export const recipes: Record<string, Recipe> = {
  ambulance: (p) => [
    pline(
      [
        [5, 17],
        [3, 17],
        [3, 6],
        [14, 6],
        [14, 17],
      ],
      [0, 1.5, 1.5, 1.5, 0],
      p,
    ),
    path('M9 17L15 17'),
    pline(
      [
        [14, 9.5],
        [18, 9.5],
        [21, 13],
        [21, 17],
        [19, 17],
      ],
      [0, 1, 1, 1, 0],
      p,
    ),
    round(7, 17, 2, p),
    round(17, 17, 2, p),
    path('M8.5 8.5v5M6 11h5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  ambulance: P(6, ['drive'], rattle(ALL, [12, 19], 0.8)),
}
