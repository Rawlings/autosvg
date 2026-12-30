// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, on, P, type PoseSpec, pop, press, pulse, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'relay-baton': 'sport',
  javelin: 'sport',
  discus: 'sport',
  'shot-put': 'sport',
  'throwing-hammer': 'sport',
  'high-jump-bar': 'sport',
  'long-jump-pit': 'sport',
  'running-track': 'sport',
}

export const recipes: Record<string, Recipe> = {
  'relay-baton': (p) => [
    poly(
      [
        [17.6, 2.87],
        [21.13, 6.4],
        [8.4, 19.13],
        [4.87, 15.6],
      ],
      [2.5, 2.5, 2.5, 2.5],
      p,
    ),
    path('M9.73 10.73L13.26 14.26'),
    path('M13.5 7L17 10.5'),
    path('M3.5 13L6 10.5'),
    path('M11 20.5L13.5 18'),
  ],
  javelin: (p) => [
    path('M3 21L16.5 7.5'),
    poly(
      [
        [21, 3],
        [19.5, 9],
        [16.5, 7.5],
        [15, 4.5],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M8 13.5L10.5 16'),
  ],
  discus: () => [
    path('M20 7C21.8 10.2 19.2 14.7 14.5 17.4S4.5 19.8 3 16.6S3.8 8.9 8.5 6.2S18.2 3.8 20 7Z'),
    path('M2.66 13.34C7 16.5 16 12.5 20.5 9'),
    path('M16.5 19.5L20 17'),
    path('M20 20.5L21.5 19.5'),
  ],
  'shot-put': (p) => [
    round(12.5, 9, 6.5, p),
    path('M3.5 14.5C6 18 8.5 19 11.5 19L15.5 19C17.5 19 19 18 20 15.5C20.8 13.5 18.5 12.5 17.5 14L16 16'),
    path('M9.5 18.83L9.5 21.5'),
  ],
  'throwing-hammer': (p) => [
    round(16.5, 16.5, 4.5, p),
    path('M13.3 13.3L7.44 7.44'),
    poly(
      [
        [8, 8],
        [2.8, 7],
        [7, 2.8],
      ],
      [1, 1, 1],
      p,
    ),
  ],
  'high-jump-bar': () => [
    path('M4 8L4 21'),
    path('M20 8L20 21'),
    path('M2.5 12L21.5 12'),
    path('M6 8C8 1.5 16 1.5 18 8'),
    path('M2.5 21L5.5 21'),
    path('M18.5 21L21.5 21'),
  ],
  'long-jump-pit': (p) => [
    pline(
      [
        [2.5, 14.5],
        [9, 14.5],
        [9, 19.5],
        [21.5, 19.5],
        [21.5, 14.5],
      ],
      [0, 0.5, 0.5, 0.5, 0],
      p,
    ),
    path('M4 9.5C7.5 2.5 14 2.5 16.5 12.5'),
    pline(
      [
        [13.5, 10.5],
        [16.5, 13],
        [17.5, 9.5],
      ],
      [0, 0.5, 0],
      p,
    ),
    dot(12.5, 17),
    dot(17, 17),
  ],
  'running-track': (p) => [
    rect(2.5, 5, 19, 14, R(7, p, 7)),
    rect(7, 9.5, 10, 5, R(2.5, p, 2.5)),
    path('M12 14.5L12 19'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'relay-baton': P(
    5,
    ['pass'],
    on([0, 1, 2], [13, 10.99], pulse(1, { t: 0, w: 0.7, x: 1, y: -1 })),
    on([3, 4], [8.5, 15.5], pulse(1, { t: 0.3, w: 0.6, x: -0.4, y: 0.4 })),
  ),
  javelin: P(
    3,
    ['throw'],
    on(ALL, [11.91, 12.09], pulse(1, { t: 0, w: 0.7, x: 1, y: -1 }), pulse(1, { t: 0.6, w: 0.4, r: 3 })),
  ),
  discus: P(
    4,
    ['spin'],
    swing([0, 1], [11.56, 11.8], 10),
    on([2, 3], [19, 18.75], pulse(1, { t: 0.3, w: 0.6, x: 0.1, y: 0.1 })),
  ),
  'shot-put': P(
    3,
    ['put'],
    on(ALL, [11.83, 12], pulse(1, { t: 0, w: 0.6, x: 0.8, y: -1.2 }), pulse(1, { t: 0.6, w: 0.4, y: 0.6 })),
  ),
  'throwing-hammer': P(3, ['whirl'], swing([0, 1, 2], [8, 8], 10)),
  'high-jump-bar': P(
    6,
    ['clear'],
    on(3, [12, 5.56], pulse(1, { t: 0, w: 0.6, y: -0.8 })),
    on(2, [12, 12], pulse(1, { t: 0.4, w: 0.6, y: 1 })),
  ),
  'long-jump-pit': P(
    5,
    ['leap'],
    on([1, 2], [10.75, 8.6], pulse(1, { t: 0, w: 0.6, y: -1 })),
    press([3, 4], [14.75, 17], 0.8),
  ),
  'running-track': P(3, ['lap'], pop(1, [12, 12], 0.1), on(2, [12, 16.75], pulse(1, { t: 0.3, w: 0.6, x: 3 }))),
}
