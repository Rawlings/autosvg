// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, rattle, swing } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  maze: 'play',
  'mancala-board': 'play',
  'carrom-board': 'play',
  'table-football': 'play',
  'skee-ball-lane': 'play',
  'miniature-figure': 'play',
  'dungeon-map': 'play',
  'treasure-token': 'play',
  'disc-golf-basket': 'play',
}

export const recipes: Record<string, Recipe> = {
  maze: (p) => [
    pline(
      [
        [8, 3.5],
        [20.5, 3.5],
        [20.5, 16],
      ],
      [0, 2, 0],
      p,
    ),
    pline(
      [
        [16.5, 20.5],
        [3.5, 20.5],
        [3.5, 8],
      ],
      [0, 2, 0],
      p,
    ),
    pline(
      [
        [3.5, 12.5],
        [8, 12.5],
        [8, 8],
        [12, 8],
      ],
      [0, 1, 1, 0],
      p,
    ),
    pline(
      [
        [16, 3.5],
        [16, 12.5],
        [12, 12.5],
        [12, 16.5],
      ],
      [0, 1, 1, 0],
      p,
    ),
    pline(
      [
        [7.5, 16.5],
        [16.5, 16.5],
        [16.5, 20.5],
      ],
      [0, 1, 0],
      p,
    ),
  ],
  'mancala-board': (p) => [
    rect(2.5, 6, 19, 12, R(6, p, 6)),
    path('M5.8 10.5L5.8 13.5'),
    path('M18.2 10.5L18.2 13.5'),
    path(
      'M8.4 9.7A1.4 1.4 0 1 0 11.2 9.7A1.4 1.4 0 1 0 8.4 9.7ZM12.8 9.7A1.4 1.4 0 1 0 15.6 9.7A1.4 1.4 0 1 0 12.8 9.7ZM8.4 14.3A1.4 1.4 0 1 0 11.2 14.3A1.4 1.4 0 1 0 8.4 14.3ZM12.8 14.3A1.4 1.4 0 1 0 15.6 14.3A1.4 1.4 0 1 0 12.8 14.3Z',
    ),
  ],
  'carrom-board': (p) => [
    rect(2.5, 2.5, 19, 19, R(2.5, p, 9.5)),
    round(12, 12, 3, p),
    path('M9.5 6.5h5M9.5 17.5h5M6.5 9.5v5M17.5 9.5v5'),
    path(
      'M5.3 6.3a1 1 0 1 0 2 0a1 1 0 1 0-2 0zM16.7 6.3a1 1 0 1 0 2 0a1 1 0 1 0-2 0zM5.3 17.7a1 1 0 1 0 2 0a1 1 0 1 0-2 0zM16.7 17.7a1 1 0 1 0 2 0a1 1 0 1 0-2 0z',
    ),
  ],
  'table-football': (p) => [
    round(10, 4.5, 2, p),
    poly(
      [
        [7, 8.5],
        [13, 8.5],
        [12, 15],
        [8, 15],
      ],
      [1, 1, 1, 1],
      p,
    ),
    rect(7.5, 15, 5, 4, R(1, p, 2)),
    path('M3 11L7.4 11M12.6 11L17 11'),
    rect(17, 9, 4.5, 4, R(1, p, 2)),
    round(17, 18.5, 2, p),
  ],
  'skee-ball-lane': (p) => [
    rect(5.5, 2.5, 13, 10, R(3, p, 5)),
    round(12, 7.5, 2, p),
    poly(
      [
        [7.5, 12.5],
        [16.5, 12.5],
        [20.5, 21.5],
        [3.5, 21.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
    round(12, 17, 2, p),
  ],
  'miniature-figure': (p) => [
    round(10, 5.5, 2.5, p),
    path('M10 9.5C7 9.5 6 12 5.7 17.5L14.3 17.5C14 12 13 9.5 10 9.5Z'),
    path('M18.5 3.5L18.5 16.5'),
    path('M16 13L21 13'),
    rect(3.5, 17.5, 13, 3.5, R(1.5, p, 1.75)),
  ],
  'dungeon-map': (p) => [
    poly(
      [
        [3.5, 3.5],
        [10.5, 3.5],
        [10.5, 7],
        [14.5, 7],
        [14.5, 3.5],
        [20.5, 3.5],
        [20.5, 11],
        [18, 11],
        [18, 13.5],
        [20.5, 13.5],
        [20.5, 20.5],
        [12, 20.5],
        [12, 16.5],
        [3.5, 16.5],
      ],
      [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
      p,
    ),
    path('M15 16L17.5 18.5M17.5 16L15 18.5'),
    path('M7 7L7 8.5M7 11.5L7 12.5L8 12.5M11 12.5L12.5 12.5'),
  ],
  'treasure-token': (p) => [
    round(12, 12, 9.5, p),
    poly(
      [
        [9.5, 8],
        [14.5, 8],
        [17, 11],
        [12, 16.5],
        [7, 11],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M7.16 11L16.84 11'),
  ],
  'disc-golf-basket': (p) => [
    rect(4.5, 3, 15, 3, R(1, p, 1.5)),
    path('M7 6L10.5 13.5M12 6L12 13.5M17 6L13.5 13.5'),
    poly(
      [
        [3.5, 13.5],
        [20.5, 13.5],
        [18.5, 17.5],
        [5.5, 17.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M12 17.5L12 21.5'),
    path('M8.5 21.5L15.5 21.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  maze: P(5, ['pop'], pop(ALL, [12, 12], 0.08)),
  'mancala-board': P(4, ['rattle'], rattle(ALL, [12, 12], 0.8)),
  'carrom-board': P(4, ['pop'], pop(1, [12, 12], 0.12)),
  'table-football': P(6, ['swing'], swing([0, 1, 2], [10, 11], 14)),
  'skee-ball-lane': P(4, ['lift'], lift(3, [12, 17], 2)),
  'miniature-figure': P(5, ['lift'], lift(ALL, [12.25, 21], 1)),
  'dungeon-map': P(3, ['pop'], pop(1, [16.25, 17.25], 0.2)),
  'treasure-token': P(3, ['pop'], pop([1, 2], [12, 12.13], 0.12)),
  'disc-golf-basket': P(5, ['rattle'], rattle(1, [12, 6], 0.8)),
}
