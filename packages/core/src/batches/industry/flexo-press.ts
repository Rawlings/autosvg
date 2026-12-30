// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, flicker, lift, P, type PoseSpec, rattle, swing } from '../../poses/dsl.ts'
import { path, pline, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'flexo-press': 'industry',
  'paper-trimmer': 'industry',
  'folding-machine': 'industry',
  'dock-leveler': 'industry',
}

export const recipes: Record<string, Recipe> = {
  'flexo-press': (p) => [
    round(14, 9, 5.5, p),
    round(6, 9, 2.5, p),
    round(14, 9, 1, p),
    path('M2.5 17.5L21.5 17.5'),
    round(7, 17.5, 0.5, p),
    rect(10.5, 17.5, 7, 4, R(1, p, 2)),
  ],
  'paper-trimmer': (p) => [
    rect(3.5, 15.5, 18, 5.5, R(1.5, p, 2.75)),
    path('M19.5 15.5L5 5'),
    path('M5 5L3 3.5'),
    path('M6.5 15.5L6.5 12.5L14.5 12.5L14.5 15.5'),
  ],
  'folding-machine': (p) => [
    rect(3, 10, 14, 11, R(2.5, p, 5.5)),
    round(7.5, 15.5, 1.5, p),
    round(12.5, 15.5, 1.5, p),
    path('M3.5 3.5L9 10'),
    path('M17 14L21.5 14L17.5 17.5L21.5 17.5L17 21'),
  ],
  'dock-leveler': (p) => [
    rect(2.5, 13, 7, 8.5, R(1, p, 3.5)),
    pline(
      [
        [9.21, 13.29],
        [18, 9],
        [21.5, 10.5],
      ],
      [0, 0.5, 0],
      p,
    ),
    path('M14 10.91L14 21.5'),
    path('M11.5 21.5L21.5 21.5'),
    path('M6 3v6M4 5l2-2 2 2'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'flexo-press': P(6, ['flicker'], flicker([0, 2], [14, 9])),
  'paper-trimmer': P(4, ['swing'], swing([1, 2], [19.5, 15.5], 8)),
  'folding-machine': P(5, ['rattle'], rattle(ALL, [12.25, 21], 0.8)),
  'dock-leveler': P(5, ['lift'], lift(1, [9.21, 11.17], 1)),
}
