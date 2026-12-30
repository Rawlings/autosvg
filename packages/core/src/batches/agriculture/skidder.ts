// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, press, rattle, swing } from '../../poses/dsl.ts'
import { path, pline, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  skidder: 'agriculture',
  'log-truck': 'agriculture',
  'feller-buncher': 'agriculture',
  'tree-planter': 'agriculture',
  'cable-skidding-winch': 'agriculture',
}

export const recipes: Record<string, Recipe> = {
  skidder: (p) => [
    round(10, 16.5, 3.5, p),
    round(18, 17, 3, p),
    pline(
      [
        [12, 11.5],
        [12, 4.5],
        [18, 4.5],
        [19.5, 9.5],
        [21, 10.5],
        [21, 13.5],
      ],
      [0, 1, 1, 1, 1, 0],
      p,
    ),
    path('M12 11.5L16.5 11.5'),
    pline(
      [
        [10, 13],
        [7, 5],
        [4.5, 16],
      ],
      [0, 1, 0],
      p,
    ),
    round(5, 18, 2, p),
  ],
  'log-truck': (p) => [
    path('M2.5 16L2.5 8L7 8L9 12L9 16Z'),
    round(6.5, 17.5, 2, p),
    round(17.5, 17.5, 2, p),
    path('M9 15L21.5 15'),
    round(13, 12, 2.5, p),
    round(18, 12, 2.5, p),
    round(15.5, 7.5, 2.5, p),
  ],
  'feller-buncher': (p) => [
    rect(2, 17.5, 12, 4, R(2, p, 2)),
    pline(
      [
        [3.5, 17.5],
        [3.5, 10.5],
        [8, 10.5],
        [11, 14],
        [11, 17.5],
      ],
      [0, 1, 1, 1, 0],
      p,
    ),
    pline(
      [
        [7, 10.5],
        [11.5, 5],
        [16, 11.5],
      ],
      [0, 1, 0],
      p,
    ),
    rect(18, 2.5, 3.5, 19, R(1, p, 1.75)),
    pline(
      [
        [21.5, 9],
        [16, 9],
        [16, 14],
        [21.5, 14],
      ],
      [0, 0.5, 0.5, 0],
      p,
    ),
  ],
  'tree-planter': () => [
    path('M8 3L4 11L6.5 11L3.5 16L12.5 16L9.5 11L12 11Z'),
    path('M8 16L8 19'),
    path('M2.5 20.5L13.5 20.5'),
    path('M18 3.5L18 14'),
    path('M16 3.5L20 3.5'),
    path('M15.5 14L20.5 14L20.5 17.5L18 21L15.5 17.5Z'),
  ],
  'cable-skidding-winch': (p) => [
    round(7.5, 9, 5.5, p),
    round(7.5, 9, 2, p),
    path('M3.88 13.14L3 21L12 21L11.12 13.14'),
    path('M9 3.8L19.5 14'),
    path('M16 14L22 14L22 21L16 21C14.6 21 13.5 19.5 13.5 17.5S14.6 14 16 14S18.5 15.5 18.5 17.5S17.4 21 16 21'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  skidder: P(6, ['rattle'], rattle(ALL, [12, 20], 0.8)),
  'log-truck': P(7, ['rattle'], rattle(ALL, [12, 19.5], 0.8)),
  'feller-buncher': P(5, ['rattle'], rattle(ALL, [11.75, 21.5], 0.8)),
  'tree-planter': P(6, ['press'], press([3, 4, 5], [18, 21], 1)),
  'cable-skidding-winch': P(5, ['swing'], swing([0, 1], [7.5, 9], 5)),
}
