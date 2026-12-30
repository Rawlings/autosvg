// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, on, P, type PoseSpec, pop, press, pulse, stagger } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  sparkline: 'charts',
  'flow-diagram': 'charts',
  'swimlane-diagram': 'charts',
  'scorecard-sheet': 'charts',
  'growth-arrow': 'charts',
  'decline-arrow': 'charts',
  'bullseye-arrow': 'charts',
}

export const recipes: Record<string, Recipe> = {
  sparkline: (p) => [
    pline(
      [
        [3, 13.5],
        [6.5, 9.5],
        [9.5, 14.5],
        [13, 5.5],
        [16, 12],
        [19.17, 8.75],
      ],
      [0, 0.5, 0.5, 0.5, 0.5, 0],
      p,
    ),
    round(20, 7.5, 1.5, p),
    path('M3 18.5L21 18.5'),
  ],
  'flow-diagram': (p) => [
    rect(3, 2.5, 9, 6, R(1.5, p, 3)),
    poly(
      [
        [7.5, 13],
        [12, 17.5],
        [7.5, 21.5],
        [3, 17.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
    rect(15, 14.5, 6, 6, R(3, p, 3)),
    path('M7.5 8.5L7.5 13.41'),
    path('M11.54 17.5L15 17.5'),
  ],
  'swimlane-diagram': (p) => [
    rect(2.5, 3, 19, 18, R(2, p, 9)),
    path('M2.5 12L21.5 12'),
    path('M7 3L7 21'),
    rect(9.5, 5.5, 4.5, 4, R(1, p, 2)),
    rect(14.5, 14.5, 4.5, 4, R(1, p, 2)),
    pline(
      [
        [14, 7.5],
        [16.75, 7.5],
        [16.75, 14.5],
      ],
      [0, 1, 0],
      p,
    ),
  ],
  'scorecard-sheet': (p) => [
    rect(4, 2.5, 16, 19, R(2.5, p, 8)),
    pline(
      [
        [7, 8],
        [9, 10],
        [12, 6.5],
      ],
      [0, 0.3, 0],
      p,
    ),
    path('M14 9L17 9'),
    pline(
      [
        [7, 15],
        [9, 17],
        [12, 13.5],
      ],
      [0, 0.3, 0],
      p,
    ),
    path('M14 16L17 16'),
  ],
  'growth-arrow': (p) => [
    pline(
      [
        [3, 19],
        [9, 12.5],
        [13, 15.5],
        [20.71, 6.29],
      ],
      [0, 1, 1, 0],
      p,
    ),
    pline(
      [
        [14.5, 6],
        [21, 6],
        [21, 12.5],
      ],
      [0, 1, 0],
      p,
    ),
  ],
  'decline-arrow': (p) => [
    pline(
      [
        [3, 5],
        [9, 11.5],
        [13, 8.5],
        [20.71, 17.71],
      ],
      [0, 1, 1, 0],
      p,
    ),
    pline(
      [
        [14.5, 18],
        [21, 18],
        [21, 11.5],
      ],
      [0, 1, 0],
      p,
    ),
  ],
  'bullseye-arrow': (p) => [
    path('M19 9.5A8.5 8.5 0 1 1 14.5 5'),
    path('M14.8 11.5A4 4 0 1 1 12.5 9.2'),
    path('M11 13L19.65 4.35'),
    poly(
      [
        [17, 7],
        [17, 4],
        [19.5, 2.5],
        [19.5, 4.5],
        [21.5, 4.5],
        [20, 7],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
  ],
}

export const poses: Record<string, PoseSpec> = {
  sparkline: P(3, ['pop'], pop(1, [20, 7.5], 0.3), on(0, [11.09, 10.07], pulse(1, { t: 0, w: 0.6, y: -0.8 }))),
  'flow-diagram': P(5, ['pop'], ...stagger([1, 2], { x: 0, y: -0.8 })),
  'swimlane-diagram': P(6, ['lift'], ...stagger([3, 4], { x: 1, y: 0 })),
  'scorecard-sheet': P(5, ['pop'], pop([1, 3], [9.5, 11.68], 0.2)),
  'growth-arrow': P(2, ['lift'], lift(ALL, [3, 19], 1.2), on(1, [21, 6], pulse(1, { t: 0.3, w: 0.6, s: 0.15 }))),
  'decline-arrow': P(2, ['press'], press(ALL, [3, 5], 1.2), on(1, [21, 18], pulse(1, { t: 0.3, w: 0.6, s: 0.15 }))),
  'bullseye-arrow': P(4, ['press'], press([2, 3], [21.12, 2.88], -1)),
}
