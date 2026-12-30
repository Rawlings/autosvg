// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, rattle } from '../../poses/dsl.ts'
import { path, pline, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'industrial-vacuum': 'industry',
  'floor-scrubber': 'industry',
}

export const recipes: Record<string, Recipe> = {
  'industrial-vacuum': (p) => [
    rect(3, 8.5, 11, 9, R(1.5, p, 4.5)),
    path('M4 8.5C4 1.5 13 1.5 13 8.5'),
    round(5.5, 19, 1.5, p),
    round(11.5, 19, 1.5, p),
    path('M14 12L15.5 12C17.5 12 19 13.5 19 15.5L19 19.5'),
    path('M16.5 19.5L21.5 19.5'),
  ],
  'floor-scrubber': (p) => [
    path('M3.5 17v-4a3 3 0 0 1 3-3h5a2.5 2.5 0 0 1 2.5 2.5V17z'),
    rect(2.5, 17, 12.5, 4, R(2, p, 2)),
    pline(
      [
        [14, 13],
        [18, 4],
        [21.5, 4],
      ],
      [0, 1, 0],
      p,
    ),
    round(18.5, 18.5, 2.5, p),
    path('M14 15.5L16.73 16.73'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'industrial-vacuum': P(6, ['rattle'], rattle(ALL, [12.25, 20.5], 0.8)),
  'floor-scrubber': P(5, ['rattle'], rattle(ALL, [12, 21], 0.8)),
}
