// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, flicker, lift, P, type PoseSpec, press, rattle } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'water-bath': 'science',
  'shaker-incubator': 'science',
  'inoculation-loop': 'science',
  'agar-plate': 'science',
  'wash-bottle': 'science',
  'lab-timer': 'science',
  desiccator: 'science',
  'lab-jack': 'science',
  'ring-stand': 'science',
  'burette-clamp': 'science',
}

export const recipes: Record<string, Recipe> = {
  'water-bath': (p) => [
    rect(2.5, 10, 19, 11, R(2.5, p, 5.5)),
    path('M5.5 14C7 13 8.5 13 9.8 14S12.7 15 14.2 14S17 13 18.5 14'),
    path('M7.5 18L9 18'),
    round(15.5, 18, 0.5, p),
    path('M8 13.27L8 5.5A2 2 0 0 1 12 5.5L12 14.75'),
  ],
  'shaker-incubator': (p) => [
    rect(3, 2.5, 18, 19, R(2.5, p, 9)),
    path('M3 16.5L21 16.5'),
    dot(7, 19),
    path('M14 19L17 19'),
    path('M10.5 6L10.5 8.5L8 13.5L16 13.5L13.5 8.5L13.5 6'),
    path('M6 9L6 11.5'),
    path('M18 9L18 11.5'),
  ],
  'inoculation-loop': (p) => [
    round(17.5, 6.5, 3, p),
    path('M3 21L15.4 8.6'),
    poly(
      [
        [2.82, 18.06],
        [8.47, 12.4],
        [10.95, 14.87],
        [5.29, 20.53],
      ],
      [1.8, 1.8, 1.8, 1.8],
      p,
    ),
  ],
  'agar-plate': (p) => [
    round(12, 12, 9.5, p),
    round(12, 12, 6.5, p),
    path('M9 9.5L13 9.5L9.5 12L14 12L11 14.5L14 14.5'),
  ],
  'wash-bottle': (p) => [
    path(
      'M5.5 11.5C5.5 10 7 9.5 8 9L13 9C14 9.5 15.5 10 15.5 11.5L15.5 20A1.5 1.5 0 0 1 14 21.5L7 21.5A1.5 1.5 0 0 1 5.5 20Z',
    ),
    rect(8.5, 6, 4, 3, R(0.5, p, 1.5)),
    path('M10.5 6L10.5 5C10.5 3 12 2.5 13.5 3L19 6'),
    path('M8 15.5L13 15.5'),
  ],
  'lab-timer': (p) => [
    rect(3.5, 4, 17, 17.5, R(3, p, 8.5)),
    rect(6.5, 7, 11, 6.5, R(1, p, 3.25)),
    path('M9.5 9L9.5 11.5'),
    path('M14.5 9L14.5 11.5'),
    dot(12, 10.5),
    round(8.5, 17.5, 1.5, p),
    round(15.5, 17.5, 1.5, p),
    path('M8 2.5L16 2.5'),
  ],
  desiccator: (p) => [
    path('M4 11C4 6 7.5 4.5 12 4.5S20 6 20 11Z'),
    rect(10, 2.5, 4, 2, R(1, p, 1)),
    path('M2.5 11L21.5 11'),
    path('M4 11L4 16C4 19 6 21.5 9 21.5L15 21.5C18 21.5 20 19 20 16L20 11'),
    path('M4 15.5L20 15.5'),
  ],
  'lab-jack': (p) => [
    rect(3, 4, 18, 3.5, R(1, p, 1.75)),
    rect(3, 17.5, 18, 3.5, R(1, p, 1.75)),
    path('M6 7.5L18 17.5'),
    path('M18 7.5L6 17.5'),
    path('M12 12.5L21 12.5'),
    path('M21 10.5L21 14.5'),
  ],
  'ring-stand': (p) => [
    path('M3 21.5L14 21.5'),
    path('M6 21.5L6 2.5'),
    path('M6 8L10.72 8'),
    poly(
      [
        [10, 6.5],
        [21, 6.5],
        [16.8, 12],
        [16.8, 16],
        [14.2, 16],
        [14.2, 12],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
  ],
  'burette-clamp': (p) => [
    path('M5 2.5L5 21.5'),
    path('M3.5 21.5L10 21.5'),
    rect(15, 2.5, 4, 14, R(1, p, 2)),
    path('M15.55 16.39L17 19L18.45 16.39M17 19L17 21.5'),
    path('M13.5 18.5L20.5 18.5'),
    path('M5 8.5L15 8.5'),
    rect(8.5, 7, 3, 3, R(0.5, p, 1.5)),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'water-bath': P(5, ['lift'], lift(4, [10, 14.75], -1)),
  'shaker-incubator': P(7, ['rattle'], rattle(4, [12, 9.75], 1)),
  'inoculation-loop': P(3, ['rattle'], rattle(ALL, [3, 21], 0.9)),
  'agar-plate': P(3, ['flicker'], flicker(2, [11.5, 12])),
  'wash-bottle': P(4, ['press'], press([0, 3], [10.5, 21.5], 0.8)),
  'lab-timer': P(8, ['rattle'], rattle(ALL, [12, 21.5], 0.8)),
  desiccator: P(5, ['lift'], lift([0, 1], [12, 6.75], 1.2)),
  'lab-jack': P(6, ['lift'], lift(0, [12, 5.75], 1.2)),
  'ring-stand': P(4, ['rattle'], rattle([2, 3], [6, 11.25], 0.8)),
  'burette-clamp': P(7, ['press'], press([2, 3], [17, 2.5], 0.9)),
}
