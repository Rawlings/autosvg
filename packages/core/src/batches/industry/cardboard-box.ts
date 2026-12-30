// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, press, swing } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'cardboard-box': 'industry',
  'mailer-box': 'industry',
  'gable-box': 'industry',
  'pizza-box': 'industry',
  'clamshell-pack': 'industry',
}

export const recipes: Record<string, Recipe> = {
  'cardboard-box': (p) => [
    rect(5, 8.5, 14, 11, R(1.5, p, 5.5)),
    pline(
      [
        [5.44, 8.94],
        [2.5, 4.5],
        [9.5, 4.5],
        [12, 8.5],
      ],
      [0, 0.5, 0.5, 0],
      p,
    ),
    pline(
      [
        [12, 8.5],
        [14.5, 4.5],
        [21.5, 4.5],
        [18.56, 8.94],
      ],
      [0, 0.5, 0.5, 0],
      p,
    ),
    path('M10 12.5L14 12.5'),
  ],
  'mailer-box': (p) => [
    rect(3, 12, 18, 9, R(1.5, p, 4.5)),
    poly(
      [
        [5, 12],
        [6.5, 4],
        [17.5, 4],
        [19, 12],
      ],
      [1, 1, 1, 1],
      p,
    ),
    pline(
      [
        [9.5, 4],
        [9.5, 7],
        [14.5, 7],
        [14.5, 4],
      ],
      [0, 0.5, 0.5, 0],
      p,
    ),
    path('M9.5 16L14.5 16'),
  ],
  'gable-box': (p) => [
    poly(
      [
        [4, 11],
        [7.5, 6.5],
        [16.5, 6.5],
        [20, 11],
        [20, 21],
        [4, 21],
      ],
      [1, 1, 1, 1, 1, 1],
      p,
    ),
    path('M4 11L20 11'),
    pline(
      [
        [9.5, 6.5],
        [9.5, 3],
        [14.5, 3],
        [14.5, 6.5],
      ],
      [0, 1.5, 1.5, 0],
      p,
    ),
    path('M10 16L14 16'),
  ],
  'pizza-box': (p) => [
    rect(5, 3, 14, 9, R(1.5, p, 4.5)),
    poly(
      [
        [5, 12],
        [19, 12],
        [21.5, 21],
        [2.5, 21],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M6.5 16.5C6.5 13 17.5 13 17.5 16.5S6.5 20 6.5 16.5Z'),
    path('M12 16.5L15.95 14.61'),
    path('M12 16.5L15.95 18.39'),
  ],
  'clamshell-pack': (p) => [
    poly(
      [
        [5, 3.5],
        [19, 3.5],
        [21, 12],
        [3, 12],
      ],
      [2, 2, 2, 2],
      p,
    ),
    poly(
      [
        [3, 14],
        [21, 14],
        [19, 20.5],
        [5, 20.5],
      ],
      [2, 2, 2, 2],
      p,
    ),
    path('M3 12L3 14'),
    path('M21 12L21 14'),
    path('M8 9C8.5 5 15.5 5 16 9'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'cardboard-box': P(4, ['open'], swing(1, [5, 8.5], -8), swing(2, [19, 8.5], 8)),
  'mailer-box': P(4, ['open'], press([1, 2], [12, 12], 1)),
  'gable-box': P(4, ['swing'], swing(ALL, [12, 3], 6)),
  'pizza-box': P(5, ['open'], press(0, [12, 12], 1)),
  'clamshell-pack': P(5, ['close'], press([0, 4], [12, 12], 1)),
}
