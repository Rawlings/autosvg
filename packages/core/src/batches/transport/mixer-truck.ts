// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, press, rattle, swing } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'mixer-truck': 'transport',
  'lowboy-trailer': 'transport',
  'ox-cart': 'transport',
  dogcart: 'transport',
  transmission: 'transport',
  monorail: 'transport',
  'track-inspection-car': 'transport',
  roundhouse: 'transport',
}

export const recipes: Record<string, Recipe> = {
  'mixer-truck': (p) => [
    poly(
      [
        [2.5, 10],
        [6, 10],
        [8, 13],
        [8, 17],
        [2.5, 17],
      ],
      [1, 1, 1, 1, 1],
      p,
    ),
    path('M10 5.5C12 3.5 17 3 19.5 4.5L21.5 10C20.5 12.5 15.5 13.5 12.5 13L10 5.5Z'),
    path('M13.96 3.77L17.07 12.8'),
    path('M7.79 17L21.5 17'),
    round(6, 18, 2, p),
    round(17, 18, 2, p),
  ],
  'lowboy-trailer': (p) => [
    pline(
      [
        [2.5, 7],
        [5.5, 7],
        [7.5, 14.5],
        [13.5, 14.5],
        [14.5, 10.5],
        [21.5, 10.5],
      ],
      [0, 1, 1, 1, 1, 0],
      p,
    ),
    rect(10, 6.5, 3, 8, R(1, p, 1.5)),
    round(15.5, 15.5, 2, p),
    round(19.5, 15.5, 2, p),
  ],
  'ox-cart': (p) => [
    poly(
      [
        [2.5, 5.5],
        [10, 5.5],
        [9.5, 10],
        [3, 10],
      ],
      [1, 1, 1, 1],
      p,
    ),
    round(6.5, 14.5, 4, p),
    poly(
      [
        [12.5, 9],
        [18, 9],
        [18, 14],
        [12.5, 14],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M18 10L21.5 11L21.5 14L19.5 14L18 12.5'),
    path('M18.5 6.5C18.5 8.5 19.5 9 20 10C21.5 9.5 21.5 8 21.5 6.5'),
    path('M13.5 14L13.5 18.5M17 14L17 18.5'),
    path('M9.67 8.49L12.5 10.5'),
  ],
  dogcart: (p) => [
    round(9, 15.5, 5.5, p),
    round(9, 15.5, 1, p),
    poly(
      [
        [3.5, 6.5],
        [14.5, 6.5],
        [12.5, 11],
        [5.5, 11],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M9 3L9 6.5'),
    path('M12.39 10.84L21 13.5'),
  ],
  transmission: (p) => [
    round(5, 5, 2, p),
    round(12, 5, 2, p),
    round(19, 5, 2, p),
    round(5, 19, 2, p),
    round(12, 19, 2, p),
    path('M5 7v10M12 7v10M19 7v5H5'),
  ],
  monorail: (p) => [
    path('M2.5 12L2.5 6C2.5 5 3.5 4 4.5 4L14 4C18 4 21.5 8 21.5 12Z'),
    path('M6 8L9 8'),
    path('M12 8L15 8'),
    rect(2.5, 14.5, 19, 2.5, R(1, p, 1.25)),
    path('M8 17L8 20.5'),
    path('M16 17L16 20.5'),
  ],
  'track-inspection-car': (p) => [
    path('M6 12L6 6.5C6 5 7 4 8.5 4L13.5 4L18 8.5L18 12'),
    rect(3.5, 12, 17, 3.5, R(1, p, 1.75)),
    round(7.5, 17, 1.5, p),
    round(16.5, 17, 1.5, p),
    path('M2.5 20L21.5 20'),
    path('M6 8.5L18 8.5'),
  ],
  roundhouse: (p) => [
    path('M2.5 17C2.5 10 6.5 5 12 5S21.5 10 21.5 17L17 17C17 13.5 15 11 12 11S7 13.5 7 17Z'),
    path('M8.4 5.79L10 11.5'),
    path('M15.6 5.79L14 11.5'),
    round(12, 17, 2.5, p),
    path('M12 17L12 19.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'mixer-truck': P(6, ['rattle'], rattle(ALL, [12, 20], 0.8)),
  'lowboy-trailer': P(4, ['rattle'], rattle(ALL, [12, 17.5], 0.8)),
  'ox-cart': P(7, ['rattle'], rattle(ALL, [12, 18.5], 0.8)),
  dogcart: P(5, ['rattle'], rattle(ALL, [12.25, 21], 0.8)),
  transmission: P(6, ['press'], press(0, [5, 5], 1)),
  monorail: P(6, ['rattle'], rattle([0, 1, 2], [12, 8], 1)),
  'track-inspection-car': P(6, ['rattle'], rattle(ALL, [12, 20], 0.8)),
  roundhouse: P(5, ['swing'], swing([3, 4], [12, 17], 8)),
}
