// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, on, P, type PoseSpec, pop, press, pulse, rattle, swing } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'brick-hammer': 'tools',
  'bolster-chisel': 'tools',
  'tile-nipper': 'tools',
  'tile-spacer': 'tools',
  'grout-float': 'tools',
  'suction-cup': 'tools',
  'seam-roller': 'tools',
}

export const recipes: Record<string, Recipe> = {
  'brick-hammer': (p) => [
    poly(
      [
        [4.5, 3.5],
        [14.5, 3.5],
        [22, 8],
        [14.5, 8.5],
        [4.5, 8.5],
      ],
      [1, 1, 1, 1, 1],
      p,
    ),
    rect(9, 8.5, 3.5, 12, R(1.5, p, 1.75)),
  ],
  'bolster-chisel': () => [
    path('M17.6 4.28L19.72 6.4L13.35 12.77L13.35 18.42L10.88 20.9L3.1 13.12L5.58 10.65L11.23 10.65Z'),
    path('M16.54 3.22L20.78 7.46'),
    path('M5.58 10.65L13.35 18.42'),
  ],
  'tile-nipper': (p) => [
    path('M10.8 3.5L8.5 3.5C6 6 7.5 9.5 12 11.5C14.5 12.6 16 17 17 21'),
    path('M13.2 3.5L15.5 3.5C18 6 16.5 9.5 12 11.5C9.5 12.6 8 17 7 21'),
    path('M10.8 3.5L10.8 7.5'),
    path('M13.2 3.5L13.2 7.5'),
    round(12, 11.5, 1.5, p),
  ],
  'tile-spacer': (p) => [
    pline(
      [
        [3, 8.5],
        [8.5, 8.5],
        [8.5, 3],
      ],
      [0, 1, 0],
      p,
    ),
    pline(
      [
        [15.5, 3],
        [15.5, 8.5],
        [21, 8.5],
      ],
      [0, 1, 0],
      p,
    ),
    pline(
      [
        [21, 15.5],
        [15.5, 15.5],
        [15.5, 21],
      ],
      [0, 1, 0],
      p,
    ),
    pline(
      [
        [8.5, 21],
        [8.5, 15.5],
        [3, 15.5],
      ],
      [0, 1, 0],
      p,
    ),
    path('M12 7L12 17'),
    path('M7 12L17 12'),
  ],
  'grout-float': (p) => [
    rect(3, 13.5, 18, 5.5, R(1.5, p, 2.75)),
    path('M3 16L21 16'),
    rect(5.5, 5.5, 13, 3.5, R(1.75, p, 1.75)),
    path('M8 9L8 13.5'),
    path('M16 9L16 13.5'),
  ],
  'suction-cup': (p) => [
    path('M2.5 18.5C2.5 15.7 4 14 6.5 14S10.5 15.7 10.5 18.5Z'),
    path('M13.5 18.5C13.5 15.7 15 14 17.5 14S21.5 15.7 21.5 18.5Z'),
    pline(
      [
        [6.5, 14],
        [6.5, 6],
        [17.5, 6],
        [17.5, 14],
      ],
      [0, 2.5, 2.5, 0],
      p,
    ),
  ],
  'seam-roller': (p) => [
    rect(9, 15, 9, 6.5, R(1.5, p, 3.25)),
    pline(
      [
        [9, 18.25],
        [6, 18.25],
        [6, 12],
        [13.5, 12],
        [13.5, 9.5],
      ],
      [0, 1.5, 1.5, 1.5, 0],
      p,
    ),
    rect(11, 3, 5, 6.5, R(2.5, p, 2.5)),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'brick-hammer': P(2, ['swing'], swing(ALL, [12.12, 20.5], 8)),
  'bolster-chisel': P(3, ['press'], press(ALL, [3.1, 20.9], 1)),
  'tile-nipper': P(5, ['rattle'], rattle(ALL, [12, 21], 0.8)),
  'tile-spacer': P(6, ['pop'], pop(ALL, [12, 12], 0.1)),
  'grout-float': P(
    5,
    ['slide'],
    on(ALL, [12, 12.25], pulse(1, { t: 0, w: 0.6, x: 1.2 }), pulse(1, { t: 0.5, w: 0.5, x: -0.8 })),
  ),
  'suction-cup': P(3, ['press'], press(ALL, [12, 18.5], 1)),
  'seam-roller': P(
    3,
    ['slide'],
    on(ALL, [12, 12.25], pulse(1, { t: 0, w: 0.6, y: 1 }), pulse(1, { t: 0.5, w: 0.5, y: -0.8 })),
  ),
}
