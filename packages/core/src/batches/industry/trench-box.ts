// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, pop, press, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'trench-box': 'industry',
  'sheet-piling': 'industry',
  'retaining-wall': 'industry',
  'foundation-footing': 'industry',
  'timber-frame': 'industry',
  'site-hoarding': 'industry',
  'site-cabin': 'industry',
  'portable-toilet': 'industry',
  'skip-loader': 'industry',
  'debris-chute': 'industry',
  'rubble-sack': 'industry',
}

export const recipes: Record<string, Recipe> = {
  'trench-box': (p) => [
    poly(
      [
        [9, 3.5],
        [21.5, 9],
        [21.5, 14.5],
        [9, 9],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    poly(
      [
        [2.5, 9.5],
        [15, 15],
        [15, 20.5],
        [2.5, 15],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M5.5 10.8L12 4.8'),
    path('M12 13.7L18.5 7.7'),
  ],
  'sheet-piling': (p) => [
    pline(
      [
        [2.5, 3.5],
        [6, 3.5],
        [9.5, 7],
        [14.5, 7],
        [18, 3.5],
        [21.5, 3.5],
      ],
      [0, 0.5, 0.5, 0.5, 0.5, 0],
      p,
    ),
    path('M2.5 3.5L2.5 21.5M6 3.5L6 21.5M9.5 7L9.5 21.5M14.5 7L14.5 21.5M18 3.5L18 21.5M21.5 3.5L21.5 21.5'),
    path('M2.5 17L21.5 17'),
  ],
  'retaining-wall': () => [
    path('M11.5 4L15.5 4L19 20L11.5 20Z'),
    path('M2.5 6L11.5 6'),
    path('M19 20L21.5 20'),
    dot(6, 10.5),
    dot(8.5, 15),
    dot(4.5, 17.5),
  ],
  'foundation-footing': (p) => [
    poly(
      [
        [9, 2.5],
        [15, 2.5],
        [15, 15],
        [20.5, 15],
        [20.5, 21.5],
        [3.5, 21.5],
        [3.5, 15],
        [9, 15],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M2.5 8L9 8M15 8L20.5 8M5.5 8L3 11M20.5 8L18 11'),
    dot(7.5, 18.5),
    dot(12, 18.5),
    dot(16.5, 18.5),
  ],
  'timber-frame': (p) => [
    pline(
      [
        [2.5, 10.5],
        [12, 2.5],
        [21.5, 10.5],
      ],
      [0, 1, 0],
      p,
    ),
    path('M4.5 11L4.5 21.5M9.5 11L9.5 21.5M14.5 11L14.5 21.5M19.5 11L19.5 21.5'),
    path('M4.5 11L19.5 11'),
    path('M2.5 21.5L21.5 21.5'),
    path('M12 2.81L12 11M8 6L12 11L16.06 5.92'),
  ],
  'site-hoarding': (p) => [
    path('M3 3.5L3 21.5M8 3.5L8 21.5M16 3.5L16 21.5M21 3.5L21 21.5'),
    path('M3 6.5L21 6.5'),
    path('M3 18L21 18'),
    poly(
      [
        [12, 9.5],
        [14, 14.5],
        [10, 14.5],
      ],
      [0.5, 0.5, 0.5],
      p,
    ),
    path('M3 21.5L21 21.5'),
  ],
  'site-cabin': (p) => [
    rect(2.5, 4, 19, 13, R(1.5, p, 6.5)),
    pline(
      [
        [5.5, 17],
        [5.5, 8],
        [10, 8],
        [10, 17],
      ],
      [0, 0.5, 0.5, 0],
      p,
    ),
    rect(13, 8, 5.5, 4.5, R(0.5, p, 2.25)),
    path('M5 17L5 20'),
    path('M19 17L19 20'),
  ],
  'portable-toilet': (p) => [
    path('M5.5 21.5L5.5 7C5.5 5 8.5 3.5 12 3.5S18.5 5 18.5 7L18.5 21.5Z'),
    path('M4 7L20 7'),
    path('M16 4.28L16 2'),
    rect(8, 9.5, 8, 12, R(0.5, p, 4)),
    path('M10 18L10 16.5C10 13.8 14 13.8 14 16.5L14 18'),
    round(12, 12.5, 1, p),
  ],
  'skip-loader': (p) => [
    poly(
      [
        [2.5, 17.5],
        [2.5, 10],
        [5.5, 10],
        [7.5, 13.5],
        [7.5, 17.5],
      ],
      [1, 1, 1, 1, 1],
      p,
    ),
    pline(
      [
        [21.5, 17.5],
        [9.5, 17.5],
        [10.5, 7],
        [16, 3],
      ],
      [0, 1, 1, 0],
      p,
    ),
    pline(
      [
        [12, 10.5],
        [16, 3],
        [20.5, 10.5],
      ],
      [0, 1, 0],
      p,
    ),
    poly(
      [
        [11.5, 10.5],
        [21.5, 10.5],
        [19.5, 15],
        [13.5, 15],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    round(5.5, 19.5, 2, p),
    round(17.5, 19.5, 2, p),
  ],
  'debris-chute': (p) => [
    poly(
      [
        [4, 2.5],
        [14, 2.5],
        [12, 7.5],
        [6, 7.5],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    poly(
      [
        [6, 7.5],
        [13, 7.5],
        [13.5, 12.5],
        [8.5, 12.5],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    poly(
      [
        [8.5, 12.5],
        [14.5, 12.5],
        [15.5, 16],
        [11, 16],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    poly(
      [
        [5, 17],
        [20, 17],
        [18, 21.5],
        [7, 21.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
  ],
  'rubble-sack': (p) => [
    poly(
      [
        [4, 9],
        [20, 9],
        [18.5, 20],
        [5.5, 20],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M5.5 9C5.5 3 9.5 3 9.5 9'),
    path('M14.5 9C14.5 3 18.5 3 18.5 9'),
    pline(
      [
        [9.5, 9],
        [11, 6],
        [13, 7],
        [14.5, 9],
      ],
      [0, 0.5, 0.5, 0],
      p,
    ),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'trench-box': P(4, ['press'], press([2, 3], [12, 9.25], 1)),
  'sheet-piling': P(3, ['press'], press([0, 1], [12, 21.5], 1)),
  'retaining-wall': P(6, ['rattle'], rattle(ALL, [12, 20], 0.8)),
  'foundation-footing': P(5, ['press'], press(0, [12, 12], 1)),
  'timber-frame': P(5, ['pop'], pop(ALL, [12, 21.5], 0.08)),
  'site-hoarding': P(5, ['rattle'], rattle(ALL, [12, 21.5], 0.8)),
  'site-cabin': P(5, ['pop'], pop(ALL, [12, 12], 0.06)),
  'portable-toilet': P(6, ['rattle'], rattle(ALL, [12, 21.5], 0.8)),
  'skip-loader': P(6, ['swing'], swing([2, 3], [16, 3], 5)),
  'debris-chute': P(4, ['rattle'], rattle(ALL, [11.85, 12], 0.8)),
  'rubble-sack': P(4, ['swing'], swing(ALL, [12, 4.5], 5)),
}
