// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, on, P, type PoseSpec, pulse, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'dormer-window': 'industry',
  gutter: 'industry',
  downspout: 'industry',
  'gutter-bracket': 'industry',
  'rain-head': 'industry',
  'flashing-strip': 'industry',
  'roof-membrane-roll': 'industry',
  'shingle-bundle': 'industry',
  'slate-tile': 'industry',
  'thatch-bundle': 'industry',
}

export const recipes: Record<string, Recipe> = {
  'dormer-window': (p) => [
    path('M6 16.5L6 9.5L12 4L18 9.5L18 16.5'),
    rect(9.5, 10.5, 5, 6, R(0.5, p, 2.5)),
    path('M2.5 21L6 16.5L18 16.5L21.5 21'),
    path('M12 10.5L12 16.5'),
  ],
  gutter: () => [
    path('M2.5 12C2.5 22 12.5 22 12.5 12Z'),
    path('M2.5 12L11.5 5L21.5 5L12.5 12'),
    path('M21.5 5C21.5 11 17.5 15 10.78 17.82'),
  ],
  downspout: (p) => [
    rect(3.5, 2.5, 10, 3, R(1, p, 1.5)),
    path('M6 5.5L6 15C6 18.5 8.5 21 12 21L16 21L16 16.5L12.5 16.5C11.5 16.5 11 16 11 15L11 5.5'),
    path('M6 11L11 11'),
    path('M19 18L20.5 17'),
    path('M19 21L20.5 21.5'),
  ],
  'gutter-bracket': (p) => [
    rect(3.5, 3, 4, 13, R(1, p, 2)),
    dot(5.5, 6),
    dot(5.5, 12.5),
    path('M7.5 11L9.5 11C9.5 16 11.5 18.5 14.5 18.5S19.5 16 19.5 11L21.5 11'),
    path('M7.21 15.71C9 19 11.5 21.5 14.5 21.5'),
  ],
  'rain-head': (p) => [
    path('M20.5 2.5L20.5 21.5'),
    poly(
      [
        [7, 10.5],
        [20.5, 10.5],
        [20.5, 15],
        [17.5, 18],
        [10, 18],
        [7, 15],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M7 13L20.5 13'),
    path('M11.5 18L11.5 21.5M16 18L16 21.5'),
    pline(
      [
        [2.5, 3],
        [12, 3],
        [12, 6],
      ],
      [0, 0.5, 0],
      p,
    ),
    path('M2.5 6L9 6'),
    dot(11, 8.5),
  ],
  'flashing-strip': (p) => [
    poly(
      [
        [2.5, 9.5],
        [14.5, 3.5],
        [21.5, 7],
        [9.5, 13],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M2.5 9.5L9.5 13L9.5 20.5L21.5 14.5L21.5 7'),
    path('M9.5 16.5L21.5 10.5'),
  ],
  'roof-membrane-roll': (p) => [
    rect(6, 2.5, 15.5, 7, R(3.5, p, 3.5)),
    path('M18 2.5C15.5 3.5 15.5 8.5 18 9.5'),
    pline(
      [
        [7.76, 9.04],
        [3, 18.5],
        [14.5, 18.5],
        [18.96, 9.37],
      ],
      [0, 0.5, 0.5, 0],
      p,
    ),
    pline(
      [
        [3, 21.5],
        [17, 21.5],
        [21.5, 12.5],
      ],
      [0, 0.5, 0],
      p,
    ),
  ],
  'shingle-bundle': (p) => [
    poly(
      [
        [2.5, 9],
        [8, 4],
        [21.5, 4],
        [16, 9],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M2.5 8.68L2.5 20.5L16 20.5L16 9'),
    path('M21.5 4.32L21.5 15.5L16 20.5'),
    path(
      'M2.5 13C2.5 14.5 7 14.5 7 13C7 14.5 11.5 14.5 11.5 13C11.5 14.5 16 14.5 16 13M2.5 17C2.5 18.5 7 18.5 7 17C7 18.5 11.5 18.5 11.5 17C11.5 18.5 16 18.5 16 17',
    ),
    path('M9.25 9L14.75 4'),
  ],
  'slate-tile': (p) => [
    poly(
      [
        [3, 3],
        [21, 3],
        [21, 11],
        [18, 12],
        [15, 10.5],
        [12, 11.5],
        [8, 10.5],
        [6, 12],
        [3, 11],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M12 3L12 11.5'),
    pline(
      [
        [7.5, 10.92],
        [7.5, 20.5],
        [10, 19.5],
        [12.5, 21.5],
        [16.5, 20],
        [16.5, 11.2],
      ],
      [0, 0.5, 0.5, 0.5, 0.5, 0],
      p,
    ),
    pline(
      [
        [3, 10.93],
        [3, 18],
        [7.5, 19.5],
      ],
      [0, 0.5, 0],
      p,
    ),
    pline(
      [
        [21, 10.93],
        [21, 18],
        [16.5, 19.5],
      ],
      [0, 0.5, 0],
      p,
    ),
  ],
  'thatch-bundle': (p) => [
    rect(7.5, 10.5, 9, 3.5, R(1.5, p, 1.75)),
    path('M9 10.5L5.5 3.5M10.5 10.5L8.5 2.5M12 10.5L12 3.5M13.5 10.5L15.5 2.5M15 10.5L18.5 4'),
    path('M9 14L6 21.5M11 14L10 20.5M13 14L14 21.5M15 14L18 20.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'dormer-window': P(4, ['rattle'], rattle([0, 1, 3], [12, 16], 0.9)),
  gutter: P(3, ['rattle'], rattle(ALL, [12, 12.25], 0.9)),
  downspout: P(5, ['rattle'], rattle(ALL, [12, 2.5], 0.8)),
  'gutter-bracket': P(5, ['rattle'], rattle([3, 4], [7.5, 13], 1)),
  'rain-head': P(7, ['drip'], lift(6, [11, 8], -1)),
  'flashing-strip': P(3, ['lift'], lift(ALL, [12, 20.5], 1)),
  'roof-membrane-roll': P(
    4,
    ['spin'],
    lift([0, 1], [13.75, 6], 0.8),
    on(2, [11.13, 9.04], pulse(1, { t: 0.2, w: 0.7, y: 0.6 })),
  ),
  'shingle-bundle': P(5, ['rattle'], rattle(ALL, [12, 20.5], 0.9)),
  'slate-tile': P(5, ['swing'], swing(ALL, [12, 3], 8)),
  'thatch-bundle': P(3, ['rattle'], rattle(1, [12, 10.5], 0.9), rattle(2, [12, 14], 0.8)),
}
