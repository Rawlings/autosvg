// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, pop, rattle } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'duplex-house': 'buildings',
  'tiny-house': 'buildings',
  'mobile-home': 'buildings',
}

export const recipes: Record<string, Recipe> = {
  'duplex-house': (p) => [
    pline(
      [
        [2.5, 10],
        [7.25, 5],
        [12, 10],
        [16.75, 5],
        [21.5, 10],
      ],
      [0, 1, 1, 1, 0],
      p,
    ),
    pline(
      [
        [4, 8.5],
        [4, 19],
        [20, 19],
        [20, 8.5],
      ],
      [0, 1, 1, 0],
      p,
    ),
    path('M12 9.55L12 19'),
    path('M7 19L7 14.5L9 14.5L9 19'),
    path('M15 19L15 14.5L17 14.5L17 19'),
  ],
  'tiny-house': (p) => [
    poly(
      [
        [5, 8.5],
        [12, 3],
        [19, 8.5],
        [19, 17],
        [5, 17],
      ],
      [1, 1, 1, 1, 1],
      p,
    ),
    rect(7.5, 11, 3.5, 6, R(0.5, p, 1.75)),
    rect(13.5, 11, 3, 3, R(0.5, p, 1.5)),
    round(9, 19.5, 2, p),
    round(15, 19.5, 2, p),
  ],
  'mobile-home': (p) => [
    rect(2.5, 4.5, 16, 11, R(1.5, p, 5.5)),
    path('M18.5 13.5L21.5 13.5'),
    rect(5, 7.5, 3.5, 3.5, R(0.5, p, 1.75)),
    rect(11.5, 7.5, 3.5, 8, R(0.5, p, 1.75)),
    round(6.5, 17.5, 2, p),
    round(14.5, 17.5, 2, p),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'duplex-house': P(5, ['pop'], pop(ALL, [12, 19], 0.1)),
  'tiny-house': P(5, ['rattle'], rattle(ALL, [12, 21.5], 0.8)),
  'mobile-home': P(6, ['rattle'], rattle(ALL, [12, 19.5], 0.8)),
}
