// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, press, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'stone-block': 'industry',
  'geologist-hammer': 'industry',
  'rock-sieve': 'industry',
  'borehole-rig': 'industry',
}

export const recipes: Record<string, Recipe> = {
  'stone-block': (p) => [
    poly(
      [
        [3, 9.5],
        [7.5, 5],
        [21, 5],
        [21, 14.5],
        [16.5, 19],
        [3, 19],
      ],
      [1.5, 1.5, 1.5, 1.5, 1.5, 1.5],
      p,
    ),
    pline(
      [
        [3.11, 9.5],
        [16.5, 9.5],
        [16.5, 18.89],
      ],
      [0, 1, 0],
      p,
    ),
    path('M16.21 9.79L20.56 5.44'),
    path('M9 9.5L11 12L8.5 14L10 16'),
  ],
  'geologist-hammer': (p) => [
    path('M4 4h10c3.5 0 6 2 7 5.5-2.5-1.8-4.5-2.2-7-2H4z'),
    rect(8.5, 7.5, 3.5, 13.5, R(1.5, p, 1.75)),
    path('M8.5 14.5L12 14.5'),
  ],
  'rock-sieve': (p) => [
    poly(
      [
        [2.5, 9.5],
        [21.5, 9.5],
        [18.5, 14],
        [5.5, 14],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    poly(
      [
        [6, 9.5],
        [7, 6],
        [10, 5],
        [11.5, 9.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
    poly(
      [
        [11.5, 9.5],
        [13.5, 4],
        [17, 5.5],
        [18, 9.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
    dot(8, 17),
    dot(12, 19),
    dot(16, 17),
  ],
  'borehole-rig': (p) => [
    pline(
      [
        [4.5, 20],
        [12, 3],
        [19.5, 20],
      ],
      [0, 1, 0],
      p,
    ),
    rect(9.5, 10, 5, 5, R(1, p, 2.5)),
    path('M12 3L12 10'),
    path('M12 15L12 21.5'),
    path('M2.5 20L21.5 20'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'stone-block': P(4, ['drop'], press(ALL, [12, 19], 1)),
  'geologist-hammer': P(3, ['strike'], swing(ALL, [10.2, 20], 12)),
  'rock-sieve': P(6, ['shake'], rattle(ALL, [12, 11.92], 1)),
  'borehole-rig': P(5, ['drill'], press([1, 2], [12, 3], 1.2)),
}
