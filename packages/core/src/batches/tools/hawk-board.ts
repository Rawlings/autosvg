// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, press, rattle, swing } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'hawk-board': 'tools',
  'plastering-trowel': 'tools',
  'pointing-trowel': 'tools',
  'notched-trowel': 'tools',
  'bull-float': 'tools',
  'screed-board': 'tools',
  'concrete-finishing-broom': 'tools',
  'line-level': 'tools',
  'string-line': 'tools',
}

export const recipes: Record<string, Recipe> = {
  'hawk-board': (p) => [
    pline(
      [
        [8.61, 8.5],
        [7, 8.5],
        [2.5, 13.5],
        [17, 13.5],
        [21.5, 8.5],
        [19, 8.5],
      ],
      [0, 0.5, 0.5, 0.5, 0.5, 0],
      p,
    ),
    pline(
      [
        [2.5, 13.2],
        [2.5, 15.5],
        [17, 15.5],
        [21.5, 10.5],
        [21.5, 8.8],
      ],
      [0, 0.5, 0.5, 0.5, 0],
      p,
    ),
    path('M8.5 9C9.5 4.5 12.5 2 15 3.5S18.5 5.5 19 8.5C17.5 11.3 10 11.5 8.5 9Z'),
    rect(9.5, 15.5, 4, 5.5, R(1.5, p, 2)),
  ],
  'plastering-trowel': (p) => [
    poly(
      [
        [2.5, 16.5],
        [8, 11.5],
        [21.5, 11.5],
        [16, 16.5],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    pline(
      [
        [2.5, 16.18],
        [2.5, 19],
        [16, 19],
        [21.5, 14],
        [21.5, 11.82],
      ],
      [0, 0.5, 0.5, 0.5, 0],
      p,
    ),
    path('M9 14V8M15 14V8'),
    rect(6.5, 4.5, 11, 3.5, R(1.75, p, 1.75)),
  ],
  'pointing-trowel': (p) => [
    poly(
      [
        [2.5, 21.5],
        [7.5, 12],
        [12, 16.5],
      ],
      [1, 1, 1],
      p,
    ),
    pline(
      [
        [9.7, 14.3],
        [9.7, 11.5],
        [12.34, 9.53],
      ],
      [0, 1, 0],
      p,
    ),
    path(
      'M12.82 10.43A1.75 1.75 0 0 1 12.82 7.95L16.7 4.07A1.75 1.75 0 0 1 19.18 4.07L19.18 4.07A1.75 1.75 0 0 1 19.18 6.55L15.3 10.43A1.75 1.75 0 0 1 12.82 10.43Z',
    ),
  ],
  'notched-trowel': (p) => [
    poly(
      [
        [3, 10.5],
        [21, 10.5],
        [21, 19.5],
        [19, 19.5],
        [19, 16.5],
        [17, 16.5],
        [17, 19.5],
        [15, 19.5],
        [15, 16.5],
        [13, 16.5],
        [13, 19.5],
        [11, 19.5],
        [11, 16.5],
        [9, 16.5],
        [9, 19.5],
        [7, 19.5],
        [7, 16.5],
        [5, 16.5],
        [5, 19.5],
        [3, 19.5],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    pline(
      [
        [8, 10.5],
        [8, 5.5],
        [16, 5.5],
        [16, 10.5],
      ],
      [0, 1.5, 1.5, 0],
      p,
    ),
  ],
  'bull-float': (p) => [rect(2.5, 16.5, 14, 4, R(2, p, 2)), path('M9.5 16.5L19 4'), path('M17 2.5L21 5.5')],
  'screed-board': (p) => [
    poly(
      [
        [2.5, 12],
        [21.5, 6.5],
        [21.5, 10],
        [2.5, 15.5],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    pline(
      [
        [2.6, 12.08],
        [5, 9.5],
        [21.5, 4.5],
        [21.5, 6.76],
      ],
      [0, 0.5, 0.5, 0],
      p,
    ),
    path('M6.5 21C9.5 21 10 15.5 13.5 15.5S17 21 21.5 21Z'),
    path('M3 3.5L11 3.5M3 7L6 7'),
  ],
  'concrete-finishing-broom': (p) => [
    rect(2.5, 13.5, 19, 3.5, R(1, p, 1.75)),
    path('M12 13.5L18 3'),
    path('M4.5 17L4.5 20.5'),
    path('M8.25 17L8.25 20.5'),
    path('M12 17L12 20.5'),
    path('M15.75 17L15.75 20.5'),
  ],
  'line-level': (p) => [
    path('M2.5 6.5L21.5 6.5'),
    path('M8 11L8 6.5C8 4 11 4 11 6.5M16 11L16 6.5C16 4 13 4 13 6.5'),
    rect(4.5, 11, 15, 7.5, R(3.5, p, 3.75)),
    round(12, 15, 1.5, p),
  ],
  'string-line': (p) => [
    poly(
      [
        [3.5, 4.5],
        [6.5, 4.5],
        [6.5, 17.5],
        [5, 20],
        [3.5, 17.5],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    poly(
      [
        [17.5, 4.5],
        [20.5, 4.5],
        [20.5, 17.5],
        [19, 20],
        [17.5, 17.5],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M6.5 7.5L17.5 7.5'),
    path('M3.5 15.5L3.5 15.5M6.5 15.5L17.5 15.5M20.5 15.5L20.5 15.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'hawk-board': P(4, ['rattle'], rattle(ALL, [12, 21], 0.8)),
  'plastering-trowel': P(4, ['press'], press(ALL, [12, 19], 1)),
  'pointing-trowel': P(3, ['swing'], swing(ALL, [3.89, 20.11], 6)),
  'notched-trowel': P(2, ['rattle'], rattle(ALL, [12, 19.5], 1)),
  'bull-float': P(3, ['press'], rattle(ALL, [11.75, 20.5], 1)),
  'screed-board': P(4, ['rattle'], rattle([0, 1], [12, 10.01], 1.2)),
  'concrete-finishing-broom': P(6, ['swing'], swing(ALL, [12, 3], 5)),
  'line-level': P(4, ['swing'], swing([1, 2, 3], [12, 6.5], 5)),
  'string-line': P(4, ['rattle'], rattle(2, [12, 7.5], 1)),
}
