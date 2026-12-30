// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, rattle } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  checkbook: 'shopping',
  invoice: 'shopping',
  'contract-signing': 'shopping',
  ledger: 'shopping',
  'euro-sign': 'shopping',
  'pound-sign': 'shopping',
  'yen-sign': 'shopping',
  'bitcoin-sign': 'shopping',
  'gold-bars': 'shopping',
}

export const recipes: Record<string, Recipe> = {
  checkbook: (p) => [
    rect(3, 5.5, 18, 13, R(2, p, 6.5)),
    path('M7 5.5L7 18.5'),
    path('M10 10L18 10'),
    path('M10 15c1-2 2-2 2.5-.5s1.5 1 2.5 0 2 .5 3 0'),
  ],
  invoice: () => [
    path('M6 3h8l4 4v14H6z'),
    path('M14 3v4h4'),
    path(
      'M14 11.5C13.5 11 12.8 10.7 12 10.7C10.8 10.7 10 11.3 10 12.2C10 14.1 14 13.1 14 15C14 15.9 13.2 16.5 12 16.5C11.2 16.5 10.5 16.2 10 15.7',
    ),
    path('M12 9.2L12 10.7'),
    path('M12 16.5L12 18'),
  ],
  'contract-signing': (p) => [
    pline(
      [
        [10, 21],
        [5, 21],
        [4, 20],
        [4, 4],
        [5, 3],
        [14, 3],
        [15, 4],
        [15, 8],
      ],
      [0, 1, 1, 1, 1, 1, 1, 0],
      p,
    ),
    path('M7 8L12 8'),
    path('M7 12L10 12'),
    poly(
      [
        [12, 18],
        [18, 12],
        [20.5, 14.5],
        [14.5, 20.5],
        [12, 21],
      ],
      [1, 1, 1, 1, 1],
      p,
    ),
  ],
  ledger: (p) => [
    rect(2.5, 5, 19, 14, R(2, p, 7)),
    path('M12 5L12 19'),
    path('M2.5 9L21.5 9'),
    path('M5 12.5h4.5M5 15.5h4.5'),
    path('M14.5 12.5H19M14.5 15.5H19'),
  ],
  'euro-sign': () => [path('M19.5 5.5A8 8 0 1 0 19.5 18.5'), path('M4.5 10L14 10'), path('M4.5 14L14 14')],
  'pound-sign': () => [
    path('M17.5 6.5C16.5 4.5 15 3.5 13 3.5C10 3.5 8.5 5.5 8.5 8C8.5 10 9.5 11.5 9.5 14C9.5 17 8 18.8 6 20.5L18.5 20.5'),
    path('M6 12.5L14 12.5'),
  ],
  'yen-sign': () => [
    path('M6 3.5L12 12L18 3.5'),
    path('M12 12L12 20.5'),
    path('M7 12.5L17 12.5'),
    path('M7 16.5L17 16.5'),
  ],
  'bitcoin-sign': () => [
    path('M7 5L12.5 5C17.2 5 17.2 12 12.5 12L7 12L13.5 12C18.2 12 18.2 19 13.5 19L7 19'),
    path('M7 5L7 19'),
    path('M9.5 3L9.5 5'),
    path('M9.5 19L9.5 21'),
    path('M13 3L13 5'),
    path('M13 19L13 21'),
  ],
  'gold-bars': (p) => [
    poly(
      [
        [7.5, 5],
        [16.5, 5],
        [18.5, 11.5],
        [5.5, 11.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
    poly(
      [
        [4, 14],
        [9.5, 14],
        [11, 20],
        [2.5, 20],
      ],
      [1, 1, 1, 1],
      p,
    ),
    poly(
      [
        [14.5, 14],
        [20, 14],
        [21.5, 20],
        [13, 20],
      ],
      [1, 1, 1, 1],
      p,
    ),
  ],
}

export const poses: Record<string, PoseSpec> = {
  checkbook: P(4, ['rattle'], rattle(ALL, [12, 12], 0.8)),
  invoice: P(5, ['lift'], lift(ALL, [12, 21], 1)),
  'contract-signing': P(4, ['rattle'], rattle(3, [12, 20.78], 1)),
  ledger: P(5, ['pop'], pop(ALL, [12, 12], 0.08)),
  'euro-sign': P(3, ['pop'], pop(ALL, [12, 12], 0.12)),
  'pound-sign': P(2, ['pop'], pop(ALL, [12.25, 12], 0.12)),
  'yen-sign': P(4, ['pop'], pop(ALL, [12, 12], 0.12)),
  'bitcoin-sign': P(6, ['pop'], pop(ALL, [12.01, 12], 0.12)),
  'gold-bars': P(3, ['pop'], lift(0, [12, 8.25], 1)),
}
