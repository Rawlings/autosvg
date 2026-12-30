// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, press, rattle, swing } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  microplane: 'tools',
  'potato-masher': 'tools',
  'potato-ricer': 'tools',
  'can-opener': 'tools',
  nutcracker: 'tools',
  'apple-corer': 'tools',
  'melon-baller': 'tools',
  'ice-cream-scoop': 'tools',
}

export const recipes: Record<string, Recipe> = {
  microplane: (p) => [
    poly(
      [
        [16.6, 3.16],
        [20.84, 7.4],
        [11.65, 16.6],
        [7.4, 12.35],
      ],
      [2.5, 2.5, 2.5, 2.5],
      p,
    ),
    poly(
      [
        [8.46, 13.41],
        [10.59, 15.54],
        [5.99, 20.13],
        [3.87, 18.01],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M15.18 7.4L17.3 8.11'),
    path('M13.06 9.53L15.18 10.23'),
    path('M10.94 11.65L13.06 12.35'),
  ],
  'potato-masher': (p) => [
    rect(9.5, 2.5, 5, 8, R(2.5, p, 2.5)),
    path('M12 10.5L12 16.44'),
    pline(
      [
        [4, 20.5],
        [4, 16],
        [8, 16],
        [8, 20.5],
        [12, 20.5],
        [12, 16],
        [16, 16],
        [16, 20.5],
        [20, 20.5],
        [20, 16],
      ],
      [0, 1.5, 1.5, 1.5, 1.5, 1.5, 1.5, 1.5, 1.5, 0],
      p,
    ),
  ],
  'potato-ricer': (p) => [
    poly(
      [
        [3, 9],
        [13, 9],
        [11.5, 16],
        [4.5, 16],
      ],
      [2, 2, 2, 2],
      p,
    ),
    path('M3 3.5L21 3.5'),
    path('M8 3.5L8 9'),
    path('M12.45 10.5L21 10.5'),
    path('M5.5 18.5L5.5 21'),
    path('M8 18.5L8 21'),
    path('M10.5 18.5L10.5 21'),
  ],
  'can-opener': (p) => [
    round(9, 7, 4, p),
    round(9, 7, 1.5, p),
    poly(
      [
        [5.64, 10.16],
        [9.06, 10.89],
        [6.78, 21.64],
        [3.35, 20.92],
      ],
      [1.7, 1.7, 1.7, 1.7],
      p,
    ),
    poly(
      [
        [9.95, 11.32],
        [12.98, 9.57],
        [18.48, 19.09],
        [15.45, 20.84],
      ],
      [1.7, 1.7, 1.7, 1.7],
      p,
    ),
    path('M12.88 6L16 6'),
    rect(16, 2.5, 3.5, 7, R(1.75, p, 1.75)),
  ],
  nutcracker: (p) => [
    round(12, 4, 1.5, p),
    path('M10.9 5C9.5 7.5 8 9.5 8 12.5C8 15.5 6.5 18 5.5 21'),
    path('M13.1 5C14.5 7.5 16 9.5 16 12.5C16 15.5 17.5 18 18.5 21'),
    round(12, 12.5, 4, p),
    path('M12 8.5c-2 2 2 2 0 4s2 2 0 4'),
  ],
  'apple-corer': (p) => [
    path('M12 8.5C9.5 6.5 4 7 4 13c0 5 4 9 8 7.5c4 1.5 8-2.5 8-7.5c0-6-5.5-6.5-8-4.5z'),
    rect(7.5, 2.5, 9, 2.5, R(1.25, p, 1.25)),
    path('M10.5 5L10.5 16.5'),
    path('M13.5 5L13.5 16.5'),
  ],
  'melon-baller': (p) => [
    round(15.88908729652601, 8.11091270347399, 4, p),
    path('M14.47 6.7A2 2 45 0 0 17.3 9.53'),
    poly(
      [
        [12, 9.88],
        [14.12, 12],
        [9.53, 16.6],
        [7.4, 14.47],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    round(6.696699141100894, 17.303300858899107, 2.5, p),
  ],
  'ice-cream-scoop': (p) => [
    path('M3.5 10h12a6 6 0 0 1-12 0z'),
    path('M5 10C3 6 5.5 3 9.5 3s6.5 3 4.5 7'),
    poly(
      [
        [14.81, 13.54],
        [20.47, 19.2],
        [18.35, 21.32],
        [12.69, 15.66],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
  ],
}

export const poses: Record<string, PoseSpec> = {
  microplane: P(5, ['rattle'], rattle(ALL, [12.15, 11.85], 1)),
  'potato-masher': P(3, ['press'], press(ALL, [12, 20.5], 1.2)),
  'potato-ricer': P(7, ['press'], press([1, 2], [12, 3.5], 1.5)),
  'can-opener': P(6, ['swing'], swing([4, 5], [9, 7], 20)),
  nutcracker: P(5, ['press'], swing(1, [12, 4], 6), swing(2, [12, 4], -6)),
  'apple-corer': P(4, ['press'], press([1, 2, 3], [12, 2.5], 1.2)),
  'melon-baller': P(4, ['swing'], swing(ALL, [12.04, 11.96], 15)),
  'ice-cream-scoop': P(3, ['lift'], lift(1, [9.5, 10], 1.2)),
}
