// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, press, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'rolling-pin': 'food',
  'cutting-board': 'food',
  'chef-knife': 'food',
  cleaver: 'food',
  'bread-knife': 'food',
  'kitchen-scale': 'food',
  'measuring-cup': 'food',
  oven: 'food',
  microwave: 'food',
}

export const recipes: Record<string, Recipe> = {
  'rolling-pin': (p) => [
    poly(
      [
        [4.58, 13.77],
        [13.77, 4.58],
        [19.42, 10.23],
        [10.23, 19.42],
      ],
      [2, 2, 2, 2],
      p,
    ),
    poly(
      [
        [3.16, 18.72],
        [6.34, 15.54],
        [8.82, 18.01],
        [5.64, 21.19],
      ],
      [1.75, 1.75, 1.75, 1.75],
      p,
    ),
    poly(
      [
        [15.54, 6.34],
        [18.72, 3.16],
        [21.19, 5.64],
        [18.01, 8.82],
      ],
      [1.75, 1.75, 1.75, 1.75],
      p,
    ),
  ],
  'cutting-board': (p) => [
    path(
      'M13.85 5.2L14.91 6.26L17.74 3.43C19.51 1.66 22.34 4.49 20.57 6.26L17.74 9.09L18.8 10.15C19.79 11.14 19.79 12.69 18.8 13.68L12.44 20.05C11.45 21.04 9.89 21.04 8.9 20.05L3.95 15.1C2.96 14.11 2.96 12.55 3.95 11.56L10.32 5.2C11.31 4.21 12.86 4.21 13.85 5.2Z',
    ),
    path('M18.45 5.55L18.46 5.56Z'),
    round(11.5, 12.5, 3.5, p),
    path('M11.5 9L11.5 16M8.5 10.75L14.5 14.25M8.5 14.25L14.5 10.75'),
  ],
  'chef-knife': (p) => [
    path('M4.37 18.3L13.21 9.46L17.45 13.71C13.21 17.95 8.96 19.36 4.37 18.3Z'),
    poly(
      [
        [13.21, 9.46],
        [18.16, 4.51],
        [20.63, 6.99],
        [15.68, 11.94],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
  ],
  cleaver: (p) => [
    path('M3 7.5L16 7.5L16 16.5L3 16.5Z'),
    pline(
      [
        [16, 9],
        [21.5, 9],
        [21.5, 12],
        [16, 12],
      ],
      [0, 1, 1, 0],
      p,
    ),
    dot(6, 10.5),
  ],
  'bread-knife': (p) => [
    path('M3 13.5C4 9.5 8 9 15 9L15 14L13 12.5L11 14L9 12.5L7 14L5 12.5Z'),
    rect(15, 9.5, 6.5, 4, R(1.5, p, 2)),
  ],
  'kitchen-scale': (p) => [
    poly(
      [
        [5, 9],
        [19, 9],
        [20.5, 19],
        [3.5, 19],
      ],
      [2, 2, 2, 2],
      p,
    ),
    round(12, 14, 2.5, p),
    path('M4 5L20 5'),
    path('M12 5L12 9'),
  ],
  'measuring-cup': (p) => [
    poly(
      [
        [2.5, 3.5],
        [16.5, 3.5],
        [16.5, 20.5],
        [5.5, 20.5],
        [5.5, 6.5],
      ],
      [1.5, 1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M16.5 7.5C21.8 7.5 21.8 15.5 16.5 15.5'),
    path('M5.5 10.5L9.5 10.5'),
    path('M5.5 15L9.5 15'),
  ],
  oven: (p) => [
    rect(4, 3, 16, 18, R(2, p, 8)),
    path('M4 8L20 8'),
    rect(7, 11, 10, 7, R(1, p, 3.5)),
    dot(8, 5.5),
    dot(12, 5.5),
  ],
  microwave: (p) => [rect(3, 5, 18, 14, R(2, p, 7)), rect(6, 8, 9, 8, R(1, p, 4)), path('M18 8L18 11'), dot(18, 15)],
}

export const poses: Record<string, PoseSpec> = {
  'rolling-pin': P(3, ['rattle'], rattle(ALL, [12.18, 12.18], 1)),
  'cutting-board': P(4, ['press'], press(ALL, [12.17, 20.79], 1)),
  'chef-knife': P(2, ['swing'], swing(ALL, [12.19, 11.88], 10)),
  cleaver: P(3, ['swing'], swing(ALL, [21, 10.5], 10)),
  'bread-knife': P(2, ['rattle'], rattle(ALL, [12.25, 11.5], 1)),
  'kitchen-scale': P(4, ['press'], press([2, 3], [12, 7], 1)),
  'measuring-cup': P(4, ['swing'], swing(ALL, [12.11, 20.5], 8)),
  oven: P(5, ['rattle'], rattle(ALL, [12, 21], 0.8)),
  microwave: P(4, ['rattle'], rattle(ALL, [12, 19], 0.8)),
}
