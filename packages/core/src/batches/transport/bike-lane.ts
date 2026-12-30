// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, rattle, stagger } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'bike-lane': 'transport',
  'steam-locomotive': 'transport',
  'diesel-locomotive': 'transport',
  'electric-locomotive': 'transport',
  'bullet-train': 'transport',
  'maglev-train': 'transport',
  'subway-train': 'transport',
  'light-rail': 'transport',
  boxcar: 'transport',
}

export const recipes: Record<string, Recipe> = {
  'bike-lane': (p) => [
    round(6.5, 11.5, 3.5, p),
    round(17.5, 11.5, 3.5, p),
    path('M6.5 11.5L9.5 6.5L15.5 6.5L11.5 11.5Z'),
    path('M9.5 6.5L11.5 11.5'),
    path('M17.5 11.5L14.5 4.5L12.5 4.5'),
    path('M3 20L7 20'),
    path('M10 20L14 20'),
    path('M17 20L21 20'),
  ],
  'steam-locomotive': (p) => [
    rect(13.5, 5, 7.5, 11, R(1.5, p, 3.75)),
    path('M13.5 9H5.5C4 9 3 10 3 11.5V16H15'),
    poly(
      [
        [5, 4],
        [9.5, 4],
        [8.3, 9],
        [6.2, 9],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    round(7, 18.5, 2.5, p),
    round(16.5, 18.5, 2.5, p),
    rect(16, 8, 2.5, 3, R(0.5, p, 1.25)),
  ],
  'diesel-locomotive': (p) => [
    poly(
      [
        [4, 8.5],
        [13, 8.5],
        [13, 4],
        [18.5, 4],
        [20, 7],
        [20, 15.5],
        [4, 15.5],
      ],
      [1, 1, 1, 1, 1, 1, 1],
      p,
    ),
    path('M2.5 15.5L21.5 15.5'),
    path('M7 11L7 12.5'),
    path('M10 11L10 12.5'),
    rect(14.5, 6.5, 3, 3, R(0.5, p, 1.5)),
    round(7, 18, 2.5, p),
    round(17, 18, 2.5, p),
  ],
  'electric-locomotive': (p) => [
    path('M5 10H19L21.5 13.5V16.5H2.5V13.5Z'),
    pline(
      [
        [9, 10],
        [14, 6.8],
        [9.5, 3.5],
      ],
      [0, 0.5, 0],
      p,
    ),
    path('M7 3.5L13 3.5'),
    round(6.5, 19, 2, p),
    round(17.5, 19, 2, p),
    path('M8 13L16 13'),
  ],
  'bullet-train': () => [
    path('M2.5 5L8 5C15 5 21.5 10 21.5 13C21.5 14.5 20.3 15.5 18.5 15.5L2.5 15.5'),
    path('M13.77 6.07C13.5 9 15.5 10.5 19 10.5'),
    path('M2.5 9L9 9'),
    path('M2.5 19L21.5 19'),
  ],
  'maglev-train': () => [
    path('M2.5 4L9 4C15.5 4 21.5 8 21.5 10.5C21.5 12 20.3 13 18.5 13L2.5 13'),
    path('M2.5 8.5L12 8.5'),
    path('M4 17Q6 15.2 8 17T12 17T16 17T20 17'),
    path('M2.5 20.5L21.5 20.5'),
  ],
  'subway-train': (p) => [
    path('M3 21V11.5C3 6.5 7 2.5 12 2.5S21 6.5 21 11.5V21'),
    rect(7.5, 7.5, 9, 10.5, R(2.5, p, 4.5)),
    path('M7.5 12.5L16.5 12.5'),
    dot(10, 15),
    dot(14, 15),
    path('M9.5 18L8 21'),
    path('M14.5 18L16 21'),
  ],
  'light-rail': (p) => [
    rect(5.5, 7.5, 13, 11, R(3, p, 5.5)),
    pline(
      [
        [9, 7.5],
        [14, 5],
        [10, 3],
      ],
      [0, 0.5, 0],
      p,
    ),
    path('M5.5 13L18.5 13'),
    dot(9, 16),
    dot(15, 16),
    path('M9 18.5L7.5 21.5'),
    path('M15 18.5L16.5 21.5'),
  ],
  boxcar: (p) => [
    rect(3, 4, 18, 11, R(1, p, 5.5)),
    path('M9 4L9 15'),
    path('M15 4L15 15'),
    path('M13 9L13 11'),
    round(6.5, 17.5, 2.5, p),
    round(17.5, 17.5, 2.5, p),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'bike-lane': P(8, ['rattle'], ...stagger([5, 6, 7], { x: 1.5, y: 0 })),
  'steam-locomotive': P(6, ['rattle'], rattle(ALL, [12, 21], 0.8)),
  'diesel-locomotive': P(7, ['rattle'], rattle(ALL, [12, 20.5], 0.8)),
  'electric-locomotive': P(6, ['lift'], lift([1, 2], [10.31, 10], 1)),
  'bullet-train': P(4, ['rattle'], rattle([0, 1, 2], [12, 10.25], 0.8)),
  'maglev-train': P(4, ['lift'], lift([0, 1], [12, 13], 1)),
  'subway-train': P(7, ['pop'], pop([1, 2, 3, 4, 5, 6], [12, 14.25], 0.1)),
  'light-rail': P(7, ['rattle'], rattle(ALL, [12, 21.5], 0.8)),
  boxcar: P(6, ['rattle'], rattle(ALL, [12, 20], 0.8)),
}
