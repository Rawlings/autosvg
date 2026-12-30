// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, press, rattle } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'tortilla-press': 'tools',
  molinillo: 'tools',
}

export const recipes: Record<string, Recipe> = {
  'tortilla-press': (p) => [
    rect(2.5, 16, 15, 4, R(2, p, 2)),
    poly(
      [
        [3.04, 14.2],
        [16.64, 7.86],
        [18.12, 11.03],
        [4.52, 17.37],
      ],
      [1.7, 1.7, 1.7, 1.7],
      p,
    ),
    pline(
      [
        [17.5, 18],
        [20, 18],
        [21.5, 4.5],
      ],
      [0, 1, 0],
      p,
    ),
    path('M17.26 11L20.8 11'),
  ],
  molinillo: (p) => [
    rect(10.5, 2.5, 3, 8.5, R(1.5, p, 1.5)),
    path('M12 11C15.5 11 17.5 13 17.5 16.5S15 21.5 12 21.5S6.5 20 6.5 16.5S8.5 11 12 11Z'),
    path('M6.8 14.5L17.2 14.5'),
    path('M6.8 18.5L17.2 18.5'),
    path('M12 14.5L12 18.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'tortilla-press': P(4, ['press'], press(1, [10.58, 12.61], 1)),
  molinillo: P(5, ['rattle'], rattle(ALL, [12, 2.5], 0.8)),
}
