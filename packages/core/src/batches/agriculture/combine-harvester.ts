// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, flicker, lift, P, type PoseSpec, rattle } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'combine-harvester': 'agriculture',
  plow: 'agriculture',
  'disc-harrow': 'agriculture',
  'seed-drill': 'agriculture',
  cultivator: 'agriculture',
  baler: 'agriculture',
  'sprayer-backpack': 'agriculture',
  'manure-spreader': 'agriculture',
}

export const recipes: Record<string, Recipe> = {
  'combine-harvester': (p) => [
    poly(
      [
        [7, 9],
        [17, 9],
        [20.5, 11.5],
        [20.5, 15.5],
        [7, 15.5],
      ],
      [1, 1, 1, 1, 1],
      p,
    ),
    rect(8.5, 3.5, 6, 5.5, R(1, p, 2.75)),
    round(10.5, 17.5, 3, p),
    round(17.5, 18.5, 2, p),
    poly(
      [
        [1.5, 17.5],
        [7, 12.5],
        [7, 17.5],
      ],
      [1, 1, 1],
      p,
    ),
    path('M16 9L20.5 4'),
  ],
  plow: () => [
    path('M2.5 7L21.5 7'),
    path('M7 7C9 13 6.5 18 2.5 20.5L9.5 20.5C12.5 17 12.5 11.5 10.5 7'),
    path('M15 7C17 13 14.5 18 10.5 20.5L17.5 20.5C20.5 17 20.5 11.5 18.5 7'),
    path('M12 3L12 7'),
  ],
  'disc-harrow': (p) => [
    path('M6 10C7.7 10 9 12.5 9 15.5S7.7 21 6 21S3 18.5 3 15.5S4.3 10 6 10Z'),
    path('M12 10C13.7 10 15 12.5 15 15.5S13.7 21 12 21S9 18.5 9 15.5S10.3 10 12 10Z'),
    path('M18 10C19.7 10 21 12.5 21 15.5S19.7 21 18 21S15 18.5 15 15.5S16.3 10 18 10Z'),
    pline(
      [
        [6, 10],
        [6, 7],
        [18, 7],
        [18, 10],
      ],
      [0, 1, 1, 0],
      p,
    ),
    path('M12 10L12 3'),
  ],
  'seed-drill': (p) => [
    poly(
      [
        [3, 3.5],
        [17, 3.5],
        [15, 10.5],
        [5, 10.5],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M7 10.5L6 16.5'),
    path('M13 10.5L14 16.5'),
    round(19, 16, 2.5, p),
    dot(6, 20.5),
    dot(14, 20.5),
  ],
  cultivator: (p) => [
    poly(
      [
        [8, 7],
        [12, 2.5],
        [16, 7],
      ],
      [1, 1, 1],
      p,
    ),
    path('M2.5 7L21.5 7'),
    path('M6 7C9 11 8.5 16 3.5 20.5L7 20.5'),
    path('M12 7C15 11 14.5 16 9.5 20.5L13 20.5'),
    path('M18 7C21 11 20.5 16 15.5 20.5L19 20.5'),
  ],
  baler: (p) => [
    path('M3 14.5L3 7.5C3 5.5 4 4.5 6 4.5L10 4.5C13 4.5 14.5 7.5 14.5 10.5L14.5 14.5Z'),
    round(7.5, 16.5, 3, p),
    path('M3 11L3 11'),
    round(18, 15.5, 3, p),
    path('M18 16C17 16 17 14.5 18 14.5'),
    path('M5.5 8L9.5 8'),
  ],
  'sprayer-backpack': (p) => [
    rect(3, 8, 10, 13.5, R(3, p, 5)),
    rect(5.5, 4.5, 5, 3.5, R(1, p, 1.75)),
    path('M13 18c3 0 4-1 4-4'),
    path('M17 14L20 7'),
    path('M17.5 3L18 4.5'),
    path('M21.5 4L20.8 4.8'),
  ],
  'manure-spreader': (p) => [
    poly(
      [
        [4.5, 9],
        [16.5, 9],
        [15.5, 15],
        [5.5, 15],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    round(10, 18, 3, p),
    path('M5 12L3 12'),
    dot(19.5, 5.5),
    dot(21, 10.5),
    dot(17, 4),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'combine-harvester': P(6, ['rattle'], rattle(ALL, [11.79, 20.5], 1)),
  plow: P(4, ['rattle'], rattle(ALL, [12, 3], 1)),
  'disc-harrow': P(5, ['rattle'], rattle(ALL, [12, 3], 1)),
  'seed-drill': P(6, ['bounce'], lift([4, 5], [10, 20.5], 1)),
  cultivator: P(5, ['rattle'], rattle([2, 3, 4], [11.68, 7], 1)),
  baler: P(6, ['rattle'], rattle([3, 4], [18, 18.5], 1)),
  'sprayer-backpack': P(6, ['flicker'], flicker([4, 5], [19.5, 3.9])),
  'manure-spreader': P(6, ['rattle'], rattle([3, 4, 5], [19, 7.25], 1.2)),
}
