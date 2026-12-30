// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, press, rattle } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'street-sweeper': 'industry',
  'compactor-truck': 'industry',
  'skip-truck': 'industry',
  'bale-stack': 'industry',
  'e-waste-pile': 'industry',
  'used-oil-drum': 'industry',
  'scrap-metal-pile': 'industry',
  'wood-chipper': 'industry',
  'stump-grinder': 'industry',
  'pressure-washer': 'industry',
}

export const recipes: Record<string, Recipe> = {
  'street-sweeper': (p) => [
    poly(
      [
        [2.5, 13.5],
        [2.5, 9.5],
        [5, 4],
        [11, 4],
        [11, 7],
        [21.5, 7],
        [21.5, 13.5],
      ],
      [1.5, 1.5, 1.5, 1.5, 1.5, 1.5, 1.5],
      p,
    ),
    round(17, 17, 3, p),
    poly(
      [
        [4.5, 13.5],
        [9.5, 13.5],
        [11.5, 20],
        [2.5, 20],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M6.3 16.5L5.8 20M7.7 16.5L8.2 20'),
    path('M2.77 9L11 9'),
  ],
  'compactor-truck': (p) => [
    path('M9.5 18V6.5A1.5 1.5 0 0 1 11 5h5.5c3 0 5 3 5 7.5V17c0 .6-.4 1-1 1h-1'),
    pline(
      [
        [4, 18],
        [2.5, 18],
        [2.5, 12.5],
        [4.5, 9],
        [9.5, 9],
      ],
      [0, 1, 1, 1, 0],
      p,
    ),
    round(6, 18, 2, p),
    round(17.5, 18, 2, p),
    path('M8 18L15.5 18'),
    path('M14 5L14 18'),
  ],
  'skip-truck': (p) => [
    poly(
      [
        [10.5, 8],
        [21.5, 8],
        [19, 15],
        [13, 15],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M12.5 8C13 4 19 2.5 20 8'),
    poly(
      [
        [2.5, 15],
        [2.5, 11.5],
        [4.5, 7.5],
        [8, 7.5],
        [8, 15],
      ],
      [1, 1, 1, 1, 1],
      p,
    ),
    round(5.5, 17.5, 2.5, p),
    round(16.5, 17.5, 2.5, p),
    path('M6.5 15L14.5 15'),
  ],
  'bale-stack': (p) => [
    rect(2.5, 12.5, 9.5, 8, R(1, p, 4)),
    rect(12, 12.5, 9.5, 8, R(1, p, 4)),
    rect(7.5, 4.5, 9.5, 8, R(1, p, 4)),
    path('M5.7 12.5v8M8.8 12.5v8'),
    path('M15.2 12.5v8M18.3 12.5v8'),
    path('M10.45 4.5v8M13.55 4.5v8'),
  ],
  'e-waste-pile': (p) => [
    poly(
      [
        [2.19, 5.29],
        [13.44, 2.9],
        [15.31, 11.71],
        [4.06, 14.1],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    poly(
      [
        [16.67, 7.35],
        [21.77, 9.41],
        [17.83, 19.15],
        [12.73, 17.09],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    rect(2.5, 16, 10.5, 4.5, R(1, p, 2.25)),
    path('M9.34 3.77L7.5 8L10 9L8.63 13.13'),
    path('M14.5 21c2 0 1.5-1.5 3.5-1.5s1.5 1 3 1'),
  ],
  'used-oil-drum': (p) => [
    rect(5, 9, 14, 12, R(2, p, 6)),
    path('M7 3h10l-3.5 3.5V9h-3V6.5z'),
    path('M12 12c1.5 1.7 2.4 3 2.4 4.2a2.4 2.4 0 0 1-4.8 0c0-1.2.9-2.5 2.4-4.2z'),
  ],
  'scrap-metal-pile': (p) => [
    poly(
      [
        [2.5, 20.5],
        [6.5, 14],
        [10, 15.5],
        [13.5, 12],
        [17, 16],
        [19, 15],
        [21.5, 20.5],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    pline(
      [
        [7.16, 14.28],
        [3.5, 6.5],
        [7, 4.5],
      ],
      [0, 1, 0],
      p,
    ),
    poly(
      [
        [18.33, 2.95],
        [21.19, 4.95],
        [15.17, 13.55],
        [12.31, 11.55],
      ],
      [1, 1, 1, 1],
      p,
    ),
    round(12, 17, 1.5, p),
  ],
  'wood-chipper': (p) => [
    poly(
      [
        [2.5, 7.5],
        [9, 11],
        [9, 15.5],
        [2.5, 17.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
    rect(9, 10, 9, 7, R(1.5, p, 3.5)),
    path('M11 10V8a4.5 4.5 0 0 1 4.5-4.5H19v3h-3.5A1.5 1.5 0 0 0 14 8v2'),
    round(13.5, 19, 2.5, p),
    dot(21, 8.5),
    dot(19.5, 11),
  ],
  'stump-grinder': (p) => [
    path(
      'M11.6 10.5L11.7 14.2L10.5 13L8 15.7L8 14.1L4.3 14.2L5.5 13L2.8 10.5L4.4 10.5L4.3 6.8L5.5 8L8 5.3L8 6.9L11.7 6.8L10.5 8L13.2 10.5Z',
    ),
    path('M8 10.5L15 10.5'),
    rect(15, 8, 6.5, 6, R(1.5, p, 3)),
    path('M3 21c1.5-.5 1.5-1.5 1.5-3.5h7c0 2 0 3 1.5 3.5'),
    round(18, 18.5, 2.5, p),
    path('M17.5 8V6a2 2 0 0 1 2-2h2'),
  ],
  'pressure-washer': (p) => [
    rect(3, 9, 9.5, 9.5, R(2, p, 4.75)),
    path('M5 9V5.5A1.5 1.5 0 0 1 6.5 4H9a1.5 1.5 0 0 1 1.5 1.5V9'),
    round(6.5, 19.5, 1.5, p),
    path('M12.5 16c2 0 3.5-1 3.5-3V11l3-3M16 11l2 2'),
    path('M19 5.5L19 3'),
    path('M20 8.5L21.5 8.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'street-sweeper': P(5, ['rattle'], rattle([2, 3], [7, 13.5], 0.8)),
  'compactor-truck': P(6, ['rattle'], rattle(ALL, [12, 20], 0.8)),
  'skip-truck': P(6, ['lift'], lift([0, 1], [16, 15], 1)),
  'bale-stack': P(6, ['bounce'], lift([2, 5], [12.25, 12.5], 1.2)),
  'e-waste-pile': P(5, ['rattle'], rattle(ALL, [11.89, 21], 0.8)),
  'used-oil-drum': P(3, ['press'], press(1, [12, 9], 1)),
  'scrap-metal-pile': P(4, ['rattle'], rattle([1, 2], [12.3, 14.28], 1)),
  'wood-chipper': P(6, ['rattle'], rattle(ALL, [12, 21.5], 0.8)),
  'stump-grinder': P(6, ['rattle'], rattle([0, 1, 2, 4, 5], [12.15, 12.5], 0.8)),
  'pressure-washer': P(6, ['rattle'], rattle([3, 4, 5], [17, 9.5], 0.8)),
}
