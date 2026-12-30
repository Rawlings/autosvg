// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { P, type PoseSpec, pop } from '../../poses/dsl.ts'
import { path, pline, type Recipe } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  hospital: 'places',
}

export const recipes: Record<string, Recipe> = {
  hospital: (p) => [
    pline(
      [
        [5, 21],
        [5, 4],
        [19, 4],
        [19, 21],
      ],
      [0, 2, 2, 0],
      p,
    ),
    path('M3 21L21 21'),
    path('M12 7.5v6M9 10.5h6'),
    pline(
      [
        [10, 21],
        [10, 17],
        [14, 17],
        [14, 21],
      ],
      [0, 1, 1, 0],
      p,
    ),
  ],
}

export const poses: Record<string, PoseSpec> = {
  hospital: P(4, ['pulse'], pop(2, [12, 10.5], 0.2)),
}
