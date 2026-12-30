// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, press } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'strip-mall': 'buildings',
  'storage-units': 'buildings',
  'garage-building': 'buildings',
  shed: 'buildings',
  'veranda-porch': 'buildings',
  escalator: 'buildings',
  'french-doors': 'buildings',
  'gutter-downspout': 'buildings',
  'brick-house': 'buildings',
  'log-house': 'buildings',
}

export const recipes: Record<string, Recipe> = {
  'strip-mall': (p) => [
    rect(3, 4.5, 18, 4.5, R(1, p, 2.25)),
    pline(
      [
        [4, 9],
        [4, 20],
        [20, 20],
        [20, 9],
      ],
      [0, 1, 1, 0],
      p,
    ),
    path('M4 9Q4 12 6.67 12T9.33 9Q9.33 12 12 12T14.67 9Q14.67 12 17.33 12T20 9'),
    pline(
      [
        [6.5, 20],
        [6.5, 15.5],
        [9.5, 15.5],
        [9.5, 20],
      ],
      [0, 0.5, 0.5, 0],
      p,
    ),
    pline(
      [
        [14.5, 20],
        [14.5, 15.5],
        [17.5, 15.5],
        [17.5, 20],
      ],
      [0, 0.5, 0.5, 0],
      p,
    ),
  ],
  'storage-units': (p) => [
    poly(
      [
        [3, 7.5],
        [12, 3.5],
        [21, 7.5],
        [21, 20.5],
        [3, 20.5],
      ],
      [1, 1, 1, 1, 1],
      p,
    ),
    pline(
      [
        [5.5, 20.5],
        [5.5, 10.5],
        [10.5, 10.5],
        [10.5, 20.5],
      ],
      [0, 0.5, 0.5, 0],
      p,
    ),
    pline(
      [
        [13.5, 20.5],
        [13.5, 10.5],
        [18.5, 10.5],
        [18.5, 20.5],
      ],
      [0, 0.5, 0.5, 0],
      p,
    ),
    path('M5.5 14L10.5 14'),
    path('M5.5 17.3L10.5 17.3'),
    path('M13.5 14L18.5 14'),
    path('M13.5 17.3L18.5 17.3'),
  ],
  'garage-building': (p) => [
    poly(
      [
        [3, 9.5],
        [12, 3.5],
        [21, 9.5],
        [21, 20.5],
        [3, 20.5],
      ],
      [1, 1, 1, 1, 1],
      p,
    ),
    pline(
      [
        [6.5, 20.5],
        [6.5, 11.5],
        [17.5, 11.5],
        [17.5, 20.5],
      ],
      [0, 1, 1, 0],
      p,
    ),
    path('M6.5 14.5L17.5 14.5'),
    path('M6.5 17.5L17.5 17.5'),
  ],
  shed: (p) => [
    poly(
      [
        [3, 9],
        [21, 4],
        [21, 7],
        [3, 12],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    pline(
      [
        [5, 11.5],
        [5, 20.5],
        [19, 20.5],
        [19, 7.5],
      ],
      [0, 1, 1, 0],
      p,
    ),
    rect(8.5, 12.5, 7, 8, R(0.5, p, 3.5)),
    path('M8.65 12.65L15.5 20.5'),
  ],
  'veranda-porch': (p) => [
    poly(
      [
        [2.5, 9],
        [6, 4],
        [18, 4],
        [21.5, 9],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M5 9L5 20.5'),
    path('M19 9L19 20.5'),
    pline(
      [
        [9.5, 20.5],
        [9.5, 12.5],
        [14.5, 12.5],
        [14.5, 20.5],
      ],
      [0, 1, 1, 0],
      p,
    ),
    path('M5 16L9.5 16'),
    path('M14.5 16L19 16'),
    path('M2.5 20.5L21.5 20.5'),
  ],
  escalator: () => [
    path(
      'M3 16L6.5 16L15 5C15.6 4.3 16.2 4 17 4L19.5 4C22.1 4 22.1 8 19.5 8L18.5 8L10.5 19C9.9 19.8 9.3 20 8.5 20L5 20C2.3 20 2.3 16 3 16Z',
    ),
    path('M9 16.5L10.5 16.5L10.5 14L12.5 14L12.5 11.5L14.5 11.5L14.5 9.5'),
  ],
  'french-doors': (p) => [
    rect(3, 3, 18, 18, R(1.5, p, 9)),
    path('M12 3L12 21'),
    rect(5.5, 5.5, 3.5, 13, R(0.5, p, 1.75)),
    rect(15, 5.5, 3.5, 13, R(0.5, p, 1.75)),
    path('M5.5 12L9 12'),
    path('M15 12L18.5 12'),
    dot(10.5, 13.5),
    dot(13.5, 13.5),
  ],
  'gutter-downspout': (p) => [
    path('M3.5 3.5L20.5 3.5'),
    path('M3.5 3.5L3.5 4.5C3.5 6.5 5 8 7 8L20.5 8L20.5 3.5'),
    pline(
      [
        [14.5, 8],
        [14.5, 13.5],
        [18, 17],
        [18, 19.5],
      ],
      [0, 1, 1, 0],
      p,
    ),
    pline(
      [
        [17.5, 8],
        [17.5, 12.5],
        [21, 16],
        [21, 19.5],
      ],
      [0, 1, 1, 0],
      p,
    ),
    path('M19.5 21L19.5 20.5'),
  ],
  'brick-house': (p) => [
    poly(
      [
        [3, 10],
        [12, 3],
        [21, 10],
        [21, 20.5],
        [3, 20.5],
      ],
      [1, 1, 1, 1, 1],
      p,
    ),
    path('M3 12L21 12'),
    path('M3 16.2L21 16.2'),
    path('M12 12L12 16.2'),
    path('M7.5 16.2L7.5 20.5'),
    path('M16.5 16.2L16.5 20.5'),
  ],
  'log-house': (p) => [
    pline(
      [
        [2.5, 9],
        [12, 2.8],
        [21.5, 9],
      ],
      [0, 1, 0],
      p,
    ),
    rect(4, 10, 16, 3.5, R(1.7, p, 1.75)),
    rect(4, 13.5, 16, 3.5, R(1.7, p, 1.75)),
    rect(4, 17, 16, 3.5, R(1.7, p, 1.75)),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'strip-mall': P(5, ['press'], press(ALL, [12, 20], 1)),
  'storage-units': P(7, ['press'], press(ALL, [12, 20.5], 1)),
  'garage-building': P(4, ['pop'], pop(ALL, [12, 20.5], 0.1)),
  shed: P(4, ['pop'], pop(ALL, [12, 20.5], 0.1)),
  'veranda-porch': P(7, ['pop'], pop(ALL, [12, 20.5], 0.1)),
  escalator: P(2, ['lift'], lift(1, [11.75, 13], 1)),
  'french-doors': P(8, ['pop'], pop(ALL, [12, 12], 0.08)),
  'gutter-downspout': P(5, ['lift'], lift(ALL, [12.25, 3.5], 1)),
  'brick-house': P(6, ['pop'], pop(ALL, [12, 20.5], 0.1)),
  'log-house': P(4, ['pop'], pop(ALL, [12, 20.5], 0.08)),
}
