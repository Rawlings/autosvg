// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, pop, press, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'welding-positioner': 'industry',
  'magnetic-welding-square': 'industry',
  'welding-curtain': 'industry',
  'filler-rod-bundle': 'industry',
  'torch-striker': 'industry',
  'tip-cleaner': 'industry',
  'soldering-copper': 'industry',
  'hand-brake-folder': 'industry',
  'slip-roll': 'industry',
}

export const recipes: Record<string, Recipe> = {
  'welding-positioner': (p) => [
    path('M4 8.5C4 5 18 1.5 20 4.5S11 13 7 12.5S4 10.5 4 8.5Z'),
    dot(12, 7.5),
    path('M12 11.59L12 17.5'),
    rect(6, 17.5, 12, 3.5, R(1, p, 1.75)),
  ],
  'magnetic-welding-square': (p) => [
    poly(
      [
        [3.5, 3.5],
        [13, 3.5],
        [20.5, 12],
        [13, 20.5],
        [3.5, 20.5],
      ],
      [1.5, 1.5, 1.5, 1.5, 1.5],
      p,
    ),
    round(10, 12, 3.5, p),
  ],
  'welding-curtain': () => [
    path('M2.5 3.5L21.5 3.5'),
    path('M4.5 6.5L19.5 6.5L19.5 18C17 20 14.5 20 12 18C9.5 20 7 20 4.5 18Z'),
    path('M6.5 3.5L6.5 6.5'),
    path('M17.5 3.5L17.5 6.5'),
    path('M12 6.5L12 18'),
  ],
  'filler-rod-bundle': (p) => [
    path('M3 17L17 3'),
    path('M5 19L19 5'),
    path('M7 21L21 7'),
    poly(
      [
        [9.53, 6.7],
        [17.3, 14.47],
        [14.47, 17.3],
        [6.7, 9.53],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
  ],
  'torch-striker': (p) => [
    path('M8 17L4.5 8C2.5 3 9.5 1 11 5.5L16 17'),
    rect(5.5, 17, 5, 4.5, R(1, p, 2.25)),
    rect(14, 17, 4, 3, R(0.5, p, 1.5)),
    path('M18 9L20 8'),
    path('M16.5 6L17.5 3.5'),
  ],
  'tip-cleaner': (p) => [
    rect(7.5, 13, 9, 8.5, R(2.5, p, 4.25)),
    path('M10 13L6 3'),
    path('M12 13L12 2.5'),
    path('M14 13L18 3'),
    dot(12, 17.5),
  ],
  'soldering-copper': (p) => [
    poly(
      [
        [2.83, 19.09],
        [8.84, 13.08],
        [11.67, 15.91],
        [5.66, 21.92],
      ],
      [2, 2, 2, 2],
      p,
    ),
    path('M10.25 14.5L13.5 11.25'),
    poly(
      [
        [12, 9.75],
        [17, 4.75],
        [21, 3],
        [19.25, 7],
        [14.25, 12],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
  ],
  'hand-brake-folder': (p) => [
    rect(2.5, 12, 11, 4, R(0.5, p, 2)),
    pline(
      [
        [2.5, 9.5],
        [13.5, 9.5],
        [19.5, 3.5],
      ],
      [0, 1, 0],
      p,
    ),
    path('M4.5 16L4.5 20'),
    path('M11.5 16L11.5 20'),
    path('M13.5 13.5L19.33 17.66'),
    round(20, 19, 1.5, p),
  ],
  'slip-roll': (p) => [
    rect(2.5, 6, 13, 4.5, R(2.25, p, 2.25)),
    rect(2.5, 12.5, 13, 4.5, R(2.25, p, 2.25)),
    path('M2.5 3.5L2.5 21'),
    path('M15.5 3.5L15.5 21'),
    pline(
      [
        [15.5, 8.25],
        [20, 8.25],
        [20, 13.5],
      ],
      [0, 0.5, 0],
      p,
    ),
    round(20, 15, 1.5, p),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'welding-positioner': P(4, ['turn'], swing([0, 1], [12.06, 7.95], 8)),
  'magnetic-welding-square': P(2, ['attract'], rattle(ALL, [11.75, 12], 1)),
  'welding-curtain': P(5, ['sway'], swing([1, 4], [12, 6.5], 5)),
  'filler-rod-bundle': P(4, ['settle'], rattle(ALL, [12, 12], 0.8)),
  'torch-striker': P(5, ['spark'], pop([3, 4], [18.25, 6.25], 0.25)),
  'tip-cleaner': P(5, ['fan'], swing([1, 2, 3], [12, 13], 6)),
  'soldering-copper': P(3, ['dab'], press(ALL, [3.66, 21.09], 0.9)),
  'hand-brake-folder': P(6, ['bend'], swing([4, 5], [13.5, 17], 8)),
  'slip-roll': P(6, ['roll'], rattle([0, 1], [9, 11.5], 0.8)),
}
