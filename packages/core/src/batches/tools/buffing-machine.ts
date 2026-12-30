// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, rattle } from '../../poses/dsl.ts'
import { path, pline, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'buffing-machine': 'tools',
  'dent-puller': 'tools',
}

export const recipes: Record<string, Recipe> = {
  'buffing-machine': (p) => [
    rect(3.5, 16.5, 13, 4, R(2, p, 2)),
    path('M10 16.5L10 13.5'),
    rect(5, 8, 10, 5.5, R(1, p, 2.75)),
    pline(
      [
        [15, 9],
        [21, 9],
        [21, 12],
        [15, 12],
      ],
      [0, 1.5, 1.5, 0],
      p,
    ),
    path('M10 8L10 4'),
    path('M7.5 4L12.5 4'),
  ],
  'dent-puller': (p) => [
    path('M5 18c0-4 3-6 7-6s7 2 7 6z'),
    path('M12 12L12 4'),
    path('M8 4L16 4'),
    rect(9.5, 7, 5, 3, R(1, p, 1.5)),
    path('M2.5 21L21.5 21'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'buffing-machine': P(6, ['rattle'], rattle(ALL, [12.25, 12.25], 0.8)),
  'dent-puller': P(5, ['bounce'], lift([0, 1, 2, 3], [12, 18], 1.5)),
}
