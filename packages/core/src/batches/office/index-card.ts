// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, press, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'index-card': 'office',
  'index-card-box': 'office',
  'file-box': 'office',
  'clear-sleeve': 'office',
  'divider-tab': 'office',
  'lever-arch-file': 'office',
  'clip-file': 'office',
}

export const recipes: Record<string, Recipe> = {
  'index-card': (p) => [
    rect(3, 5, 18, 14, R(2, p, 7)),
    path('M3 9.5L21 9.5'),
    path('M6.5 13L17.5 13'),
    path('M6.5 16L13.5 16'),
  ],
  'index-card-box': (p) => [
    poly(
      [
        [3, 12],
        [21, 12],
        [19.5, 20.5],
        [4.5, 20.5],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    pline(
      [
        [5, 12],
        [5, 7.5],
        [19, 7.5],
        [19, 12],
      ],
      [0, 1.5, 1.5, 0],
      p,
    ),
    pline(
      [
        [7, 7.5],
        [7, 4],
        [12, 4],
        [12, 7.5],
      ],
      [0, 1.5, 1.5, 0],
      p,
    ),
    path('M9.5 16.25L14.5 16.25'),
  ],
  'file-box': (p) => [
    rect(3, 4, 18, 5, R(1.5, p, 2.5)),
    pline(
      [
        [4.5, 9],
        [4.5, 20.5],
        [19.5, 20.5],
        [19.5, 9],
      ],
      [0, 2, 2, 0],
      p,
    ),
    rect(9, 12.5, 6, 3, R(1.5, p, 1.5)),
  ],
  'clear-sleeve': (p) => [
    rect(4, 3, 16, 18, R(2, p, 8)),
    path('M8 3L8 21'),
    dot(6, 7),
    dot(6, 17),
    path('M15.5 7L11.5 11'),
    path('M16.5 10.5L14.5 12.5'),
  ],
  'divider-tab': (p) => [
    poly(
      [
        [4, 3],
        [16.5, 3],
        [16.5, 5],
        [20.5, 5],
        [20.5, 10],
        [16.5, 10],
        [16.5, 21],
        [4, 21],
      ],
      [1, 1, 1, 1, 1, 1, 1, 1],
      p,
    ),
    pline(
      [
        [16.5, 12],
        [20.5, 12],
        [20.5, 17],
        [16.5, 17],
      ],
      [0, 1, 1, 0],
      p,
    ),
    dot(7.5, 7.5),
    dot(7.5, 16.5),
  ],
  'lever-arch-file': (p) => [
    rect(4, 2.5, 10, 19, R(2, p, 5)),
    pline(
      [
        [14, 4],
        [20, 6],
        [20, 18],
        [14, 20],
      ],
      [0, 1.5, 1.5, 0],
      p,
    ),
    rect(6.5, 5.5, 5, 6, R(1, p, 2.5)),
    round(9, 17, 2, p),
  ],
  'clip-file': (p) => [
    rect(5, 3.5, 15, 17.5, R(2, p, 7.5)),
    poly(
      [
        [2.76, 9.12],
        [9.47, 2.4],
        [11.95, 4.88],
        [5.23, 11.6],
      ],
      [1.75, 1.75, 1.75, 1.75],
      p,
    ),
    path('M10 13L16 13'),
    path('M10 16.5L14 16.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'index-card': P(4, ['lift'], lift(ALL, [12, 19], 1)),
  'index-card-box': P(4, ['lift'], lift([1, 2], [12, 8], 1.5)),
  'file-box': P(3, ['lift'], lift(0, [12, 4], 2)),
  'clear-sleeve': P(6, ['swing'], swing(ALL, [6, 7], 5)),
  'divider-tab': P(4, ['lift'], lift(1, [18.5, 14.5], 1)),
  'lever-arch-file': P(4, ['lift'], lift(ALL, [12, 21.5], 1)),
  'clip-file': P(4, ['press'], press(1, [7.35, 7], 1)),
}
