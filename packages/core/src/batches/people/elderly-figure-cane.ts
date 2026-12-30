// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, press, rattle } from '../../poses/dsl.ts'
import { path, pline, poly, type Recipe, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'elderly-figure-cane': 'people',
  'seated-elder-blanket': 'people',
  'caregiver-arm-support': 'people',
  'elderly-couple': 'people',
  'figure-with-walker': 'people',
  'pushed-wheelchair': 'people',
}

export const recipes: Record<string, Recipe> = {
  'elderly-figure-cane': (p) => [
    round(13.5, 4.5, 2, p),
    path('M11.5 8c-3 1-4 3.5-3.5 7'),
    pline(
      [
        [8, 15],
        [10.5, 18],
        [10, 21.5],
      ],
      [0, 1, 0],
      p,
    ),
    path('M8 15L5.5 21.5'),
    path('M9.3 9.32L15.5 13'),
    path('M15.5 13c0-1.8 3-1.8 3 0v8.5'),
  ],
  'seated-elder-blanket': (p) => [
    round(10.5, 5, 2.5, p),
    path('M9 9.5L9 14'),
    poly(
      [
        [6.5, 14],
        [17, 14],
        [20, 21],
        [9.5, 21],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M4.5 7L4.5 21'),
    path('M4.5 18L8.18 18'),
    path('M9 11L14 14'),
  ],
  'caregiver-arm-support': (p) => [
    round(7, 5, 2, p),
    path('M7 9.5L7 15'),
    pline(
      [
        [5, 21],
        [7, 15],
        [9, 21],
      ],
      [0, 1, 0],
      p,
    ),
    round(17, 7, 2, p),
    path('M17 11L17 16'),
    pline(
      [
        [15, 21],
        [17, 16],
        [19, 21],
      ],
      [0, 1, 0],
      p,
    ),
    pline(
      [
        [7, 11],
        [11.5, 14],
        [17, 12.5],
      ],
      [0, 1, 0],
      p,
    ),
  ],
  'elderly-couple': (p) => [
    round(9, 5.5, 2.5, p),
    round(18, 5.5, 2.5, p),
    path('M9 11L9 15.5'),
    path('M18 10L18 15.5'),
    pline(
      [
        [7, 21],
        [9, 15.5],
        [11, 21],
      ],
      [0, 1, 0],
      p,
    ),
    pline(
      [
        [16, 21],
        [18, 15.5],
        [20.5, 21],
      ],
      [0, 1, 0],
      p,
    ),
    pline(
      [
        [9, 11.5],
        [13.5, 14.5],
        [18, 11.5],
      ],
      [0, 1, 0],
      p,
    ),
    pline(
      [
        [9, 11],
        [4, 13],
        [4, 21],
      ],
      [0, 2, 0],
      p,
    ),
  ],
  'figure-with-walker': (p) => [
    round(9.5, 5, 2, p),
    pline(
      [
        [9, 9],
        [7, 11.5],
        [6, 14.5],
      ],
      [0, 2, 0],
      p,
    ),
    pline(
      [
        [6, 14.5],
        [8.5, 18],
        [7.5, 21.5],
      ],
      [0, 1, 0],
      p,
    ),
    path('M6 14.5L3.5 21.5'),
    path('M7 11.5L13.59 13.09'),
    pline(
      [
        [13, 21.5],
        [13, 12.5],
        [19, 12.5],
        [20.5, 21.5],
      ],
      [0, 2, 2, 0],
      p,
    ),
    path('M13 17L19.75 17'),
  ],
  'pushed-wheelchair': (p) => [
    round(6, 5, 2, p),
    path('M5.5 8.5L5 14.5'),
    pline(
      [
        [3.5, 21.5],
        [5, 14.5],
        [7.5, 21.5],
      ],
      [0, 1, 0],
      p,
    ),
    pline(
      [
        [5.38, 9.99],
        [10.5, 11],
        [12.26, 14.96],
      ],
      [0, 1, 0],
      p,
    ),
    round(15, 6.5, 2, p),
    pline(
      [
        [14.5, 10],
        [14, 14],
        [18.5, 14],
        [21, 20],
      ],
      [0, 1, 1, 0],
      p,
    ),
    round(14, 18, 3.5, p),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'elderly-figure-cane': P(6, ['shuffle'], rattle(ALL, [12, 12], 0.9)),
  'seated-elder-blanket': P(6, ['rest'], press([0, 1], [10.5, 8.25], 0.9)),
  'caregiver-arm-support': P(7, ['help'], lift([3, 4, 5], [17, 13], 1)),
  'elderly-couple': P(8, ['together'], rattle(ALL, [12.25, 12], 0.9)),
  'figure-with-walker': P(7, ['step'], rattle([5, 6], [16.75, 17], 1)),
  'pushed-wheelchair': P(7, ['roll'], rattle(ALL, [12.25, 12.25], 1)),
}
