// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, press, rattle, swing } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'water-jug': 'drinks',
  'punch-bowl': 'drinks',
  'juice-carton': 'drinks',
  'drink-pouch': 'drinks',
}

export const recipes: Record<string, Recipe> = {
  'water-jug': (p) => [
    poly(
      [
        [5, 9],
        [9, 5.5],
        [17, 5.5],
        [19, 7.5],
        [19, 21],
        [5, 21],
      ],
      [2, 2, 2, 2, 2, 2],
      p,
    ),
    rect(9.5, 2.5, 5, 3, R(1, p, 1.5)),
    pline(
      [
        [13, 9],
        [16, 9],
        [16, 12],
      ],
      [0, 1, 0],
      p,
    ),
    path('M5 15C7.5 13 9.5 13 12 15S16.5 17 19 15'),
  ],
  'punch-bowl': (p) => [
    path('M3 9L19 9C19 14 15.5 17 11 17S3 14 3 9Z'),
    path('M11 17L11 20.5'),
    path('M7 20.5L15 20.5'),
    pline(
      [
        [13, 9],
        [18, 3.5],
        [20.5, 4.5],
      ],
      [0, 1, 0],
      p,
    ),
    path('M6 12.5C7.5 11.5 9 11.5 10.5 12.5S13.5 13.5 15 12.5'),
  ],
  'juice-carton': (p) => [
    poly(
      [
        [6, 8],
        [9, 3],
        [15, 3],
        [18, 8],
        [18, 21],
        [6, 21],
      ],
      [1, 1, 1, 1, 1, 1],
      p,
    ),
    path('M6 8L18 8'),
    round(12, 14.5, 3, p),
    path('M12 11.5C12 10.5 13 10 14 10'),
  ],
  'drink-pouch': (p) => [
    poly(
      [
        [7, 4.5],
        [17, 4.5],
        [19, 21],
        [5, 21],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M6.7 7.5L17.3 7.5'),
    path('M11 12L16 2.5'),
    round(12, 16.5, 2.5, p),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'water-jug': P(4, ['rattle'], rattle(ALL, [12, 21], 0.9)),
  'punch-bowl': P(5, ['swing'], swing(3, [13, 9], 8)),
  'juice-carton': P(4, ['rattle'], rattle(ALL, [12, 21], 0.9)),
  'drink-pouch': P(4, ['press'], press(ALL, [12, 21], 0.9)),
}
