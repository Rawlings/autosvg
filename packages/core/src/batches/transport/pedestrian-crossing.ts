// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, pop, press, rattle } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'pedestrian-crossing': 'transport',
  'crosswalk-signal': 'transport',
  'bike-lane-sign': 'transport',
  'road-work-sign': 'transport',
  'detour-sign': 'transport',
  'drinking-fountain': 'transport',
  'public-toilet-sign': 'transport',
  'bike-rack': 'transport',
  'street-bench-bin': 'transport',
}

export const recipes: Record<string, Recipe> = {
  'pedestrian-crossing': (p) => [
    round(12, 4.5, 2, p),
    pline(
      [
        [11.98, 8.27],
        [11.5, 11.5],
        [9, 15.5],
      ],
      [0, 1, 0],
      p,
    ),
    pline(
      [
        [11.5, 11.5],
        [14.5, 13],
        [15, 15.5],
      ],
      [0, 1, 0],
      p,
    ),
    pline(
      [
        [8.5, 10.5],
        [12, 8],
        [15.5, 11],
      ],
      [0, 1, 0],
      p,
    ),
    path('M3 21L7 21'),
    path('M10 21L14 21'),
    path('M17 21L21 21'),
  ],
  'crosswalk-signal': (p) => [
    rect(6, 2.5, 12, 16, R(2.5, p, 6)),
    round(12, 7, 2, p),
    pline(
      [
        [12, 9],
        [12, 12.5],
        [9.5, 15.5],
      ],
      [0, 0.5, 0],
      p,
    ),
    path('M12 12.5L14.5 15.5'),
    path('M12 18.5L12 21.5'),
  ],
  'bike-lane-sign': (p) => [
    round(12, 12, 9.5, p),
    round(8, 14, 2.5, p),
    round(16, 14, 2.5, p),
    pline(
      [
        [7.8, 14],
        [10.5, 9.5],
        [15, 9.5],
        [16.2, 14],
      ],
      [0, 0.5, 0.5, 0],
      p,
    ),
    pline(
      [
        [10.5, 9.5],
        [12.5, 14],
        [14.92, 9.6],
      ],
      [0, 1, 0],
      p,
    ),
    path('M9 8L11.5 8'),
  ],
  'road-work-sign': (p) => [
    poly(
      [
        [12, 2.5],
        [21.5, 19.5],
        [2.5, 19.5],
      ],
      [2, 2, 2],
      p,
    ),
    round(12, 9, 1, p),
    pline(
      [
        [11.5, 11.5],
        [13.5, 14.5],
        [13, 17],
      ],
      [0, 0.5, 0],
      p,
    ),
    path('M11.5 11.5L9 15.5'),
    pline(
      [
        [6.5, 17],
        [8.5, 15],
        [11, 17],
      ],
      [0, 0.5, 0],
      p,
    ),
  ],
  'detour-sign': (p) => [
    poly(
      [
        [12, 2.5],
        [21.5, 12],
        [12, 21.5],
        [2.5, 12],
      ],
      [2, 2, 2, 2],
      p,
    ),
    pline(
      [
        [8, 15.5],
        [8, 11],
        [15.29, 11],
      ],
      [0, 1.5, 0],
      p,
    ),
    pline(
      [
        [13, 8.5],
        [15.5, 11],
        [13, 13.5],
      ],
      [0, 0.5, 0],
      p,
    ),
  ],
  'drinking-fountain': () => [
    path('M4 11.5L20 11.5C19.5 14 17.5 15 15 15L9 15C6.5 15 4.5 14 4 11.5Z'),
    path('M10 15L10 20'),
    path('M14 15L14 20'),
    path('M7 20L17 20'),
    path('M7.5 11.5L7.5 8.5'),
    path('M7.5 8.5C9 2.5 14.5 2.5 16 8'),
  ],
  'public-toilet-sign': (p) => [
    rect(3, 3, 18, 18, R(2.5, p, 9)),
    round(8, 7.5, 1.5, p),
    poly(
      [
        [8, 10.5],
        [10.5, 16],
        [5.5, 16],
      ],
      [0.5, 0.5, 0.5],
      p,
    ),
    round(16, 7.5, 1.5, p),
    rect(14.5, 10.5, 3, 7, R(1, p, 1.5)),
    path('M12 6L12 18'),
  ],
  'bike-rack': (p) => [
    pline(
      [
        [4, 17],
        [4, 7],
        [8, 7],
        [8, 17],
      ],
      [0, 2, 2, 0],
      p,
    ),
    pline(
      [
        [10, 17],
        [10, 7],
        [14, 7],
        [14, 17],
      ],
      [0, 2, 2, 0],
      p,
    ),
    pline(
      [
        [16, 17],
        [16, 7],
        [20, 7],
        [20, 17],
      ],
      [0, 2, 2, 0],
      p,
    ),
    path('M2.5 17L21.5 17'),
  ],
  'street-bench-bin': (p) => [
    rect(3, 6, 9, 3, R(1, p, 1.5)),
    path('M2.5 12.5L13 12.5'),
    path('M4.5 9L4.5 17.5'),
    path('M10.5 9L10.5 17.5'),
    poly(
      [
        [15.5, 9],
        [21, 9],
        [20.5, 17.5],
        [16, 17.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M15 6L21.5 6'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'pedestrian-crossing': P(7, ['press'], press([0, 1, 2, 3], [12, 9], 1)),
  'crosswalk-signal': P(5, ['flash'], pop([1, 2, 3], [12, 11], 0.08)),
  'bike-lane-sign': P(6, ['rattle'], rattle([1, 2, 3, 4, 5], [12, 12.25], 0.8)),
  'road-work-sign': P(5, ['rattle'], rattle(3, [10, 13.5], 0.8)),
  'detour-sign': P(3, ['press'], press([1, 2], [11.65, 12], 1)),
  'drinking-fountain': P(6, ['pulse'], pop(5, [7.5, 8.5], 0.08)),
  'public-toilet-sign': P(6, ['pop'], pop(ALL, [12, 12], 0.06)),
  'bike-rack': P(4, ['press'], press([0, 1, 2], [12, 17], 1)),
  'street-bench-bin': P(6, ['rattle'], rattle([4, 5], [18.25, 17.5], 0.8)),
}
