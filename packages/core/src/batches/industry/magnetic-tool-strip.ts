// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, press, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'magnetic-tool-strip': 'industry',
  'shop-stool': 'industry',
  'shop-vacuum': 'industry',
  'rag-roll': 'industry',
  'degreaser-can': 'industry',
  'hand-cleaner-dispenser': 'industry',
  'air-ratchet': 'industry',
  'air-impact-wrench': 'industry',
  'needle-scaler': 'industry',
  'die-grinder': 'industry',
}

export const recipes: Record<string, Recipe> = {
  'magnetic-tool-strip': (p) => [
    rect(2.5, 10, 19, 4, R(1.5, p, 2)),
    rect(5.5, 2.5, 3.5, 7.5, R(1.5, p, 1.75)),
    path('M7.25 14L7.25 21'),
    path('M14 3v2c0 1.5 1 2.5 2.5 2.5S19 6.5 19 5V3'),
    path('M16.5 7.5V10M16.5 14v4'),
    round(16.5, 20, 2, p),
  ],
  'shop-stool': (p) => [
    rect(5, 3, 14, 4.5, R(2, p, 2.25)),
    path('M12 7.5L12 17'),
    path('M8 11.5L16 11.5'),
    pline(
      [
        [5.5, 19.5],
        [12, 17],
        [18.5, 19.5],
      ],
      [0, 1, 0],
      p,
    ),
    round(5.5, 20.5, 1, p),
    round(18.5, 20.5, 1, p),
  ],
  'shop-vacuum': (p) => [
    rect(3.5, 10, 11, 8.5, R(2, p, 4.25)),
    path('M4.61 10.21C4.5 6.7 6.5 5 9 5S13.5 6.7 13.39 10.21'),
    round(5.5, 20, 1.5, p),
    round(12.5, 20, 1.5, p),
    path('M14.5 14.5C17.5 14.5 18 12.5 18 10L18 5C18 3.5 19 3 21 3'),
  ],
  'rag-roll': () => [
    path('M4 6c0-1.5 2.5-2.8 5.5-2.8S15 4.5 15 6s-2.5 2.8-5.5 2.8S4 7.5 4 6z'),
    path('M4 6v12.5c0 1.5 2.5 2.8 5.5 2.8s5.5-1.3 5.5-2.8V6'),
    path('M15 9L20 9L20 19L18.3 17.8L16.7 19L15 17.8'),
    dot(9.5, 6),
  ],
  'degreaser-can': (p) => [
    rect(5.5, 8.5, 10, 13, R(2, p, 5)),
    path('M6.61 8.71C6.5 6 8.5 5 10.5 5S14.5 6 14.39 8.71'),
    rect(9, 3, 3, 2, R(1, p, 1)),
    path('M10.5 12C11.5 13.4 12.8 14.8 12.8 16.2A2.3 2.3 0 0 1 8.2 16.2C8.2 14.8 9.5 13.4 10.5 12Z'),
    path('M16 4L19 3'),
    path('M16 6L19 7'),
  ],
  'hand-cleaner-dispenser': (p) => [
    rect(5, 2.5, 14, 12, R(3, p, 6)),
    path('M12 14.5L12 17'),
    path('M12 17c.9 1.2 1.8 2.2 1.8 3.2a1.8 1.8 0 0 1-3.6 0c0-1 .9-2 1.8-3.2z'),
    path('M9 6L15 6'),
  ],
  'air-ratchet': (p) => [
    round(7.757359312880714, 7.757359312880715, 4, p),
    dot(7.76, 7.76),
    poly(
      [
        [12, 9.17],
        [18.01, 15.18],
        [15.18, 18.01],
        [9.17, 12],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    poly(
      [
        [17.66, 15.54],
        [20.13, 18.01],
        [18.01, 20.13],
        [15.54, 17.66],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    pline(
      [
        [10.23, 13.06],
        [9.17, 15.54],
        [13.06, 19.42],
      ],
      [0, 1, 0],
      p,
    ),
  ],
  'air-impact-wrench': (p) => [
    poly(
      [
        [3, 4],
        [15, 4],
        [15, 11],
        [3, 11],
      ],
      [2.5, 2.5, 2.5, 2.5],
      p,
    ),
    poly(
      [
        [15, 5.5],
        [18.5, 6],
        [18.5, 9],
        [15, 9.5],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    rect(18.5, 6, 3, 3, R(0.5, p, 1.5)),
    poly(
      [
        [6, 11],
        [11, 11],
        [10, 18],
        [5, 18],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M10.79 12.47L13 14.5'),
    rect(4, 18, 7, 2.5, R(1, p, 1.25)),
  ],
  'needle-scaler': (p) => [
    poly(
      [
        [8.4, 10.65],
        [15.47, 3.58],
        [20.42, 8.53],
        [13.35, 15.6],
      ],
      [2, 2, 2, 2],
      p,
    ),
    poly(
      [
        [16.89, 4.99],
        [18.66, 3.22],
        [20.78, 5.34],
        [19.01, 7.11],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M9.33 11.28L3.45 14.89'),
    path('M10.88 13.12L6.28 17.72'),
    path('M12.72 14.67L9.11 20.55'),
  ],
  'die-grinder': (p) => [
    path('M4.93 19.07C4.36 17.09 4.93 15.54 6.34 14.12L9.88 17.66C8.46 19.07 6.91 19.64 4.93 19.07Z'),
    path('M8.11 15.89L10.23 13.77'),
    poly(
      [
        [8.46, 12],
        [9.88, 10.59],
        [13.41, 14.12],
        [12, 15.54],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    poly(
      [
        [8.82, 9.53],
        [14.47, 3.87],
        [20.13, 9.53],
        [14.47, 15.18],
      ],
      [2.5, 2.5, 2.5, 2.5],
      p,
    ),
    path('M17.3 6.7L19.42 4.58'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'magnetic-tool-strip': P(6, ['rattle'], swing([1, 2], [7.25, 12], 6), swing([3, 4, 5], [16.5, 12], -6)),
  'shop-stool': P(6, ['press'], press(0, [12, 5.25], 1)),
  'shop-vacuum': P(5, ['rattle'], rattle([0, 1], [9, 18.5], 0.8)),
  'rag-roll': P(4, ['swing'], swing(2, [15, 9], -6)),
  'degreaser-can': P(6, ['press'], press(2, [10.5, 5], 1)),
  'hand-cleaner-dispenser': P(4, ['lift'], lift(2, [12, 19.5], -1)),
  'air-ratchet': P(5, ['swing'], swing(ALL, [11.84, 11.84], 10)),
  'air-impact-wrench': P(6, ['rattle'], rattle(ALL, [12.25, 12.25], 0.9)),
  'needle-scaler': P(5, ['rattle'], rattle(ALL, [11.91, 12.09], 0.9)),
  'die-grinder': P(5, ['rattle'], rattle(ALL, [12.07, 11.93], 0.8)),
}
