// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'champagne-flute': 'food',
  cocktail: 'food',
  martini: 'food',
  'beer-mug': 'food',
  'beer-bottle': 'food',
  'wine-bottle': 'food',
  'cocktail-shaker': 'food',
  'ice-bucket': 'food',
  corkscrew: 'food',
  'bottle-opener': 'food',
}

export const recipes: Record<string, Recipe> = {
  'champagne-flute': () => [
    path('M9 3L15 3C15.3 9 14.8 13 12 13S8.7 9 9 3Z'),
    path('M12 13L12 21'),
    path('M8.5 21L15.5 21'),
    path('M8.97 7.5L15.03 7.5'),
  ],
  cocktail: (p) => [
    poly(
      [
        [7, 8],
        [19, 8],
        [17.5, 21],
        [8.5, 21],
      ],
      [2, 2, 2, 2],
      p,
    ),
    path('M7.6 13L18.4 13'),
    pline(
      [
        [13, 13],
        [17, 3],
        [20, 3],
      ],
      [0, 1, 0],
      p,
    ),
    round(7, 8, 3, p),
  ],
  martini: (p) => [
    poly(
      [
        [4, 5.5],
        [20, 5.5],
        [12, 13.5],
      ],
      [1, 1, 1],
      p,
    ),
    path('M12 13.09L12 20.5'),
    path('M8 20.5L16 20.5'),
    dot(11, 8.5),
    path('M11.35 8.85L16.5 3.3'),
  ],
  'beer-mug': (p) => [
    rect(4.5, 9, 11, 12, R(2, p, 5.5)),
    path('M5.09 9.59C3 6 5.5 4 7.5 5C8.5 2.5 12.5 2.5 13.5 5C16 4 17.5 7 14.91 9.59'),
    path('M15.5 12L17 12A2.5 2.5 0 0 1 17 18L15.5 18'),
    path('M8.5 12.5L8.5 17.5'),
    path('M12 12.5L12 17.5'),
  ],
  'beer-bottle': (p) => [
    path(
      'M10 4.5V8C10 10.5 7.5 11 7.5 14V20C7.5 21 8.2 21.5 9 21.5H15C15.8 21.5 16.5 21 16.5 20V14C16.5 11 14 10.5 14 8V4.5',
    ),
    rect(9.5, 2.5, 5, 2, R(0.5, p, 1)),
    path('M12 14C13.3 14 14 15.2 14 16.5S13.3 19 12 19S10 17.8 10 16.5S10.7 14 12 14Z'),
  ],
  'wine-bottle': () => [
    path('M6 3L9 3L9 8C9 9.5 11.5 10 11.5 13L11.5 21L3.5 21L3.5 13C3.5 10 6 9.5 6 8Z'),
    path('M3.5 15L11.5 15'),
    path('M14 11L20.5 11C20.5 14 19.5 16.5 17.3 16.5S14 14 14 11Z'),
    path('M17.3 16.5L17.3 21'),
    path('M15 21L19.5 21'),
  ],
  'cocktail-shaker': (p) => [
    poly(
      [
        [7.23, 8.87],
        [17.69, 12.27],
        [12.55, 21.64],
        [5.89, 19.48],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M7.9 9.48C8.48 6.65 10.53 5.21 11.95 5.68L15.76 6.91C17.18 7.38 17.99 9.74 16.8 12.37'),
    poly(
      [
        [13.03, 2.35],
        [16.84, 3.58],
        [15.76, 6.91],
        [11.95, 5.68],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M4.5 4C3 5.5 2.5 7 2.5 9M21.5 14.5C21.5 16.5 20.5 18.5 19 20'),
  ],
  'ice-bucket': (p) => [
    poly(
      [
        [5, 11.5],
        [19, 11.5],
        [17, 21.5],
        [7, 21.5],
      ],
      [2, 2, 2, 2],
      p,
    ),
    path('M3.5 11.5L20.5 11.5'),
    path('M11 11.5C11 9.5 12 8.5 13 7L15.5 3L18.5 5L16 9C15 10.5 15.5 11 15.5 11.5'),
    poly(
      [
        [5, 11.5],
        [4.5, 7.5],
        [8.5, 6.5],
        [9.5, 11.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
  ],
  corkscrew: (p) => [
    rect(4.5, 2.5, 15, 4.5, R(2, p, 2.25)),
    path('M12 7L12 9.5'),
    path('M12 9.5C15.5 10 15.5 11.5 12 12.5C8.5 13.5 8.5 15 12 15.5C15.5 16 15.5 17.5 12 18.5L11 21'),
  ],
  'bottle-opener': () => [
    path(
      'M18.42 5.58C21.61 8.76 21.96 11.94 19.84 14.06C17.36 16.54 14.18 13.35 12.06 15.47L7.11 20.42C4.99 22.55 1.45 19.01 3.58 16.89L8.53 11.94C10.65 9.82 7.46 6.64 9.94 4.16C12.06 2.04 15.24 2.39 18.42 5.58Z',
    ),
    path(
      'M12.41 5.93C13.12 5.22 14.75 5.43 15.95 6.64L14.89 9.11L17.36 8.05C18.57 9.25 18.78 10.88 18.07 11.59C17.01 12.65 15.03 12.08 13.47 10.53S11.35 6.99 12.41 5.93Z',
    ),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'champagne-flute': P(4, ['swing'], swing(ALL, [12, 21], 8)),
  cocktail: P(4, ['swing'], swing(ALL, [12, 21], 6)),
  martini: P(5, ['swing'], swing(ALL, [12, 20.5], 8)),
  'beer-mug': P(5, ['swing'], swing(ALL, [12.15, 21], 8)),
  'beer-bottle': P(3, ['swing'], swing(ALL, [12, 21.5], 8)),
  'wine-bottle': P(5, ['swing'], swing([2, 3, 4], [17, 21], 8)),
  'cocktail-shaker': P(4, ['rattle'], rattle(ALL, [12, 11.97], 1.5)),
  'ice-bucket': P(4, ['rattle'], rattle([2, 3], [11.55, 7.25], 1)),
  corkscrew: P(3, ['swing'], swing(ALL, [12, 2.5], 10)),
  'bottle-opener': P(2, ['swing'], swing(ALL, [12.05, 11.95], 10)),
}
