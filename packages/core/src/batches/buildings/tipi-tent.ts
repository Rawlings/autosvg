// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, rattle, swing } from '../../poses/dsl.ts'
import { path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'tipi-tent': 'buildings',
  'roof-tent': 'buildings',
  caravan: 'buildings',
  'bivy-sack': 'buildings',
  'lean-to-shelter': 'buildings',
  'log-shelter': 'buildings',
  'ranger-station': 'buildings',
  outhouse: 'buildings',
}

export const recipes: Record<string, Recipe> = {
  'tipi-tent': (p) => [
    poly(
      [
        [3, 21],
        [12, 5],
        [21, 21],
      ],
      [1, 1, 1],
      p,
    ),
    path('M12 5L9.5 2.5'),
    path('M12 5L14.5 2.5'),
    path('M9 21L12 13L15 21'),
  ],
  'roof-tent': (p) => [
    poly(
      [
        [4, 11],
        [12, 3],
        [20, 11],
      ],
      [1, 1, 1],
      p,
    ),
    path('M12 6.5L12 11'),
    path('M3 19L3 15.5L5.5 14L18.5 14L21 15.5L21 19Z'),
    round(7, 19, 2, p),
    round(17, 19, 2, p),
  ],
  caravan: (p) => [
    path('M2.5 16.5L2.5 8.5A4 4 0 0 1 6.5 4.5L15.5 4.5A3 3 0 0 1 18.5 7.5L18.5 16.5Z'),
    rect(5, 7.5, 5.5, 4, R(1, p, 2)),
    path('M12.5 16.5L12.5 8.5L16 8.5L16 16.5'),
    path('M18.5 16.5L21.5 16.5'),
    round(7.5, 17.5, 2, p),
  ],
  'bivy-sack': (p) => [
    path('M2.5 15.5C2.5 10 5 5.5 9 5.5C13.5 5.5 18 11 21.5 15.5Z'),
    round(8, 10.5, 2, p),
    path('M11.67 6.1C13 9 14 12 14 15.5'),
    path('M2.5 18.5L21.5 18.5'),
  ],
  'lean-to-shelter': (p) => [
    poly(
      [
        [2.5, 9],
        [21.5, 3.5],
        [21.5, 7],
        [2.5, 12.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M5 11.79L5 20.5'),
    path('M19 7.75L19 20.5'),
    path('M5 16L19 16'),
    path('M2.5 20.5L21.5 20.5'),
  ],
  'log-shelter': (p) => [
    poly(
      [
        [2.5, 9.5],
        [12, 3],
        [21.5, 9.5],
      ],
      [1, 1, 1],
      p,
    ),
    rect(3.5, 10.5, 17, 3.5, R(1.7, p, 1.75)),
    rect(3.5, 14, 6, 3.5, R(1.7, p, 1.75)),
    rect(3.5, 17.5, 6, 3.5, R(1.7, p, 1.75)),
    rect(14.5, 14, 6, 3.5, R(1.7, p, 1.75)),
    rect(14.5, 17.5, 6, 3.5, R(1.7, p, 1.75)),
  ],
  'ranger-station': (p) => [
    poly(
      [
        [3.5, 12],
        [10.5, 6.5],
        [17.5, 12],
        [17.5, 21],
        [3.5, 21],
      ],
      [1, 1, 1, 1, 1],
      p,
    ),
    path('M8.5 21L8.5 16L12.5 16L12.5 21'),
    path('M20.5 21L20.5 3.15'),
    poly(
      [
        [20.5, 3],
        [14.5, 3],
        [14.5, 6.5],
        [20.5, 6.5],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
  ],
  outhouse: (p) => [
    poly(
      [
        [5, 7],
        [19, 3.5],
        [19, 21],
        [5, 21],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M3 7.5L21 3'),
    path('M13 9.5A2.5 2.5 0 1 0 13 13.5A3 3 0 0 1 13 9.5Z'),
    path('M14.5 15.5L14.5 17'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'tipi-tent': P(4, ['flap'], rattle(ALL, [12, 21], 0.8)),
  'roof-tent': P(5, ['bounce'], lift(ALL, [12, 21], 1)),
  caravan: P(5, ['roll'], rattle(ALL, [12, 19.5], 0.8)),
  'bivy-sack': P(4, ['breathe'], pop([0, 1, 2], [12, 15.5], 0.06)),
  'lean-to-shelter': P(5, ['rattle'], rattle(ALL, [12, 20.5], 0.8)),
  'log-shelter': P(6, ['rattle'], rattle(ALL, [12, 21], 0.8)),
  'ranger-station': P(4, ['wave'], swing(3, [20.5, 5], 6)),
  outhouse: P(4, ['creak'], rattle(ALL, [12, 21], 0.8)),
}
