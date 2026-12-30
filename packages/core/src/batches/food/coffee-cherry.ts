// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'coffee-cherry': 'food',
  'sugar-cube': 'food',
  'sugar-packet': 'food',
  'biscotti-jar': 'food',
  'stirring-stick': 'food',
  'cinnamon-shaker': 'food',
}

export const recipes: Record<string, Recipe> = {
  'coffee-cherry': (p) => [
    path('M11.5 11C11.5 7 9.5 4.5 6.5 3.5'),
    path('M11.5 7C12.5 3.5 16.5 2 20.5 3C20 7 15.5 9.5 11.5 7Z'),
    round(7.5, 13.5, 3.5, p),
    round(15.5, 13.5, 3.5, p),
    round(11.5, 18, 3.5, p),
    dot(6.5, 14),
    dot(16.5, 14),
  ],
  'sugar-cube': (p) => [
    poly(
      [
        [16.5, 2.5],
        [21, 5],
        [21, 10],
        [16.5, 12.5],
        [12, 10],
        [12, 5],
      ],
      [1, 1, 1, 1, 1, 1],
      p,
    ),
    pline(
      [
        [12.14, 5.08],
        [16.5, 7.5],
        [20.86, 5.08],
      ],
      [0, 0.5, 0],
      p,
    ),
    path('M16.5 7.5L16.5 12.36'),
    poly(
      [
        [8, 10],
        [13, 13],
        [13, 18.5],
        [8, 21.5],
        [3, 18.5],
        [3, 13],
      ],
      [1, 1, 1, 1, 1, 1],
      p,
    ),
    pline(
      [
        [3.13, 13.07],
        [8, 15.8],
        [12.87, 13.07],
      ],
      [0, 0.5, 0],
      p,
    ),
    path('M8 15.8L8 21.33'),
  ],
  'sugar-packet': (p) => [
    poly(
      [
        [6, 4],
        [8, 2.8],
        [10, 4],
        [12, 2.8],
        [14, 4],
        [16, 2.8],
        [18, 4],
        [18, 20],
        [16, 21.2],
        [14, 20],
        [12, 21.2],
        [10, 20],
        [8, 21.2],
        [6, 20],
      ],
      [0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3],
      p,
    ),
    path('M6 6.5L18 6.5'),
    path('M6 17.5L18 17.5'),
    rect(9, 9.5, 6, 5, R(1.5, p, 2.5)),
  ],
  'biscotti-jar': (p) => [
    rect(4.5, 6.5, 15, 15, R(3, p, 7.5)),
    rect(7, 2.5, 10, 4, R(1, p, 2)),
    path('M7.5 13C7.5 10.5 9.5 9.5 12 9.5C14.5 9.5 16.5 10.5 16.5 13Z'),
    path('M7.5 18.5C7.5 16 9.5 15 12 15C14.5 15 16.5 16 16.5 18.5Z'),
  ],
  'stirring-stick': () => [
    path('M5 10L19 10L17.7 19C17.5 20.5 16.5 21.5 15 21.5L9 21.5C7.5 21.5 6.5 20.5 6.3 19Z'),
    path('M10 17L17.5 2.5'),
    path('M7 14C8.5 12.8 10 12.8 11.5 14C13 15.2 14.5 15.2 16.5 14'),
  ],
  'cinnamon-shaker': (p) => [
    rect(6, 8.5, 12, 13, R(2.5, p, 6)),
    path('M7.21 8.86C7 4.5 9 2.5 12 2.5C15 2.5 17 4.5 16.79 8.86'),
    dot(12, 4.5),
    dot(10, 6),
    dot(14, 6),
    path('M12 15C13 15 13.3 16.3 12.2 16.8C10.5 17.5 9 16 9.5 14.3C10 12.5 12.5 11.5 14 12.8C15.8 14.5 15 18 12.5 19'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'coffee-cherry': P(7, ['swing'], swing(ALL, [6.5, 3.5], 5)),
  'sugar-cube': P(6, ['pop'], pop([0, 1, 2], [16.5, 7.5], 0.12)),
  'sugar-packet': P(4, ['rattle'], rattle(ALL, [12, 12], 0.8)),
  'biscotti-jar': P(4, ['lift'], lift(1, [12, 6.5], 1)),
  'stirring-stick': P(3, ['swing'], swing(1, [10, 17], 12)),
  'cinnamon-shaker': P(6, ['rattle'], rattle(ALL, [12, 12], 0.8)),
}
