// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, on, P, type PoseSpec, pop, pulse, swing, wave } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'printmaking-roller': 'design',
  'light-table': 'design',
  'swatch-book': 'design',
  'picture-rail-hook': 'design',
  'gallery-bench': 'design',
  'display-pedestal': 'design',
  'velvet-barrier-post': 'design',
  'microfilm-reader': 'design',
}

export const recipes: Record<string, Recipe> = {
  'printmaking-roller': (p) => [
    poly(
      [
        [12.56, 2.95],
        [21.05, 11.44],
        [16.45, 16.04],
        [7.96, 7.55],
      ],
      [2, 2, 2, 2],
      p,
    ),
    pline(
      [
        [10.26, 5.25],
        [8.85, 3.84],
        [4.78, 7.9],
        [16.1, 19.22],
        [20.16, 15.15],
        [18.75, 13.74],
      ],
      [0, 1.5, 1.5, 1.5, 1.5, 0],
      p,
    ),
    path('M10.44 13.56L9.03 14.97'),
    poly(
      [
        [7.61, 13.56],
        [10.44, 16.39],
        [5.84, 20.99],
        [3.01, 18.16],
      ],
      [2, 2, 2, 2],
      p,
    ),
  ],
  'light-table': (p) => [
    rect(2.5, 11, 19, 4, R(1.5, p, 2)),
    path('M5.5 15L5.5 21'),
    path('M18.5 15L18.5 21'),
    path('M12 7.5L12 3'),
    path('M7 7.5L5 4.5'),
    path('M17 7.5L19 4.5'),
  ],
  'swatch-book': (p) => [
    path('M3.5 3.5L9 3.5L9 17.7A2.75 2.75 0 0 1 3.5 17.7Z'),
    pline(
      [
        [9, 8.5],
        [12.8, 4.7],
        [16.8, 8.7],
        [9, 16.5],
      ],
      [0, 1, 1, 0],
      p,
    ),
    pline(
      [
        [14.8, 10.7],
        [20.5, 10.7],
        [20.5, 20.5],
        [6.25, 20.5],
      ],
      [0, 1, 1, 0],
      p,
    ),
    dot(6.5, 17.5),
  ],
  'picture-rail-hook': (p) => [
    rect(2.5, 2.5, 19, 3.5, R(1, p, 1.75)),
    path('M12 6L12 9.5'),
    path('M7 14L12 9.5L17 14'),
    rect(4, 14, 16, 7.5, R(1.5, p, 3.75)),
    path('M7.5 19L10 17L12.5 19'),
  ],
  'gallery-bench': (p) => [
    rect(6, 2.5, 12, 8.5, R(1, p, 4.25)),
    path('M9 8L11 6L13 8L14.5 6.5'),
    rect(2.5, 14.5, 19, 3.5, R(1.5, p, 1.75)),
    path('M5.5 18L5.5 21.5'),
    path('M18.5 18L18.5 21.5'),
  ],
  'display-pedestal': (p) => [
    path('M10 10C7.5 8.5 7 5 10.5 3.5L10.5 2.5L13.5 2.5L13.5 3.5C17 5 16.5 8.5 14 10Z'),
    rect(5.5, 10, 13, 3, R(1, p, 1.5)),
    path('M8 13L8 19'),
    path('M16 13L16 19'),
    rect(5.5, 19, 13, 2.5, R(1, p, 1.25)),
  ],
  'velvet-barrier-post': (p) => [
    round(6.5, 5, 2.5, p),
    path('M6.5 7.5L6.5 19.5'),
    rect(2.5, 19.5, 8, 2, R(1, p, 1)),
    path('M6.5 8.5C10 14 17.5 14 21.5 8.5'),
    path('M6.5 12.5C10 18 17.5 18 21.5 12.5'),
  ],
  'microfilm-reader': (p) => [
    rect(4, 2.5, 16, 10.5, R(2, p, 5.25)),
    path('M8 6L16 6M8 9.5L13 9.5'),
    round(6.5, 18.5, 3, p),
    round(17.5, 18.5, 3, p),
    path('M9.5 18.5L14.5 18.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'printmaking-roller': P(4, ['roll'], lift(ALL, [12.03, 11.97], 1)),
  'light-table': P(6, ['glow'], pop([3, 4, 5], [12, 11], 0.15)),
  'swatch-book': P(4, ['fan'], swing(1, [6.25, 17.5], -6), swing(2, [6.25, 17.5], 6)),
  'picture-rail-hook': P(5, ['hang'], swing([1, 2, 3, 4], [12, 6], 5)),
  'gallery-bench': P(5, ['shine'], pop([0, 1], [12, 6.75], 0.1)),
  'display-pedestal': P(5, ['show'], lift(0, [12, 6.25], 1)),
  'velvet-barrier-post': P(
    5,
    ['sway'],
    on(3, [14, 10.56], pulse(1, { y: 1 })),
    on(4, [14, 14.56], pulse(1, { y: 1, t: 0.2, w: 0.8 })),
  ),
  'microfilm-reader': P(
    5,
    ['wind'],
    on(1, [12, 7.75], wave(1, { n: 2, x: 1 })),
    on(4, [12, 18.5], pulse(1, { t: 0.2, w: 0.8, y: -0.8 })),
  ),
}
