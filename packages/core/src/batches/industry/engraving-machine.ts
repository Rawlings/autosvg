// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { lift, P, type PoseSpec, press, rattle, swing } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'engraving-machine': 'industry',
  laminator: 'industry',
  'guillotine-cutter': 'industry',
  'book-binding-press': 'industry',
  'saddle-stitcher': 'industry',
  'comb-binder': 'industry',
  'creasing-machine': 'industry',
  'paper-drill': 'industry',
}

export const recipes: Record<string, Recipe> = {
  'engraving-machine': (p) => [
    pline(
      [
        [4, 20.5],
        [4, 3.5],
        [20, 3.5],
        [20, 20.5],
      ],
      [0, 2, 2, 0],
      p,
    ),
    rect(9.5, 3.5, 5, 6.5, R(1.5, p, 2.5)),
    path('M10.5 10L13.5 10L12 13.5Z'),
    path('M8 17C9.3 15 10.7 15 12 17S14.7 18 16 16.5'),
    path('M2.5 20.5L21.5 20.5'),
  ],
  laminator: (p) => [
    rect(3, 12, 18, 8, R(2.5, p, 4)),
    pline(
      [
        [6, 12],
        [6, 3],
        [18, 3],
        [18, 12],
      ],
      [0, 1.5, 1.5, 0],
      p,
    ),
    rect(9, 6, 6, 6, R(1, p, 3)),
    path('M14 16L17.5 16'),
  ],
  'guillotine-cutter': (p) => [
    rect(3, 15.5, 18, 4.5, R(1.5, p, 2.25)),
    path('M19 15.5L6.5 7.5C12 6 17.5 9 19 15.5Z'),
    path('M6.5 7.5L3.85 5.73'),
    path('M3 7L5 4'),
  ],
  'book-binding-press': (p) => [
    pline(
      [
        [4.5, 20.5],
        [4.5, 7],
        [19.5, 7],
        [19.5, 20.5],
      ],
      [0, 2, 2, 0],
      p,
    ),
    path('M8 3L16 3'),
    path('M12 3L12 12'),
    path('M7 12L17 12'),
    rect(7.5, 15, 9, 5.5, R(1, p, 2.75)),
    path('M2.5 20.5L21.5 20.5'),
  ],
  'saddle-stitcher': (p) => [
    rect(7, 2.5, 10, 4.5, R(1.5, p, 2.25)),
    pline(
      [
        [10, 11],
        [10, 9],
        [14, 9],
        [14, 11],
      ],
      [0, 0.5, 0.5, 0],
      p,
    ),
    poly(
      [
        [3, 17.5],
        [12, 13.5],
        [21, 17.5],
        [21, 21],
        [12, 17.5],
        [3, 21],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
  ],
  'comb-binder': (p) => [
    rect(8, 3, 12, 18, R(2, p, 6)),
    path('M4.5 4.5L4.5 19.5'),
    path('M4.5 6L11 6'),
    path('M4.5 10L11 10'),
    path('M4.5 14L11 14'),
    path('M4.5 18L11 18'),
  ],
  'creasing-machine': (p) => [
    rect(4, 3, 16, 5, R(1.5, p, 2.5)),
    poly(
      [
        [9, 8],
        [15, 8],
        [12, 13],
      ],
      [0.5, 0.5, 0.5],
      p,
    ),
    pline(
      [
        [3, 16.5],
        [9, 16.5],
        [12, 19],
        [15, 16.5],
        [21, 16.5],
      ],
      [0, 0.5, 0.5, 0.5, 0],
      p,
    ),
    path('M4 21.5L20 21.5'),
  ],
  'paper-drill': (p) => [
    rect(6, 3, 10, 6, R(2, p, 3)),
    pline(
      [
        [16, 6],
        [20, 6],
        [20, 21],
      ],
      [0, 1, 0],
      p,
    ),
    rect(9.5, 9, 3.5, 5.5, R(0.5, p, 1.75)),
    rect(3.5, 16.5, 13, 4.5, R(1, p, 2.25)),
    path('M6 5L3 3'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'engraving-machine': P(5, ['carve'], rattle([1, 2], [12, 8.5], 0.9)),
  laminator: P(4, ['feed'], lift([1, 2], [12, 12], 1.2)),
  'guillotine-cutter': P(4, ['chop'], swing([1, 2, 3], [19, 15.5], 10)),
  'book-binding-press': P(6, ['press'], press([2, 3], [12, 3], 1)),
  'saddle-stitcher': P(3, ['punch'], press([0, 1], [12, 2.5], 1.2)),
  'comb-binder': P(6, ['bind'], rattle([1, 2, 3, 4, 5], [7.75, 12], 0.9)),
  'creasing-machine': P(4, ['crease'], press([0, 1], [12, 3], 1.2)),
  'paper-drill': P(5, ['drill'], press([0, 2, 4], [9.5, 3], 1)),
}
