// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, press, rattle, swing } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'cocktail-umbrella': 'tools',
  'ice-tongs': 'tools',
  'ice-cube': 'tools',
  'ice-sphere': 'tools',
  coaster: 'tools',
  'beer-tap': 'tools',
}

export const recipes: Record<string, Recipe> = {
  'cocktail-umbrella': () => [
    path('M4.39 7.32C7.32 3.24 11.85 2.39 15.75 4.64S21.18 11.24 19.11 15.82Z'),
    path('M15.75 4.64C12.58 5.12 10.47 6.79 8.72 9.82'),
    path('M15.75 4.64C16.92 7.62 16.53 10.29 14.78 13.32'),
    path('M11.75 11.57L6.75 20.23'),
  ],
  'ice-tongs': (p) => [
    round(12, 4, 1.5, p),
    path('M10.7 4.8C7 7 4.5 11 4.5 14.5C4.5 16.5 6 17.5 8.5 17'),
    path('M13.3 4.8C17 7 19.5 11 19.5 14.5C19.5 16.5 18 17.5 15.5 17'),
    rect(8.5, 13.5, 7, 7, R(2, p, 3.5)),
  ],
  'ice-cube': (p) => [
    poly(
      [
        [12, 2.5],
        [20, 7],
        [20, 16.5],
        [12, 21.5],
        [4, 16.5],
        [4, 7],
      ],
      [2.5, 2.5, 2.5, 2.5, 2.5, 2.5],
      p,
    ),
    pline(
      [
        [4.32, 7.23],
        [12, 11.5],
        [19.68, 7.23],
      ],
      [0, 1, 0],
      p,
    ),
    path('M12 11.36L12 21.05'),
    path('M7 12L7 15'),
  ],
  'ice-sphere': (p) => [
    pline(
      [
        [3.5, 4.5],
        [5, 19],
        [19, 19],
        [20.5, 4.5],
      ],
      [0, 2, 2, 0],
      p,
    ),
    round(12, 10.5, 6, p),
    path('M9 10.5C9 8.8 10.3 7.5 12 7.5'),
  ],
  coaster: (p) => [
    poly(
      [
        [7.5, 3],
        [16.5, 3],
        [15, 17],
        [9, 17],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M8.66 13.78C5.2 14.4 3 15.6 3 17C3 19 7 20.8 12 20.8S21 19 21 17C21 15.6 18.8 14.4 15.34 13.78'),
    path('M8 8L16 8'),
  ],
  'beer-tap': (p) => [
    poly(
      [
        [8, 2.5],
        [13, 2.5],
        [12, 9],
        [9, 9],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    rect(7.5, 9, 6, 5, R(1, p, 2.5)),
    path('M7.5 10.5L5.5 10.5C4.5 10.5 4 11 4 12L4 16'),
    rect(17, 6.5, 3.5, 14, R(1, p, 1.75)),
    path('M13.5 11.5L17 11.5'),
    path('M4 18.5C5.3 20 5.3 21.2 4 21.2S2.7 20 4 18.5Z'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'cocktail-umbrella': P(4, ['swing'], swing(ALL, [12.21, 11.83], 14)),
  'ice-tongs': P(4, ['press'], press([1, 2], [12, 10.96], 0.9)),
  'ice-cube': P(4, ['rattle'], rattle(ALL, [12, 21.05], 0.9)),
  'ice-sphere': P(3, ['rattle'], rattle([1, 2], [12, 10.5], 0.9)),
  coaster: P(3, ['press'], press([0, 2], [12, 10], 1)),
  'beer-tap': P(6, ['swing'], swing(0, [10.5, 9], -12)),
}
