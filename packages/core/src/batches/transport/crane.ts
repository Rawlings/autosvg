// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, rattle, swing } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  crane: 'transport',
  excavator: 'transport',
  bulldozer: 'transport',
  'dump-truck': 'transport',
  forklift: 'transport',
  'road-roller': 'transport',
  'concrete-truck': 'transport',
  backhoe: 'transport',
}

export const recipes: Record<string, Recipe> = {
  crane: () => [
    path('M6 21L6 3'),
    path('M2.5 7L21.5 7'),
    path('M6 3L14 7'),
    path('M17 7L17 13'),
    path('M17 13L17 14.5C17 17 14 17 14 14.5'),
    path('M3 21L10 21'),
  ],
  excavator: (p) => [
    rect(2.5, 16, 12, 4.5, R(2.25, p, 2.25)),
    pline(
      [
        [4, 16.11],
        [4, 10],
        [8.5, 10],
        [8.5, 16],
      ],
      [0, 1.5, 1.5, 0],
      p,
    ),
    pline(
      [
        [8.5, 13],
        [12.5, 2.5],
        [19, 7.5],
      ],
      [0, 1, 0],
      p,
    ),
    path('M19 7.5L21.5 11.5C20.5 14.5 17.5 15.5 15 14Z'),
  ],
  bulldozer: (p) => [
    rect(2.5, 14, 14, 5, R(2.5, p, 2.5)),
    pline(
      [
        [5, 14],
        [5, 5],
        [11, 5],
        [13, 10],
        [15, 10],
        [15, 14.18],
      ],
      [0, 1, 1, 1, 1, 0],
      p,
    ),
    path('M16.5 11.5L19 11.5'),
    path('M19 8L19 19L21.5 19'),
  ],
  'dump-truck': (p) => [
    poly(
      [
        [2.5, 5],
        [14.5, 5],
        [13, 12.5],
        [4, 12.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M13.73 9L18 9L21.5 13L21.5 17.5L19 17.5'),
    round(7, 17.5, 2.5, p),
    round(16.5, 17.5, 2.5, p),
    path('M9.5 17.5L14 17.5'),
  ],
  forklift: (p) => [
    pline(
      [
        [3, 18.5],
        [3, 11],
        [7, 11],
        [7, 4],
        [13, 4],
        [15.5, 12],
        [15.5, 18.5],
      ],
      [0, 1, 1, 1, 1, 1, 0],
      p,
    ),
    round(5.5, 18.5, 2.5, p),
    round(13, 18.5, 2.5, p),
    pline(
      [
        [18, 3],
        [18, 20],
        [21.5, 20],
      ],
      [0, 0.5, 0],
      p,
    ),
    path('M8 18.5L10.5 18.5'),
  ],
  'road-roller': (p) => [
    round(7.5, 15.5, 5, p),
    round(7.5, 15.5, 1.5, p),
    pline(
      [
        [10.5, 11.5],
        [21, 11.5],
        [21, 15.5],
        [12.5, 15.5],
      ],
      [0, 1.5, 1.5, 0],
      p,
    ),
    path('M13.5 11.5L13.5 4.5'),
    path('M19 11.5L19 4.5'),
    path('M11.5 4.5L21 4.5'),
    round(17.5, 18, 2.5, p),
    path('M2.5 20.5L21.5 20.5'),
  ],
  'concrete-truck': (p) => [
    path('M2.5 6L5 4C9 3.5 14 6.5 13.5 11S9.5 16 6.5 14C5 13 3.5 11 2.5 9Z'),
    path('M7.58 4.13L10.03 15.11'),
    poly(
      [
        [16, 8],
        [19, 8],
        [21.5, 12],
        [21.5, 16],
        [16, 16],
      ],
      [1, 1, 1, 1, 1],
      p,
    ),
    path('M3 15.5L16.11 15.5'),
    round(6.5, 18.5, 2.5, p),
    round(17.5, 18.5, 2.5, p),
  ],
  backhoe: (p) => [
    round(12, 16, 4, p),
    round(19.5, 18, 2, p),
    pline(
      [
        [9.5, 13],
        [9.5, 4.5],
        [15, 4.5],
        [16, 10.5],
        [21, 11.5],
        [21, 16],
        [16, 16],
      ],
      [0, 1, 1, 1, 1, 1, 0],
      p,
    ),
    pline(
      [
        [9.5, 10.5],
        [5.5, 3.5],
        [3.17, 9.79],
      ],
      [0, 1, 0],
      p,
    ),
    poly(
      [
        [3, 9.5],
        [6.5, 11],
        [5.5, 15],
        [2.5, 13.5],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
  ],
}

export const poses: Record<string, PoseSpec> = {
  crane: P(6, ['swing'], swing([3, 4], [17, 7], 12)),
  excavator: P(4, ['swing'], swing([2, 3], [8.5, 13], 8)),
  bulldozer: P(4, ['rattle'], rattle(ALL, [12, 19], 0.9)),
  'dump-truck': P(5, ['swing'], swing(0, [4, 12.5], -12)),
  forklift: P(5, ['lift'], lift(3, [19.75, 11.5], 2)),
  'road-roller': P(8, ['rattle'], rattle([0, 1, 2, 3, 4, 5, 6], [11.75, 20.5], 0.9)),
  'concrete-truck': P(6, ['rattle'], rattle([0, 1], [8.02, 9.53], 0.8)),
  backhoe: P(5, ['swing'], swing([3, 4], [9.5, 10.5], 8)),
}
