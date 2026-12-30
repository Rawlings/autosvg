// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, press, rattle, swing } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'foil-roll': 'design',
  'embossing-seal': 'design',
  'business-card-stack': 'design',
  'envelope-window': 'design',
  'quoin-key': 'design',
}

export const recipes: Record<string, Recipe> = {
  'foil-roll': (p) => [
    rect(3.5, 5, 9, 14, R(2, p, 4.5)),
    path('M8 2.5L8 5'),
    path('M8 19L8 21.5'),
    pline(
      [
        [12.5, 10],
        [21, 10],
        [21, 20],
        [12.5, 17],
      ],
      [0, 1, 1, 0],
      p,
    ),
    path('M18 2.5C18.2 4 19 4.8 20.5 5C19 5.2 18.2 6 18 7.5C17.8 6 17 5.2 15.5 5C17 4.8 17.8 4 18 2.5Z'),
  ],
  'embossing-seal': (p) => [
    poly(
      [
        [3, 3],
        [20.5, 6.5],
        [20.5, 11],
        [3, 7.5],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M18 10.52L18 17'),
    rect(3, 17, 18, 4, R(1.5, p, 2)),
    rect(6, 12, 6, 2.5, R(0.5, p, 1.25)),
    path('M9 8.71L9 12'),
  ],
  'business-card-stack': (p) => [
    rect(2.5, 8, 15.5, 11.5, R(2, p, 5.75)),
    pline(
      [
        [5.5, 5],
        [21.5, 5],
        [21.5, 16],
      ],
      [0, 1.5, 0],
      p,
    ),
    round(7.5, 12.5, 2, p),
    path('M12 12L15 12'),
    path('M6 16.5L14.5 16.5'),
  ],
  'envelope-window': (p) => [
    rect(2.5, 5, 19, 14, R(2, p, 7)),
    rect(5.5, 12, 8.5, 4, R(1, p, 2)),
    rect(15.5, 8, 3, 3, R(0.5, p, 1.5)),
    path('M5.5 8.5L9 8.5'),
  ],
  'quoin-key': (p) => [
    rect(4, 2.5, 16, 4, R(2, p, 2)),
    path('M12 6.5L12 15'),
    rect(9.5, 15, 5, 3.5, R(0.5, p, 1.75)),
    path('M10.5 18.5L10.5 21.5'),
    path('M13.5 18.5L13.5 21.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'foil-roll': P(5, ['unroll'], pop(4, [18, 5], 0.15)),
  'embossing-seal': P(5, ['emboss'], press([0, 3, 4], [11.75, 3.33], 1)),
  'business-card-stack': P(5, ['stack'], lift(1, [13.5, 10.5], 1)),
  'envelope-window': P(4, ['slide'], rattle(1, [9.75, 14], 0.9)),
  'quoin-key': P(5, ['turn'], swing(ALL, [12, 12], 9)),
}
