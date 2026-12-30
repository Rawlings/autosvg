// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, on, P, type PoseSpec, pop, press, pulse, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'goalkeeper-glove': 'sport',
  'soccer-pitch': 'sport',
  'tennis-court': 'sport',
  'basketball-court': 'sport',
  'baseball-diamond': 'sport',
  'substitution-board': 'sport',
  'tactics-board': 'sport',
  dugout: 'sport',
  hurdle: 'sport',
  'starting-block': 'sport',
}

export const recipes: Record<string, Recipe> = {
  'goalkeeper-glove': (p) => [
    path(
      'M8 17C7 15 5.5 13.5 4 11.5S5 7.7 6.8 9.5L8 10.8L8 5.5C8 3 11 3 11 5.5L11 4.5C11 2 14 2 14 4.5L14 5.5C14 3 17 3 17 5.5L17 7.5C17 5 20 5 20 7.5L20 14C20 15.5 19.5 16 18.5 17Z',
    ),
    rect(7.5, 17, 11.5, 4.5, R(1, p, 2.25)),
    path('M11 17C11 14 12 12.5 13.8 12.5S16.5 14 16.5 17'),
  ],
  'soccer-pitch': (p) => [
    rect(2.5, 5, 19, 14, R(1.5, p, 7)),
    path('M12 5L12 19'),
    round(12, 12, 3, p),
    path('M2.5 9L6 9L6 15L2.5 15'),
    path('M21.5 9L18 9L18 15L21.5 15'),
  ],
  'tennis-court': (p) => [
    rect(5, 2.5, 14, 19, R(1, p, 7)),
    path('M3 12L21 12'),
    path('M8 2.5L8 21.5'),
    path('M16 2.5L16 21.5'),
    path('M8 7L16 7'),
    path('M8 17L16 17'),
    path('M12 7L12 17'),
  ],
  'basketball-court': (p) => [
    rect(2.5, 5, 19, 14, R(1.5, p, 7)),
    path('M12 5L12 19'),
    round(12, 12, 2.5, p),
    path('M2.5 7.5C8.5 8 8.5 16 2.5 16.5'),
    path('M21.5 7.5C15.5 8 15.5 16 21.5 16.5'),
  ],
  'baseball-diamond': (p) => [
    path('M12 21L2.5 10C5.5 1 18.5 1 21.5 10Z'),
    poly(
      [
        [12, 9.5],
        [16, 13.5],
        [12, 17.5],
        [8, 13.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
    dot(12, 13.5),
  ],
  'substitution-board': (p) => [
    rect(2.5, 4, 19, 11, R(2, p, 5.5)),
    path('M12 4L12 15'),
    path('M7.2 7L7.2 12'),
    pline(
      [
        [5, 10],
        [7.2, 12.2],
        [9.4, 10],
      ],
      [0, 0.5, 0],
      p,
    ),
    path('M16.8 12L16.8 7'),
    pline(
      [
        [14.6, 9],
        [16.8, 6.8],
        [19, 9],
      ],
      [0, 0.5, 0],
      p,
    ),
    path('M12 15L12 21'),
  ],
  'tactics-board': (p) => [
    rect(3, 3, 18, 18, R(2.5, p, 9)),
    path('M6.5 6.5L9.5 9.5'),
    path('M9.5 6.5L6.5 9.5'),
    round(16, 16.5, 2, p),
    path('M8 17C8 13 11 11 16.19 8.34'),
    pline(
      [
        [13.5, 8],
        [16.5, 8.2],
        [15.5, 11],
      ],
      [0, 0.5, 0],
      p,
    ),
  ],
  dugout: () => [
    path('M2.5 8.5C5 2 19 2 21.5 8.5Z'),
    path('M4 8.5L4 20.5'),
    path('M20 8.5L20 20.5'),
    path('M7.5 14.5L16.5 14.5'),
    path('M9 14.5L9 18'),
    path('M15 14.5L15 18'),
    path('M2.5 20.5L21.5 20.5'),
  ],
  hurdle: (p) => [
    rect(2.5, 5, 18, 4, R(1, p, 2)),
    path('M5.5 9L5.5 19'),
    path('M17.5 9L17.5 19'),
    path('M5.5 19L9.5 19'),
    path('M17.5 19L21.5 19'),
    path('M11.5 5L11.5 9'),
  ],
  'starting-block': (p) => [
    rect(2.5, 16, 19, 3, R(1, p, 1.5)),
    poly(
      [
        [5, 6],
        [8.5, 4.5],
        [12, 12],
        [8.5, 13.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M9.95 12.88L11 16'),
    poly(
      [
        [14, 8],
        [17, 7],
        [20, 13],
        [17, 14.2],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M18.2 13.7L19 16'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'goalkeeper-glove': P(3, ['save'], swing(ALL, [11.77, 21.5], 8)),
  'soccer-pitch': P(
    5,
    ['kickoff'],
    pop(2, [12, 12], 0.15),
    on([3, 4], [12, 12], pulse(1, { t: 0.3, w: 0.6, s: 0.04 })),
  ),
  'tennis-court': P(7, ['rally'], press(1, [12, 12], 1)),
  'basketball-court': P(
    5,
    ['tipoff'],
    pop(2, [12, 12], 0.15),
    on([3, 4], [12, 12], pulse(1, { t: 0.3, w: 0.6, s: 0.05 })),
  ),
  'baseball-diamond': P(
    3,
    ['run'],
    pop(1, [12, 13.5], 0.1),
    swing(2, [12, 13.5], 10),
    on(1, [12, 13.5], pulse(1, { t: 0.4, w: 0.6, y: -0.8 })),
  ),
  'substitution-board': P(7, ['raise'], lift(ALL, [12, 21], 1)),
  'tactics-board': P(
    6,
    ['plan'],
    press(3, [16, 16.5], -1),
    on([4, 5], [12.15, 12.5], pulse(1, { t: 0.3, w: 0.6, x: 0.8, y: -0.6 })),
  ),
  dugout: P(7, ['settle'], press(0, [12, 6.06], 0.8), press([3, 4, 5], [12, 18], 0.5)),
  hurdle: P(6, ['clip'], swing([0, 5], [2.5, 7], 6), on([1, 2], [11.5, 19], pulse(1, { t: 0.3, w: 0.6, r: 4 }))),
  'starting-block': P(5, ['push'], press([1, 2], [8.5, 16], 1), press([3, 4], [17.01, 16], 1)),
}
