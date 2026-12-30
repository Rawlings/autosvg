// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, rattle, swing } from '../../poses/dsl.ts'
import { path, pline, type Recipe, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'running-figure': 'health',
  'swimming-figure': 'health',
}

export const recipes: Record<string, Recipe> = {
  'running-figure': (p) => [
    round(15, 4.5, 2, p),
    pline(
      [
        [6, 11],
        [9, 8.5],
        [13, 8.5],
        [15.5, 12],
        [19, 12],
      ],
      [0, 1, 1, 1, 0],
      p,
    ),
    pline(
      [
        [12.94, 8.61],
        [11, 14],
        [14.5, 16.5],
        [13, 21],
      ],
      [0, 1, 1, 0],
      p,
    ),
    pline(
      [
        [11.25, 13.92],
        [8.5, 17.5],
        [4, 17.5],
      ],
      [0, 1, 0],
      p,
    ),
  ],
  'swimming-figure': (p) => [
    round(16, 6.5, 2.5, p),
    pline(
      [
        [4, 11.5],
        [10, 6],
        [14, 11],
      ],
      [0, 1.5, 0],
      p,
    ),
    path(
      'M3 14.5C4.5 14.5 4.5 16 6 16S7.5 14.5 9 14.5S10.5 16 12 16S13.5 14.5 15 14.5S16.5 16 18 16S19.5 14.5 21 14.5',
    ),
    path(
      'M3 18.5C4.5 18.5 4.5 20 6 20S7.5 18.5 9 18.5S10.5 20 12 20S13.5 18.5 15 18.5S16.5 20 18 20S19.5 18.5 21 18.5',
    ),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'running-figure': P(4, ['run'], rattle(ALL, [11.5, 11.75], 1.2), swing(3, [11, 14], 10)),
  'swimming-figure': P(4, ['swim'], rattle([0, 1], [11.25, 7.75], 1), rattle([2, 3], [12, 17.25], -1)),
}
