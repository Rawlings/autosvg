// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, press, rattle } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  luge: 'sport',
  toboggan: 'sport',
  'skeleton-sled': 'sport',
  'figure-skate': 'sport',
  'speed-skate': 'sport',
  'ice-hockey-goal': 'sport',
  'hockey-helmet': 'sport',
  'hockey-glove': 'sport',
  'goalie-mask': 'sport',
  'ice-rink': 'sport',
}

export const recipes: Record<string, Recipe> = {
  luge: (p) => [
    round(19, 7, 2.5, p),
    pline(
      [
        [2.5, 10.5],
        [8, 13],
        [14, 13],
        [17, 10],
      ],
      [0, 2, 2, 0],
      p,
    ),
    path('M5 16L18 16'),
    path('M2.5 15.5C2.5 18 4 20 6.5 20L21.5 20'),
    path('M9 16L9 20'),
    path('M15 16L15 20'),
  ],
  toboggan: () => [
    path('M21.5 18L8 18C5 18 2.5 15.5 2.5 12.5S4.5 7 7 7S10.5 8.5 10.5 10.5S9.5 13 8 13.5'),
    path('M6.5 13.5L21.5 13.5'),
    path('M10 13.5L10 18'),
    path('M18 13.5L18 18'),
  ],
  'skeleton-sled': (p) => [
    round(5.5, 9, 3, p),
    path('M8.47 9.42C12 7.5 15 8 17 10L21.5 11'),
    rect(4, 12.5, 16, 2.5, R(1.2, p, 1.25)),
    path('M2.5 18L17.5 18C20 18 21.5 17 21.5 15'),
    path('M7 15L7 18'),
    path('M15 15L15 18'),
  ],
  'figure-skate': (p) => [
    poly(
      [
        [5, 3],
        [12, 3],
        [12, 9.5],
        [20.5, 12.5],
        [20.5, 16],
        [5, 16],
      ],
      [1.5, 1.5, 1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M3 20.5L18.5 20.5C20.5 20.5 21.5 19.5 21.5 18L19.5 18.5'),
    path('M7 16L7 20.5'),
    path('M16.5 16L16.5 20.5'),
    path('M12 6L9 6'),
    path('M12.28 9.5L9 9.5'),
  ],
  'speed-skate': () => [
    path('M5 6L10.5 6L12.5 10.5L19.5 12.5C20.5 12.8 21 13.5 21 14.5L21 15L5 15Z'),
    path('M2.5 18.5L21.5 18.5'),
    path('M7.5 15L7.5 18.5'),
    path('M17.5 15L17.5 18.5'),
    path('M9.5 10.5L12.5 10.5'),
    path('M10 13L14 12'),
  ],
  'ice-hockey-goal': (p) => [
    path('M2.5 17L2.5 6C2.5 4.5 3.5 3.5 5 3.5L19 3.5C20.5 3.5 21.5 4.5 21.5 6L21.5 17'),
    path('M7 3.5L7 13'),
    path('M12 3.5L12 13'),
    path('M17 3.5L17 13'),
    path('M2.5 8.5L21.5 8.5'),
    rect(8.5, 17.5, 7, 3.5, R(1.7, p, 1.75)),
  ],
  'hockey-helmet': (p) => [
    path('M3.5 12C4 6.5 8 3.5 13 3.5S21 7 21.5 12.5L21.5 15C20.5 16.5 18.5 17 15.5 17L15.5 12.5Z'),
    path('M3.52 12C4 17 6 19.5 10 20.5'),
    path('M4.28 15.81L12 15.5'),
    round(15.5, 13, 1, p),
    path('M10 20.5C12.5 20.5 15 19 15.5 17'),
  ],
  'hockey-glove': (p) => [
    path('M7.5 14.21L7.5 6C7.5 2 19 2 19 6L19 14.21'),
    path('M7.5 10L5 8C3.5 7 2.3 9 3.5 10.5L7.25 14.93'),
    path('M10.3 3.39L10.3 9'),
    path('M13.3 3L13.3 9'),
    path('M16.3 3.5L16.3 9'),
    poly(
      [
        [7.5, 14],
        [19, 14],
        [21, 21.5],
        [5.5, 21.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
  ],
  'goalie-mask': () => [
    path('M12 2.5C17 2.5 19.5 6 19.5 11.5C19.5 17.5 15.5 21.5 12 21.5S4.5 17.5 4.5 11.5C4.5 6 7 2.5 12 2.5Z'),
    path('M7 8.5L17 8.5L17 11.5C15.5 13.5 14 14 12 14S8.5 13.5 7 11.5Z'),
    path('M12 8.5L12 14'),
    dot(9.5, 17),
    dot(14.5, 17),
    path('M12 2.5L12 5.5'),
  ],
  'ice-rink': (p) => [
    rect(2.5, 4.5, 19, 15, R(6, p, 7.5)),
    path('M12 4.5L12 19.5'),
    round(12, 12, 3, p),
    path('M6 5L6 19'),
    path('M18 5L18 19'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  luge: P(6, ['rattle'], rattle(ALL, [12, 20], 0.8)),
  toboggan: P(4, ['rattle'], rattle(ALL, [12, 18], 0.8)),
  'skeleton-sled': P(6, ['rattle'], rattle(ALL, [12, 18], 0.8)),
  'figure-skate': P(6, ['lift'], lift(ALL, [12.25, 20.5], 1)),
  'speed-skate': P(6, ['lift'], lift(ALL, [12, 18.5], 1)),
  'ice-hockey-goal': P(6, ['press'], press(5, [12, 19.25], 1)),
  'hockey-helmet': P(5, ['rattle'], rattle(ALL, [12.5, 12], 0.8)),
  'hockey-glove': P(6, ['press'], press(ALL, [11.85, 21.5], 0.8)),
  'goalie-mask': P(6, ['rattle'], rattle(ALL, [12, 12], 0.8)),
  'ice-rink': P(5, ['pop'], pop(2, [12, 12], 0.15)),
}
