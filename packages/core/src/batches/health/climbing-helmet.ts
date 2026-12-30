// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, press, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'climbing-helmet': 'health',
  'archery-bow': 'health',
  'arrow-quiver': 'health',
  'fencing-sword': 'health',
  'swimming-goggles': 'health',
  'water-bottle': 'health',
  'protein-shaker': 'health',
  scoreboard: 'health',
}

export const recipes: Record<string, Recipe> = {
  'climbing-helmet': (p) => [
    path('M3.5 14C3.5 8 7.5 4 12.5 4S20.5 8 20.5 13L20.5 15C17.5 16 14.5 14 11.5 14Z'),
    pline(
      [
        [8, 14],
        [11, 20],
        [14.97, 14.61],
      ],
      [0, 1, 0],
      p,
    ),
    path('M9 8.5L11.5 7.5M13.5 7.5L16 8.5'),
  ],
  'archery-bow': () => [
    path(
      'M6.14 3.72C4.93 5.35 5.43 6.55 7.55 5.84C11.09 4.43 14.62 5.14 16.74 7.26S19.57 12.91 18.16 16.45C17.45 18.57 18.65 19.07 20.28 17.86',
    ),
    path('M7.55 5.84L9.32 14.68L18.16 16.45'),
    path('M5.43 18.57L20.28 3.72'),
    path('M16.74 3.72L20.28 3.72L20.28 7.26'),
    path('M3.31 17.16L6.84 17.16L6.84 20.69'),
  ],
  'arrow-quiver': (p) => [
    poly(
      [
        [8.17, 8.69],
        [15.55, 13.85],
        [7.84, 21.89],
        [3.26, 18.68],
      ],
      [2, 2, 2, 2],
      p,
    ),
    path('M6.58 11.84L13.13 16.43'),
    path('M9.36 9.71L12.56 5.05M14.32 12.99L17.47 8.49'),
    path(
      'M12.31 2.43L12.56 5.05L15.1 4.38M10.88 4.48L11.12 7.09L13.66 6.43M17.23 5.87L17.47 8.49L20.01 7.82M15.79 7.92L16.04 10.53L18.58 9.87',
    ),
    path('M14.07 15.26C16.32 18.67 13.21 22.59 9.32 20.48'),
  ],
  'fencing-sword': (p) => [
    round(4.5, 19.5, 1.5, p),
    poly(
      [
        [4.58, 17.3],
        [7.76, 14.12],
        [9.88, 16.24],
        [6.7, 19.42],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M4.79 11.43C6.91 9.31 10.44 9.31 12.57 11.43S14.69 17.09 12.57 19.21Z'),
    path('M12.57 11.43L19.28 4.72'),
    round(20, 4, 1, p),
  ],
  'swimming-goggles': (p) => [
    rect(2.5, 10.5, 8, 7, R(3.5, p, 3.5)),
    rect(13.5, 10.5, 8, 7, R(3.5, p, 3.5)),
    path('M10.37 13C11.5 12 12.5 12 13.63 13'),
    path('M2.78 12.62C4 7.5 8 6.5 12 6.5S20 7.5 21.22 12.62'),
  ],
  'water-bottle': (p) => [
    rect(9.5, 2.5, 5, 3, R(1, p, 1.5)),
    path(
      'M10 5.39L10 7C10 8.2 8 9 8 11L8 19C8 20.4 9 21.5 10.5 21.5L13.5 21.5C15 21.5 16 20.4 16 19L16 11C16 9 14 8.2 14 7L14 5.39',
    ),
    path('M8 12.5L16 12.5'),
    path('M8 17L16 17'),
  ],
  'protein-shaker': (p) => [
    poly(
      [
        [7, 8.5],
        [17, 8.5],
        [15.8, 21],
        [8.2, 21],
      ],
      [2, 2, 2, 2],
      p,
    ),
    rect(6, 5, 12, 3.5, R(1, p, 1.75)),
    pline(
      [
        [13, 5],
        [13, 3],
        [17, 3],
        [17, 5],
      ],
      [0, 1, 1, 0],
      p,
    ),
    path('M10 13L13 13M10 16.5L12 16.5'),
  ],
  scoreboard: (p) => [
    rect(2.5, 4, 19, 13, R(2, p, 6.5)),
    pline(
      [
        [5.5, 7.5],
        [9, 7.5],
        [9, 10.5],
        [5.5, 10.5],
        [5.5, 13.5],
        [9, 13.5],
      ],
      [0, 0.5, 0.5, 0.5, 0.5, 0],
      p,
    ),
    rect(15, 7.5, 3.5, 6, R(1.5, p, 1.75)),
    dot(12, 9),
    dot(12, 12),
    path('M7 17L7 21'),
    path('M17 17L17 21'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'climbing-helmet': P(3, ['bounce'], lift(ALL, [12, 19.09], 1)),
  'archery-bow': P(5, ['shoot'], rattle([2, 3, 4], [11.8, 12.21], 1)),
  'arrow-quiver': P(5, ['rattle'], rattle([2, 3], [14.69, 12.99], 1)),
  'fencing-sword': P(5, ['lunge'], rattle(ALL, [12, 12], 1.5)),
  'swimming-goggles': P(4, ['bounce'], lift(ALL, [12, 12], 1.5)),
  'water-bottle': P(4, ['slosh'], swing(ALL, [12, 21.5], 8)),
  'protein-shaker': P(4, ['shake'], swing(ALL, [12, 12], 12)),
  scoreboard: P(7, ['flip'], press([1, 2], [12, 7.5], 1)),
}
