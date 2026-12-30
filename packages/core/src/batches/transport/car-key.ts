// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, flicker, lift, P, type PoseSpec, rattle, stagger, swing } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'car-key': 'transport',
  'car-wash': 'transport',
  'charging-station': 'transport',
  'jerry-can': 'transport',
  'oil-can': 'transport',
  'car-jack': 'transport',
  'jumper-cables': 'transport',
  'side-mirror': 'transport',
  'license-plate': 'transport',
}

export const recipes: Record<string, Recipe> = {
  'car-key': (p) => [
    poly(
      [
        [9.46, 6.76],
        [17.24, 14.54],
        [9.82, 21.96],
        [2.04, 14.18],
      ],
      [3.5, 3.5, 3.5, 3.5],
      p,
    ),
    poly(
      [
        [11.94, 9.23],
        [17.6, 3.58],
        [20.42, 3.58],
        [20.42, 6.4],
        [19.36, 7.46],
        [17.07, 6.93],
        [17.6, 9.23],
        [16.54, 10.29],
        [14.24, 9.76],
        [14.41, 11.71],
      ],
      [0.4, 0.4, 0.4, 0.4, 0.4, 0.4, 0.4, 0.4, 0.4, 0.4],
      p,
    ),
    path('M9.11 12.06L11.94 14.89'),
    path('M6.99 14.18L9.82 17.01'),
  ],
  'car-wash': (p) => [
    pline(
      [
        [5, 18],
        [3, 18],
        [3, 13.5],
        [5.5, 12.5],
        [7.5, 9.5],
        [16.5, 9.5],
        [18.5, 12.5],
        [21, 13.5],
        [21, 18],
        [19, 18],
      ],
      [0, 1.5, 1.5, 1.5, 1.5, 1.5, 1.5, 1.5, 1.5, 0],
      p,
    ),
    path('M9 18L15 18'),
    path('M5.5 12.5L18.5 12.5'),
    round(7, 18, 2, p),
    round(17, 18, 2, p),
    path('M7 3L6 6'),
    path('M12.5 3L11.5 6'),
    path('M18 3L17 6'),
  ],
  'charging-station': (p) => [
    rect(3.5, 3.5, 10.5, 17, R(2, p, 5.25)),
    path('M9.5 7L7.5 12L11 12L9 17'),
    path('M14 8L16.5 8A2 2 0 0 1 18.5 10L18.5 16.5A1.25 1.25 0 0 0 21 16.5L21 8L19 5.5'),
    path('M2.5 20.5L15 20.5'),
  ],
  'jerry-can': (p) => [
    poly(
      [
        [5, 8],
        [10, 3.5],
        [19, 3.5],
        [19, 21],
        [5, 21],
      ],
      [2, 2, 2, 2, 2],
      p,
    ),
    path('M12.5 3.5L12.5 6.5L16 6.5L16 3.5'),
    path('M8 10.5L16 18'),
    path('M16 10.5L8 18'),
  ],
  'oil-can': (p) => [
    poly(
      [
        [6, 9.5],
        [14, 9.5],
        [14, 18.5],
        [6, 18.5],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M8 9.5L8 7L12 7L12 9.5'),
    path('M14 12L20 5.5'),
    path('M6 11.5C4 11.5 2.5 11.5 2.5 13.5S4 16.5 6 16.5'),
    path('M20 9.5C21 11 21.2 11.5 21.2 12.3A1.2 1.2 0 0 1 18.8 12.3C18.8 11.5 19 11 20 9.5Z'),
  ],
  'car-jack': (p) => [
    pline(
      [
        [7.5, 2.5],
        [7.5, 5],
        [16.5, 5],
        [16.5, 2.5],
      ],
      [0, 0.6, 0.6, 0],
      p,
    ),
    path('M10.5 5L6.1 10.9M13.5 5L17.9 10.9M6.1 14.1L10.5 19.5M17.9 14.1L13.5 19.5'),
    round(5, 12.5, 2, p),
    round(19, 12.5, 2, p),
    path('M7 12.5L17 12.5'),
    path('M19 14.5L19 17L21.5 17M7.5 19.5L16.5 19.5L17.5 21.5L6.5 21.5Z'),
  ],
  'jumper-cables': (p) => [
    poly(
      [
        [3, 3],
        [9, 3],
        [9, 8],
        [7.5, 11.5],
        [4.5, 11.5],
        [3, 8],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    poly(
      [
        [15, 3],
        [21, 3],
        [21, 8],
        [19.5, 11.5],
        [16.5, 11.5],
        [15, 8],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M4.5 6L7.5 6'),
    path('M16.5 6L19.5 6'),
    path('M18 4.5L18 7.5'),
    path('M6 11.5L6 14.5C6 22.5 18 22.5 18 14.5L18 11.5'),
  ],
  'side-mirror': (p) => [
    path(
      'M8 5L17 5C20 5 21.5 7 21.5 9.5L21.5 11.5C21.5 14 20 16 17 16L9 16C7.5 16 6.5 14.5 6.8 13L6.5 7C6.5 5.8 7 5 8 5Z',
    ),
    pline(
      [
        [10, 16],
        [7, 19.5],
        [2.5, 19.5],
      ],
      [0, 1, 0],
      p,
    ),
    path('M10 8.5C9.8 10 9.8 11.5 10 13'),
  ],
  'license-plate': (p) => [
    rect(2.5, 6.5, 19, 11, R(2, p, 5.5)),
    path('M6 9.5L6 14.5'),
    rect(8.5, 9.5, 3.5, 5, R(1.5, p, 1.75)),
    pline(
      [
        [14.5, 9.5],
        [17.5, 9.5],
        [15.5, 14.5],
      ],
      [0, 0.5, 0],
      p,
    ),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'car-key': P(4, ['swing'], swing(ALL, [11.95, 12.05], 10)),
  'car-wash': P(8, ['rain'], ...stagger([5, 6, 7], { x: -0.5, y: 1.5 })),
  'charging-station': P(4, ['flicker'], flicker(1, [9.25, 12])),
  'jerry-can': P(4, ['bounce'], lift(ALL, [12, 21], 1)),
  'oil-can': P(5, ['swing'], swing(ALL, [11.85, 18.5], 10)),
  'car-jack': P(6, ['pump'], lift([0, 1], [12, 2.5], 1)),
  'jumper-cables': P(6, ['rattle'], rattle(ALL, [12, 3], 0.8)),
  'side-mirror': P(3, ['swing'], swing(ALL, [2.5, 19.5], 6)),
  'license-plate': P(4, ['bounce'], lift(ALL, [12, 17.5], 1)),
}
