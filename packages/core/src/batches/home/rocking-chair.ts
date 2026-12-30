// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, pop, swing } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'rocking-chair': 'home',
  'knitting-basket': 'home',
  'crossword-page': 'home',
  'memory-cards-game': 'home',
  'retirement-home': 'home',
}

export const recipes: Record<string, Recipe> = {
  'rocking-chair': (p) => [
    pline(
      [
        [7, 3],
        [9, 14],
        [17, 14],
      ],
      [0, 2, 0],
      p,
    ),
    pline(
      [
        [8.12, 9],
        [16, 9],
        [17, 14],
      ],
      [0, 1, 0],
      p,
    ),
    path('M9.39 13.54L7 20.3'),
    path('M16 14L17 20.3'),
    path('M3 17.5c4 5 14 5 18 0'),
  ],
  'knitting-basket': (p) => [
    poly(
      [
        [4, 12],
        [20, 12],
        [18, 21],
        [6, 21],
      ],
      [2, 2, 2, 2],
      p,
    ),
    round(9.5, 8.5, 3.5, p),
    path('M14 12L20 3'),
    path('M17 12L12.5 3'),
    path('M4.9 16L19.1 16'),
  ],
  'crossword-page': () => [
    path('M3 7.5h9V3h4.5v4.5H21V12h-4.5v9H12v-9H3z'),
    path('M7.5 7.5V12M12 7.5V12M16.5 7.5V12M12 7.5h4.5M12 12h4.5M12 16.5h4.5'),
  ],
  'memory-cards-game': (p) => [
    rect(3, 3.5, 8, 8, R(1.5, p, 4)),
    rect(13, 3.5, 8, 8, R(1.5, p, 4)),
    rect(3, 13.5, 8, 7, R(1.5, p, 3.5)),
    rect(13, 13.5, 8, 7, R(1.5, p, 3.5)),
    poly(
      [
        [7, 5.5],
        [9, 7.5],
        [7, 9.5],
        [5, 7.5],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    poly(
      [
        [17, 15.5],
        [18.5, 17],
        [17, 18.5],
        [15.5, 17],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
  ],
  'retirement-home': (p) => [
    poly(
      [
        [3, 10],
        [12, 3],
        [21, 10],
        [21, 21],
        [3, 21],
      ],
      [2, 2, 2, 2, 2],
      p,
    ),
    path(
      'M12 17.5c-2.4-1.5-4-3.2-4-5.2c0-1.3 1-2.3 2.2-2.3c.8 0 1.5.5 1.8 1.2c.3-.7 1-1.2 1.8-1.2c1.2 0 2.2 1 2.2 2.3c0 2-1.6 3.7-4 5.2z',
    ),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'rocking-chair': P(5, ['rock'], swing(ALL, [12, 21], 10)),
  'knitting-basket': P(5, ['knit'], swing([2, 3], [15, 8], 8)),
  'crossword-page': P(2, ['solve'], pop(1, [12, 12], 0.06)),
  'memory-cards-game': P(6, ['flip'], pop([0, 4], [7, 7.5], 0.12), pop([3, 5], [17, 17], 0.12)),
  'retirement-home': P(2, ['care'], pop(1, [12, 14], 0.15)),
}
