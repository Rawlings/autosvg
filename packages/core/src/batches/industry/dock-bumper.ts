// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, press, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'dock-bumper': 'industry',
  'load-bar': 'industry',
  'slip-sheet': 'industry',
  'silicon-wafer': 'industry',
  'anti-static-wrist-strap': 'industry',
}

export const recipes: Record<string, Recipe> = {
  'dock-bumper': (p) => [
    pline(
      [
        [3, 8],
        [9.5, 8],
        [9.5, 20],
      ],
      [0, 1, 0],
      p,
    ),
    rect(9.5, 9, 3.5, 8, R(1, p, 1.75)),
    pline(
      [
        [13, 4.5],
        [21.5, 4.5],
        [21.5, 14],
        [15, 14],
        [15, 4.5],
      ],
      [0, 1, 1, 1, 0],
      p,
    ),
    round(18, 16.5, 2.5, p),
    dot(11.5, 11.5),
    dot(11.5, 14.5),
  ],
  'load-bar': (p) => [
    rect(2.5, 7, 3, 10, R(1.5, p, 1.5)),
    rect(18.5, 7, 3, 10, R(1.5, p, 1.5)),
    rect(5.5, 10.5, 8, 3, R(0.5, p, 1.5)),
    path('M13.5 12L18.5 12'),
    path('M9.5 13.5L7.5 18'),
  ],
  'slip-sheet': (p) => [
    rect(4.5, 12, 7, 7.5, R(1.5, p, 3.5)),
    rect(11.5, 12, 7, 7.5, R(1.5, p, 3.5)),
    rect(8, 4.5, 7, 7.5, R(1.5, p, 3.5)),
    pline(
      [
        [2.5, 19.5],
        [18.5, 19.5],
        [21.5, 16.5],
      ],
      [0, 1, 0],
      p,
    ),
  ],
  'silicon-wafer': () => [
    path('M7.5 20.3C4.8 18.7 3 15.8 3 12.5C3 7.5 7 3.5 12 3.5S21 7.5 21 12.5C21 15.8 19.2 18.7 16.5 20.3'),
    path('M7.5 20.3L16.5 20.3'),
    path('M9 4L9 20.3'),
    path('M15 4L15 20.3'),
    path('M3.5 9.5L20.5 9.5'),
    path('M3.37 15L20.63 15'),
  ],
  'anti-static-wrist-strap': (p) => [
    rect(7.5, 3, 6, 10, R(2, p, 3)),
    path('M2.5 5L7.5 5'),
    path('M13.5 5L21.5 5'),
    path('M2.5 11L7.5 11'),
    path('M13.5 11L21.5 11'),
    dot(10.5, 8),
    path('M10.5 13C10.5 15 13.5 14 13.5 16S10.5 17 10.5 19S13.5 21.5 16.66 19.03'),
    poly(
      [
        [16, 18.5],
        [18, 16.5],
        [21.5, 19],
        [19.5, 21.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'dock-bumper': P(6, ['press'], press([2, 3], [17.25, 11.75], 1)),
  'load-bar': P(5, ['press'], press(1, [20, 12], 1)),
  'slip-sheet': P(4, ['lift'], lift([0, 1, 2], [11.5, 19.5], 1)),
  'silicon-wafer': P(6, ['pop'], pop(ALL, [12, 11.9], 0.1)),
  'anti-static-wrist-strap': P(8, ['swing'], swing([6, 7], [10.5, 13], 4)),
}
