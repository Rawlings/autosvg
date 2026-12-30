// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, flicker, lift, P, type PoseSpec, pop, press, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'ore-crusher': 'industry',
  'miner-lamp': 'industry',
  'canary-cage': 'industry',
  dynamite: 'industry',
  'detonator-box': 'industry',
  'mine-entrance': 'industry',
  'headlamp-helmet': 'industry',
  'mine-shaft-elevator': 'industry',
  'tunnel-boring-machine': 'industry',
  'rock-crusher-jaw': 'industry',
}

export const recipes: Record<string, Recipe> = {
  'ore-crusher': (p) => [
    pline(
      [
        [3, 5.5],
        [6.5, 10],
        [17.5, 10],
        [21, 5.5],
      ],
      [0, 1, 1, 0],
      p,
    ),
    poly(
      [
        [9, 3],
        [13.5, 2.5],
        [15, 5.5],
        [12, 7],
        [9.5, 6],
      ],
      [0.6, 0.6, 0.6, 0.6, 0.6],
      p,
    ),
    round(7.5, 15.5, 3.5, p),
    round(16.5, 15.5, 3.5, p),
    path('M7.5 12L7.5 19M4 15.5L11 15.5'),
    path('M16.5 12L16.5 19M13 15.5L20 15.5'),
    dot(12, 21),
  ],
  'miner-lamp': (p) => [
    path('M9 6.5C9 1.5 15 1.5 15 6.5'),
    rect(7, 6.5, 10, 3, R(1, p, 1.5)),
    rect(8, 9.5, 8, 8, R(0.5, p, 4)),
    rect(6, 17.5, 12, 4, R(1.5, p, 2)),
    path('M12 11.5C14 13.5 13.5 15.5 12 15.5S10 13.5 12 11.5Z'),
  ],
  'canary-cage': (p) => [
    path('M3 21.5L3 12.5C3 8 7 5.5 12 5.5S21 8 21 12.5L21 21.5Z'),
    round(12, 4, 1, p),
    path('M8.5 17C10 16 10 15 10 13.5C10 12 11 11 12.5 11S15 12 15 13.5L17 14.5L15 15.3C14.5 16.8 13.5 17.5 12 17.5Z'),
    path('M6 9L6 21.5'),
    path('M18 9L18 21.5'),
    dot(12.5, 13.5),
  ],
  dynamite: (p) => [
    rect(3.5, 9, 5, 12.5, R(1.5, p, 2.5)),
    rect(8.5, 9, 5, 12.5, R(1.5, p, 2.5)),
    rect(13.5, 9, 5, 12.5, R(1.5, p, 2.5)),
    path('M3.5 15.5L18.5 15.5'),
    path('M11 9C11 5 14 3.5 17 5'),
    path('M19 3.5L20 2.5'),
    path('M19.5 6L21 6.5'),
  ],
  'detonator-box': (p) => [
    rect(2.5, 11.5, 13, 9, R(2, p, 4.5)),
    path('M5.5 7C5.5 2.5 12.5 2.5 12.5 7Z'),
    path('M9 7L9 11.5'),
    dot(6.5, 16),
    dot(11.5, 16),
    path('M15.5 16C20.5 16 16.5 6 21.5 5.5'),
  ],
  'mine-entrance': (p) => [
    path('M2.5 20L9 4.5L15 4.5L21.5 20'),
    pline(
      [
        [7, 20],
        [7, 11],
        [17, 11],
        [17, 20],
      ],
      [0, 0.8, 0.8, 0],
      p,
    ),
    path('M10.5 20L11 14.5'),
    path('M13.5 20L13 14.5'),
    path('M2.5 20L21.5 20'),
  ],
  'headlamp-helmet': (p) => [
    path('M3 17.5C3 11 6.5 6.5 11 6.5S18 11 18 17.5'),
    path('M3 17.5L20 17.5'),
    round(16, 11.5, 3, p),
    path('M20.5 9L21.5 7.5'),
    path('M20.5 12L21.5 12.5'),
  ],
  'mine-shaft-elevator': (p) => [
    path('M3 2.5L3 21.5'),
    path('M21 2.5L21 21.5'),
    path('M7.29 9.79L12 5.5L16.71 9.79'),
    path('M12 2.5L12 5.5'),
    rect(7, 9.5, 10, 12, R(1, p, 5)),
    path('M10.5 9.5L10.5 21.5'),
    path('M13.5 9.5L13.5 21.5'),
  ],
  'tunnel-boring-machine': (p) => [
    rect(2.5, 7, 11.5, 10, R(1.5, p, 5)),
    rect(14, 3.5, 4, 17, R(1, p, 2)),
    path('M18 5L21.5 7L18 9L21.5 12L18 15L21.5 17L18 19'),
    path('M6.5 7L6.5 17'),
    path('M10.5 7L10.5 17'),
  ],
  'rock-crusher-jaw': (p) => [
    poly(
      [
        [2.5, 3.5],
        [7, 3.5],
        [9, 7.5],
        [7.5, 9.5],
        [10, 12.5],
        [8.5, 14.5],
        [11, 18],
        [11, 21],
        [2.5, 21],
      ],
      [0.6, 0.6, 0.6, 0.6, 0.6, 0.6, 0.6, 0.6, 0.6],
      p,
    ),
    poly(
      [
        [21.5, 3.5],
        [17, 3.5],
        [15, 7.5],
        [16.5, 9.5],
        [14, 12.5],
        [15.5, 14.5],
        [13, 18],
        [13, 21],
        [21.5, 21],
      ],
      [0.6, 0.6, 0.6, 0.6, 0.6, 0.6, 0.6, 0.6, 0.6],
      p,
    ),
    poly(
      [
        [10.8, 3],
        [13.3, 2.5],
        [13.5, 6],
        [11, 6.5],
      ],
      [0.6, 0.6, 0.6, 0.6],
      p,
    ),
    dot(12, 10),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'ore-crusher': P(7, ['rattle'], rattle([2, 3, 4, 5], [12, 15.5], 0.8), lift(1, [11.94, 4.74], 0.8)),
  'miner-lamp': P(5, ['flicker'], flicker(4, [12, 15.5])),
  'canary-cage': P(6, ['swing'], swing(ALL, [12, 4], 8)),
  dynamite: P(7, ['rattle'], rattle(ALL, [12.25, 21.5], 0.8)),
  'detonator-box': P(6, ['press'], press([1, 2], [9, 11.5], 1.2)),
  'mine-entrance': P(5, ['pop'], pop(1, [12, 20], 0.08)),
  'headlamp-helmet': P(5, ['pop'], pop([2, 3, 4], [16, 11.5], 0.15)),
  'mine-shaft-elevator': P(7, ['lift'], lift([2, 3, 4, 5, 6], [12, 12], 1)),
  'tunnel-boring-machine': P(5, ['rattle'], rattle([0, 1, 2, 3, 4], [12, 12], 0.8)),
  'rock-crusher-jaw': P(4, ['press'], press(0, [6.75, 12.25], 1), press(1, [17.25, 12.25], -1)),
}
