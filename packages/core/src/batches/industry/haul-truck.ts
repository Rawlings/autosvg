// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, on, P, type PoseSpec, press, pulse, rattle, swing } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'haul-truck': 'industry',
  'mine-loader': 'industry',
  'roof-bolter': 'industry',
  'pneumatic-drill': 'industry',
  'blasting-plunger': 'industry',
  'oil-derrick': 'industry',
  'drill-bit-tricone': 'industry',
  pumpjack: 'industry',
  'ore-conveyor': 'industry',
  'assay-crucible': 'industry',
}

export const recipes: Record<string, Recipe> = {
  'haul-truck': (p) => [
    poly(
      [
        [2.5, 4.5],
        [15, 4.5],
        [13, 13],
        [5, 13],
      ],
      [1, 1, 1, 1],
      p,
    ),
    pline(
      [
        [14.22, 8],
        [21.5, 8],
        [21.5, 13],
        [12.83, 13],
      ],
      [0, 1, 1, 0],
      p,
    ),
    path('M14.52 4.5L18 4.5'),
    round(7, 16.5, 3, p),
    round(17.5, 16.5, 3, p),
  ],
  'mine-loader': (p) => [
    rect(9, 9, 12.5, 6, R(2, p, 3)),
    pline(
      [
        [12, 9],
        [12, 4.5],
        [18, 4.5],
        [18, 9],
      ],
      [0, 1, 1, 0],
      p,
    ),
    pline(
      [
        [2.5, 9.5],
        [3.5, 16],
        [7.5, 16],
        [6, 11.5],
      ],
      [0, 0.8, 0.8, 0],
      p,
    ),
    path('M6 11.5L9 12'),
    round(11.5, 17, 2.5, p),
    round(18.5, 17, 2.5, p),
  ],
  'roof-bolter': (p) => [
    path('M2.5 2.5L21.5 2.5'),
    path('M9 2.5L9 11.5'),
    path('M6.5 6L11.5 6'),
    path('M9 11.5L15 17'),
    rect(13, 12, 7.5, 5, R(1, p, 2.5)),
    rect(8, 17, 13.5, 4.5, R(2.25, p, 2.25)),
  ],
  'pneumatic-drill': (p) => [
    pline(
      [
        [5, 6],
        [5, 3.5],
        [19, 3.5],
        [19, 6],
      ],
      [0, 1, 1, 0],
      p,
    ),
    path('M12 3.5L12 6'),
    rect(8.5, 6, 7, 9, R(1.5, p, 3.5)),
    path('M10.5 15L10.5 17L12 21.5L13.5 17L13.5 15'),
    path('M4.5 21.5L7.5 19.5'),
    path('M19.5 21.5L16.5 19.5'),
  ],
  'blasting-plunger': (p) => [
    rect(5, 12.5, 14, 9, R(2, p, 4.5)),
    path('M12 12.5L12 3.5'),
    path('M6 3.5L18 3.5'),
    round(9, 17, 1.5, p),
    round(15, 17, 1.5, p),
  ],
  'oil-derrick': () => [
    path('M9 3L5 21.5'),
    path('M15 3L19 21.5'),
    path('M8.96 3L15.04 3'),
    path('M8 8.5L16.18 8.5'),
    path('M8 8.5L17 14.5'),
    path('M6.5 14.5L17.5 14.5'),
    path('M6.5 14.5L19 21.5'),
    path('M2.5 21.5L21.5 21.5'),
  ],
  'drill-bit-tricone': (p) => [
    rect(9, 3.5, 6, 4, R(1, p, 2)),
    poly(
      [
        [7, 7.5],
        [17, 7.5],
        [18.5, 14],
        [5.5, 14],
      ],
      [1, 1, 1, 1],
      p,
    ),
    poly(
      [
        [3, 14],
        [9, 14],
        [7, 21],
      ],
      [0.8, 0.8, 0.8],
      p,
    ),
    poly(
      [
        [9, 14],
        [15, 14],
        [12, 22.5],
      ],
      [0.8, 0.8, 0.8],
      p,
    ),
    poly(
      [
        [15, 14],
        [21, 14],
        [17, 21],
      ],
      [0.8, 0.8, 0.8],
      p,
    ),
  ],
  pumpjack: (p) => [
    path('M2.73 21L21.5 21'),
    pline(
      [
        [9, 21],
        [12, 10.5],
        [15, 21],
      ],
      [0, 0.8, 0],
      p,
    ),
    path('M4 11L18.6 7.59'),
    path('M19 4C21.5 5 22 8.5 19.5 11.5L18 5Z'),
    path('M4 11L4 16'),
    rect(2.5, 16, 4, 5, R(0.8, p, 2)),
  ],
  'ore-conveyor': (p) => [
    path('M4.11 13.21L18.5 6'),
    path('M5.5 17L19.89 9.79'),
    round(5, 15, 2, p),
    round(19, 8, 2, p),
    path('M8 11C8 8 9.5 8 10.5 6.5S13 6 13.5 8.5'),
    path('M7 16.32L7 18.5'),
    path('M17 11.5L17 18.5'),
  ],
  'assay-crucible': () => [
    path('M5.5 9.5L20.5 9.5L18 19.5C17.6 21.1 16.5 22 15 22L11 22C9.5 22 8.4 21.1 8 19.5Z'),
    path('M5.5 9.5L3.5 7.5'),
    path('M6.53 13.5L19.47 13.5'),
    path('M10.5 6.5C9.5 5 11.5 4 10.5 2.5'),
    path('M15.5 6.5C14.5 5 16.5 4 15.5 2.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'haul-truck': P(5, ['rattle'], rattle([0, 2], [10.42, 13], 0.8), rattle(1, [17.16, 13], 0.8)),
  'mine-loader': P(6, ['lift'], lift([2, 3], [5.75, 12.75], 1.2)),
  'roof-bolter': P(6, ['press'], press([1, 2], [9, 2.5], 0.8)),
  'pneumatic-drill': P(6, ['rattle'], rattle([0, 1, 2, 3], [12, 12.5], 1)),
  'blasting-plunger': P(5, ['press'], press([1, 2], [12, 12.5], 1.5)),
  'oil-derrick': P(8, ['rattle'], rattle(ALL, [12, 21.5], 0.8)),
  'drill-bit-tricone': P(5, ['rattle'], rattle(ALL, [12, 12.19], 0.8)),
  pumpjack: P(6, ['swing'], swing([2, 3, 4], [12, 9.5], 8)),
  'ore-conveyor': P(
    7,
    ['lift'],
    lift(4, [10.75, 8.4], 1),
    on([2, 3], [12, 11.5], pulse(1, { t: 0.2, w: 0.8, y: 0.5 })),
  ),
  'assay-crucible': P(5, ['lift'], lift(3, [10.5, 4.5], 1), lift(4, [15.5, 4.5], 1.2)),
}
