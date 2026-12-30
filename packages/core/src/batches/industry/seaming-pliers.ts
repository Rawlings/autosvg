// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, press, rattle, stagger, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'seaming-pliers': 'industry',
  'hot-air-welder': 'industry',
  'soffit-vent': 'industry',
  purlin: 'industry',
  'standing-seam-sheet': 'industry',
  'roof-ladder': 'industry',
  floorboard: 'industry',
  'parquet-tile': 'industry',
  'herringbone-floor': 'industry',
  'fascia-board': 'industry',
}

export const recipes: Record<string, Recipe> = {
  'seaming-pliers': (p) => [
    poly(
      [
        [9.8, 2.57],
        [20.2, 8.57],
        [18.2, 12.04],
        [7.8, 6.04],
      ],
      [1, 1, 1, 1],
      p,
    ),
    pline(
      [
        [10.4, 7.54],
        [11.92, 15.92],
        [9.6, 20.93],
      ],
      [0, 2, 0],
      p,
    ),
    pline(
      [
        [15.6, 10.54],
        [7.58, 13.42],
        [4.4, 17.93],
      ],
      [0, 2, 0],
      p,
    ),
    round(11.5, 12, 1.5, p),
  ],
  'hot-air-welder': (p) => [
    path('M9.5 4L19.5 4A2 2 0 0 1 21.5 6L21.5 9A2 2 0 0 1 19.5 11L9.5 11Z'),
    poly(
      [
        [9.5, 5],
        [5.5, 6.5],
        [3, 6.5],
        [3, 9],
        [5.5, 9],
        [9.5, 10],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    poly(
      [
        [13.5, 11],
        [18.5, 11],
        [17, 19.5],
        [12.5, 19.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M17.5 4L17.5 11'),
  ],
  'soffit-vent': (p) => [
    pline(
      [
        [2.5, 2.5],
        [21.5, 8],
        [21.5, 11.29],
      ],
      [0, 0.5, 0],
      p,
    ),
    rect(2.5, 11, 19, 7.5, R(1, p, 3.75)),
    path('M6 13.5L6 16M9 13.5L9 16M12 13.5L12 16M15 13.5L15 16M18 13.5L18 16'),
    path('M5.5 18.5L5.5 21.5'),
  ],
  purlin: () => [
    path('M2.5 13L6.5 13L6.5 20.5L11 20.5'),
    path('M13 3.5L17 3.5L17 11L21.5 11'),
    path('M2.5 13L13 3.5M6.5 13L17 3.5M6.5 20.5L17 11M11 20.5L21.5 11'),
    dot(9.5, 14.5),
    dot(14, 10.5),
  ],
  'standing-seam-sheet': (p) => [
    poly(
      [
        [2.5, 20.5],
        [6.5, 6],
        [21, 6],
        [17, 20.5],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M7.5 20.5L7.5 18L11.5 3.5L11.5 6'),
    path('M12.5 20.5L12.5 18L16.5 3.5L16.5 6'),
  ],
  'roof-ladder': (p) => [
    path('M5 21L9.5 5.5C10 3.5 11.5 3 12.5 4'),
    path('M12 21L16.5 5.5C17 3.5 18.5 3 19.5 4'),
    path('M6 17.5L13 17.5M7 14L14 14M8 10.5L15 10.5'),
    pline(
      [
        [2.5, 7],
        [21.5, 7],
        [18, 21],
      ],
      [0, 0.5, 0],
      p,
    ),
  ],
  floorboard: (p) => [
    rect(3, 3.5, 18, 17, R(1.5, p, 8.5)),
    path('M9 3.5L9 20.5M15 3.5L15 20.5'),
    path('M3 9h6M9 15h6M15 8h6'),
  ],
  'parquet-tile': (p) => [
    rect(3, 3, 18, 18, R(1.5, p, 9)),
    path('M12 3v18M3 12h18'),
    path('M6 3v9M9 3v9M12 15h9M12 18h9'),
    path('M3 15h9M3 18h9M15 3v9M18 3v9'),
  ],
  'herringbone-floor': (p) => [
    rect(3, 3, 18, 18, R(1, p, 9)),
    path('M12 3L12 21'),
    path('M3.29 3.29L12 9M3 9L12 15M3 15L12 21'),
    path('M12 6L16.5 3M12 12L21 6M12 18L21 12M16.5 21L21 18'),
  ],
  'fascia-board': (p) => [
    poly(
      [
        [2.5, 11],
        [20.5, 6.5],
        [20.5, 12.5],
        [2.5, 17],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    pline(
      [
        [2.61, 11.09],
        [6, 6.5],
        [18.5, 3],
        [20.31, 6.75],
      ],
      [0, 0.5, 0.5, 0],
      p,
    ),
    path('M6.5 16L6.5 20.5L10.5 20.5L10.5 15'),
    path('M14.5 14L14.5 18.5L18.5 18.5L18.5 13'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'seaming-pliers': P(4, ['press'], press(0, [14, 2.94], 1), swing([1, 2], [11.25, 12], 6)),
  'hot-air-welder': P(4, ['rattle'], rattle(ALL, [12.25, 11.75], 0.8)),
  'soffit-vent': P(4, ['flow'], lift(2, [12, 13.5], 0.9)),
  purlin: P(5, ['rattle'], rattle(ALL, [12, 20.5], 0.9)),
  'standing-seam-sheet': P(3, ['lift'], lift(ALL, [11.75, 20.5], 1)),
  'roof-ladder': P(4, ['rattle'], rattle([0, 1, 2], [12.25, 21], 0.8)),
  floorboard: P(3, ['stagger'], ...stagger([1, 2], { x: 0, y: 1 })),
  'parquet-tile': P(4, ['rattle'], rattle([1, 2, 3], [12, 12], 0.8)),
  'herringbone-floor': P(4, ['rattle'], rattle([2, 3], [12, 12], 0.8)),
  'fascia-board': P(4, ['lift'], lift(1, [11.46, 3.09], 0.9)),
}
