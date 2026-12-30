// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, pop, press, rattle, swing } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'milking-machine': 'agriculture',
  'milk-tank': 'agriculture',
  'milk-pail': 'agriculture',
  'butter-churn': 'agriculture',
  'cheese-press': 'agriculture',
  'egg-incubator': 'agriculture',
  'chicken-coop': 'agriculture',
  'nest-box': 'agriculture',
}

export const recipes: Record<string, Recipe> = {
  'milking-machine': (p) => [
    rect(4, 3, 4, 8, R(2, p, 2)),
    rect(10, 3, 4, 8, R(2, p, 2)),
    rect(16, 3, 4, 8, R(2, p, 2)),
    path('M6 11C6 14 9 14.5 12 15.5M12 11L12 15.5M18 11C18 14 15 14.5 12 15.5'),
    path('M9.5 15.5L14.5 15.5C14.5 17.5 13.5 18.5 12 18.5S9.5 17.5 9.5 15.5Z'),
    path('M12 18.5C12 21.5 15.5 22 21 21'),
  ],
  'milk-tank': (p) => [
    rect(2.5, 6, 19, 11, R(4, p, 5.5)),
    pline(
      [
        [8, 6],
        [8, 3.5],
        [13, 3.5],
        [13, 6],
      ],
      [0, 0.5, 0.5, 0],
      p,
    ),
    path('M6.5 17L5.5 21'),
    path('M17.5 17L18.5 21'),
    path('M16 17L16 19.5'),
    round(12, 11.5, 2, p),
  ],
  'milk-pail': () => [
    path('M5 9L19 9L17 20C16.8 20.9 16.2 21.5 15.2 21.5L8.8 21.5C7.8 21.5 7.2 20.9 7 20Z'),
    path('M5 9C5 1 19 1 19 9'),
    path('M5.82 13.5C8 12 10 12 12 13.5S16 15 18.18 13.5'),
  ],
  'butter-churn': (p) => [
    poly(
      [
        [8, 9],
        [16, 9],
        [18, 21.5],
        [6, 21.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M7.3 13L16.7 13'),
    path('M6.7 17.5L17.3 17.5'),
    path('M12 9L12 3'),
    path('M9 3L15 3'),
  ],
  'cheese-press': (p) => [
    path('M5 21V3h14v18'),
    path('M2.5 21L21.5 21'),
    path('M12 3L12 11'),
    path('M9 3L15 3'),
    rect(8, 11, 8, 2.5, R(0.5, p, 1.25)),
    rect(7, 15.5, 10, 5.5, R(1, p, 2.75)),
  ],
  'egg-incubator': (p) => [
    rect(3, 4, 18, 15, R(3, p, 7.5)),
    path('M12 7C14 7 15.5 10 15.5 12A3.5 3.5 0 0 1 8.5 12C8.5 10 10 7 12 7Z'),
    path('M3 15.5L21 15.5'),
    path('M6 19L6 20.5'),
    path('M18 19L18 20.5'),
  ],
  'chicken-coop': (p) => [
    poly(
      [
        [3, 10],
        [12, 3],
        [21, 10],
      ],
      [0.5, 0.5, 0.5],
      p,
    ),
    path('M5 8.5L5 17L19 17L19 8.5'),
    path('M9.5 17L9.5 13A2.5 2.5 0 0 1 14.5 13L14.5 17'),
    path('M7 17L7 21'),
    path('M17 17L17 21'),
    path('M12 17L17 21'),
  ],
  'nest-box': (p) => [
    path('M3.5 9L12 3L20.5 9'),
    pline(
      [
        [5, 8],
        [5, 21],
        [19, 21],
        [19, 8],
      ],
      [0, 1, 1, 0],
      p,
    ),
    path('M12 9.5C13.8 9.5 15 12 15 13.8A3 3 0 0 1 9 13.8C9 12 10.2 9.5 12 9.5Z'),
    path('M5 16c2 3 12 3 14 0'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'milking-machine': P(6, ['swing'], swing(ALL, [12, 3], 4)),
  'milk-tank': P(6, ['rattle'], rattle(ALL, [12, 21], 0.8)),
  'milk-pail': P(3, ['swing'], swing(ALL, [12, 3], 8)),
  'butter-churn': P(5, ['press'], press([3, 4], [12, 9], 1.5)),
  'cheese-press': P(6, ['press'], press([2, 4], [12, 3], 1.5)),
  'egg-incubator': P(5, ['rattle'], rattle(1, [12, 15.5], 0.8)),
  'chicken-coop': P(6, ['pop'], pop(ALL, [12, 21], 0.08)),
  'nest-box': P(4, ['pop'], pop(2, [12, 14], 0.12)),
}
