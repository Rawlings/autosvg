// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, press, rattle } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'tile-cutter': 'tools',
  'staple-hammer': 'tools',
  'bow-saw': 'tools',
  'miter-box': 'tools',
  'thickness-planer': 'tools',
}

export const recipes: Record<string, Recipe> = {
  'tile-cutter': (p) => [
    rect(2.5, 16, 19, 4.5, R(1, p, 2.25)),
    pline(
      [
        [4, 16],
        [4, 10],
        [20, 10],
        [20, 16],
      ],
      [0, 1, 1, 0],
      p,
    ),
    round(14, 10, 2, p),
    path('M12.64 8.53L8 4'),
    path('M14 12L14 16'),
  ],
  'staple-hammer': (p) => [
    path(
      'M3.49 5.41C3.98 3.47 5.67 2.86 7.61 3.35L18.77 6.13A3 3 14 0 1 20.96 9.77L19.02 17.53L14.17 16.32L15.38 11.47L2.77 8.32Z',
    ),
    path('M8.1 3.47L6.65 9.29'),
    pline(
      [
        [3.5, 18.5],
        [3.5, 21],
        [9.5, 21],
        [9.5, 18.5],
      ],
      [0, 0.5, 0.5, 0],
      p,
    ),
  ],
  'bow-saw': () => [
    path('M3 16L3 10C3 7 5 5 8 5L12 5C17.5 5 21 9.5 21 16'),
    path('M6 16L6 10.5C6 9 7 8 8.5 8L12 8C15.5 8 17.8 11 18 16'),
    path('M3 16L21 16'),
    path('M3 16L3 19L6 16.5L9 19L12 16.5L15 19L18 16.5L21 19L21 16'),
  ],
  'miter-box': (p) => [
    rect(2.5, 13, 18, 6.5, R(1.5, p, 3.25)),
    path('M6.5 13L9.5 17'),
    path('M16.5 13L13.5 17'),
    poly(
      [
        [2.5, 8],
        [13.5, 4],
        [15, 8.5],
        [4, 12.5],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M14 5.5L17.5 4.2C19 3.7 20.5 4.5 20.8 6L21 7C21.3 8.5 20.5 9.5 19 10L16 11'),
  ],
  'thickness-planer': (p) => [
    rect(4, 6, 16, 7, R(1.5, p, 3.5)),
    path('M9 3L15 3'),
    path('M12 3L12 6'),
    path('M6 13L6 15.5'),
    path('M18 13L18 15.5'),
    rect(2.5, 15.5, 19, 2.5, R(0.5, p, 1.25)),
    pline(
      [
        [6, 18],
        [6, 20.5],
        [18, 20.5],
        [18, 18],
      ],
      [0, 0.5, 0.5, 0],
      p,
    ),
    path('M8 10L16 10'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'tile-cutter': P(5, ['slide'], rattle([2, 3, 4], [12, 10], 1)),
  'staple-hammer': P(3, ['strike'], press([0, 1], [2.77, 10.36], 1.5)),
  'bow-saw': P(4, ['saw'], rattle(ALL, [12, 12], 1.2)),
  'miter-box': P(5, ['saw'], rattle([3, 4], [11.84, 8.2], 1)),
  'thickness-planer': P(8, ['feed'], rattle(5, [12, 16.75], 1.2)),
}
