// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, press, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'bar-spoon': 'tools',
  muddler: 'tools',
  'hawthorne-strainer': 'tools',
  'bitters-bottle': 'tools',
  'pour-spout': 'tools',
  'wine-stopper': 'tools',
  cork: 'tools',
}

export const recipes: Record<string, Recipe> = {
  'bar-spoon': (p) => [
    path('M7 14.5C9 16.5 9 18.5 7.5 20C6 21.5 3.5 21.5 3 19.5C2.5 17.5 4.5 14.5 7 14.5Z'),
    path('M7 14.5L19.11 3.95'),
    round(20, 3.5, 1, p),
    path('M10 11.8C11.5 11.5 11 10.5 12.5 10C14 9.5 13.5 8.5 14.75 7.72'),
  ],
  muddler: () => [
    path(
      'M17.3 3.87L20.13 6.7C20.49 7.05 20.49 7.76 19.78 8.46L19.42 8.82L17.3 8.82L12.35 13.77L12 16.95L7.76 21.19L7.58 18.89L5.28 18.72L5.11 16.42L2.81 16.24L7.05 12L10.23 11.65L15.18 6.7L15.18 4.58L15.54 4.22C16.24 3.51 16.95 3.51 17.3 3.87Z',
    ),
    path('M6.7 12.35L11.65 17.3'),
  ],
  'hawthorne-strainer': (p) => [
    round(11, 12, 5.5, p),
    rect(16.5, 11, 5, 2, R(1, p, 1)),
    path(
      'M11 4.5C8.5 3 6.5 6 7.5 6.5C4 5.5 3 9 5.5 9.5C2.5 10.5 2.5 13.5 5.5 14.5C3 15 4 18.5 7.5 17.5C6.5 19 8.5 21 11 19.5',
    ),
    path('M9 10L13 10'),
    path('M9 14L13 14'),
  ],
  'bitters-bottle': (p) => [
    rect(7.5, 9, 9, 12, R(2, p, 4.5)),
    path('M9.5 9L9.5 7.5L10.5 6.5L13.5 6.5L14.5 7.5L14.5 9'),
    rect(10, 2.5, 4, 4, R(1, p, 2)),
    path('M5.8 12L18.2 12L18.2 17L5.8 17Z'),
    path('M10 14.5L14 14.5'),
  ],
  'pour-spout': (p) => [
    poly(
      [
        [7, 13],
        [17, 13],
        [15, 21],
        [9, 21],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M7.8 16.5L16.2 16.5'),
    rect(6, 10, 12, 3, R(1, p, 1.5)),
    path('M10.5 10C10.5 6 12 4.5 16 2.5L18 5C14.5 6.5 13.5 7.5 13.5 10'),
  ],
  'wine-stopper': (p) => [
    round(12, 6, 3.5, p),
    rect(7.5, 9.5, 9, 3, R(1, p, 1.5)),
    poly(
      [
        [8.5, 12.5],
        [15.5, 12.5],
        [14, 21],
        [10, 21],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M9.04 15.5L14.96 15.5'),
    path('M9.47 18L14.53 18'),
  ],
  cork: (p) => [
    poly(
      [
        [14.47, 3.16],
        [20.84, 9.53],
        [9.53, 20.84],
        [3.16, 14.47],
      ],
      [2.5, 2.5, 2.5, 2.5],
      p,
    ),
    path('M11.65 5.99L18.01 12.35'),
    dot(10.5, 12.5),
    dot(13.5, 13.5),
    dot(10, 15.5),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'bar-spoon': P(4, ['swing'], swing(ALL, [11.96, 11.78], 10)),
  muddler: P(2, ['press'], press(ALL, [11.59, 12.41], 1)),
  'hawthorne-strainer': P(5, ['rattle'], rattle(ALL, [12.38, 12.06], 0.9)),
  'bitters-bottle': P(5, ['rattle'], rattle(ALL, [12, 21], 0.9)),
  'pour-spout': P(4, ['swing'], swing(ALL, [12, 21], 8)),
  'wine-stopper': P(5, ['lift'], lift(ALL, [12, 21], 1)),
  cork: P(5, ['swing'], swing(ALL, [12, 12], 15)),
}
