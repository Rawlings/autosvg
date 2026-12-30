// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, on, P, type PoseSpec, pop, press, pulse, stagger, swing } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'go-board': 'play',
  'backgammon-board': 'play',
  'dice-cup': 'play',
  'twenty-sided-die': 'play',
  'four-sided-die': 'play',
  'shogi-piece': 'play',
  'xiangqi-piece': 'play',
}

export const recipes: Record<string, Recipe> = {
  'go-board': (p) => [
    rect(3, 3, 18, 18, R(2, p, 9)),
    path('M9 3v4M9 11v10M15 3v4M15 11v2M15 17v4M3 9h4M11 9h2M17 9h4M3 15h10M17 15h4'),
    round(9, 9, 2, p),
    round(15, 9, 2, p),
    round(15, 15, 2, p),
  ],
  'backgammon-board': (p) => [
    rect(2.5, 3.5, 19, 17, R(2, p, 8.5)),
    path('M12 3.5L12 20.5'),
    path('M4.5 3.5L6 10L7.5 3.5M13.5 3.5L16 10L17.5 3.5'),
    path('M6.5 20.5L8 14L9.5 20.5M15 20.5L16.5 14L18 20.5'),
  ],
  'dice-cup': (p) => [
    path('M3 3.5L12 3.5L10.8 20L4.2 20Z'),
    path('M3.3 7.5L11.7 7.5'),
    rect(14, 12.5, 7.5, 7.5, R(1.5, p, 3.75)),
    dot(16.5, 15),
    dot(19, 17.5),
  ],
  'twenty-sided-die': () => [
    path('M12 2.5L20.5 7.3L20.5 16.7L12 21.5L3.5 16.7L3.5 7.3Z'),
    path('M12 7L16.5 15L7.5 15Z'),
    path(
      'M12 2.5L12 7M3.5 7.3L12 7L20.5 7.3M3.5 16.7L7.5 15M20.5 16.7L16.5 15M3.5 7.3L7.5 15M20.5 7.3L16.5 15M12 21.5L7.5 15M12 21.5L16.5 15',
    ),
  ],
  'four-sided-die': () => [path('M12 4.5L21.5 20L2.5 20Z'), path('M12 4.5L12 16L2.5 20M12 16L21.5 20')],
  'shogi-piece': (p) => [
    poly(
      [
        [12, 2.5],
        [18.5, 6],
        [20.5, 21.5],
        [3.5, 21.5],
        [5.5, 6],
      ],
      [1, 1, 1, 1, 1],
      p,
    ),
    path('M9 10.5L15 10.5M12 8.5L12 17.5M9 14.5L15 14.5M9 17.5L15 17.5'),
  ],
  'xiangqi-piece': (p) => [
    round(12, 12, 9.5, p),
    round(12, 12, 6.5, p),
    path('M9 9.5L15 9.5M12 9.5L12 16M9 12.5L15 12.5M9.5 16L14.5 16'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'go-board': P(5, ['pop'], pop(3, [15, 9], 0.2), pop(4, [15, 15], 0.2)),
  'backgammon-board': P(4, ['bounce'], ...stagger([2, 3], { x: 0, y: 0.8 })),
  'dice-cup': P(
    5,
    ['rattle'],
    swing([0, 1], [7.5, 20], 8),
    on([2, 3, 4], [17.75, 16.25], pulse(1, { t: 0.3, w: 0.7, r: 20, y: -0.8 })),
  ),
  'twenty-sided-die': P(3, ['rattle'], swing(ALL, [12, 12], 15)),
  'four-sided-die': P(2, ['rattle'], swing(ALL, [12, 12.25], 15)),
  'shogi-piece': P(2, ['press'], press(ALL, [12, 21.5], 1)),
  'xiangqi-piece': P(3, ['press'], press(ALL, [12, 21.5], 1)),
}
