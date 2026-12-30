// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, press, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'paper-ream': 'design',
  'sheet-stack': 'design',
  booklet: 'design',
  'brochure-trifold': 'design',
  flyer: 'design',
  'poster-tube': 'design',
  'banner-roll-stand': 'design',
  'vinyl-cutter': 'design',
  'sticker-roll': 'design',
  'die-cut-sheet': 'design',
}

export const recipes: Record<string, Recipe> = {
  'paper-ream': (p) => [
    poly(
      [
        [2.5, 10],
        [13, 4.5],
        [21.5, 9],
        [11, 14.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
    pline(
      [
        [2.5, 10],
        [2.5, 15],
        [11, 19.5],
        [21.5, 14],
        [21.5, 9],
      ],
      [0, 1, 1, 1, 0],
      p,
    ),
    path('M11 14.37L11 19.37'),
    pline(
      [
        [7.45, 7.4],
        [16, 12],
        [16, 16.91],
      ],
      [0, 1, 0],
      p,
    ),
  ],
  'sheet-stack': (p) => [
    poly(
      [
        [7, 3.5],
        [21, 3.5],
        [17, 10],
        [3, 10],
      ],
      [1, 1, 1, 1],
      p,
    ),
    pline(
      [
        [3, 13.75],
        [17, 13.75],
        [21, 7.25],
      ],
      [0, 1, 0],
      p,
    ),
    pline(
      [
        [3, 17.5],
        [17, 17.5],
        [21, 11],
      ],
      [0, 1, 0],
      p,
    ),
    pline(
      [
        [3, 21.25],
        [17, 21.25],
        [21, 14.75],
      ],
      [0, 1, 0],
      p,
    ),
  ],
  booklet: (p) => [
    rect(5, 3, 13, 16, R(1.5, p, 6.5)),
    pline(
      [
        [18, 5],
        [20.5, 5],
        [20.5, 21.5],
        [7.5, 21.5],
        [7.5, 19],
      ],
      [0, 1, 1, 1, 0],
      p,
    ),
    path('M3 7.5L7.5 7.5'),
    path('M3 14.5L7.5 14.5'),
    path('M9 8L14 8'),
    path('M9 11.5L14 11.5'),
  ],
  'brochure-trifold': (p) => [
    rect(2.5, 3.5, 12.5, 16, R(1.5, p, 6.25)),
    path('M8.75 3.5L8.75 19.5'),
    poly(
      [
        [15, 3.5],
        [21.5, 6.5],
        [21.5, 21],
        [15, 19.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
    rect(4.5, 6.5, 2.5, 3, R(0.5, p, 1.25)),
    path('M11 7.5L13 7.5'),
    path('M11 11L13 11'),
  ],
  flyer: (p) => [
    rect(4.5, 2.5, 15, 19, R(2, p, 7.5)),
    path('M12 5.5L13.2 8L16 8.3L14 10.3L14.6 13L12 11.6L9.4 13L10 10.3L8 8.3L10.8 8Z'),
    path('M8 16L16 16'),
    path('M9.5 18.8L14.5 18.8'),
  ],
  'poster-tube': (p) => [
    poly(
      [
        [4.64, 15.24],
        [15.24, 4.64],
        [19.49, 8.88],
        [8.88, 19.49],
      ],
      [1, 1, 1, 1],
      p,
    ),
    poly(
      [
        [2.16, 16.3],
        [3.93, 14.54],
        [9.23, 19.84],
        [7.46, 21.61],
      ],
      [1, 1, 1, 1],
      p,
    ),
    poly(
      [
        [14.54, 3.93],
        [16.3, 2.16],
        [21.61, 7.46],
        [19.84, 9.23],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M6.4 13.47C3.22 10.29 10.29 3.22 13.47 6.4'),
  ],
  'banner-roll-stand': (p) => [
    path('M5 3L19 3'),
    rect(7, 3, 10, 14.5, R(0.5, p, 5)),
    rect(3.5, 17.5, 17, 4, R(1.5, p, 2)),
    round(12, 8.5, 2.5, p),
    path('M9.5 14L14.5 14'),
  ],
  'vinyl-cutter': (p) => [
    rect(2.5, 3.5, 19, 8, R(2, p, 4)),
    rect(9.5, 8, 5, 6, R(1, p, 2.5)),
    pline(
      [
        [5.5, 11.5],
        [5.5, 21],
        [18.5, 21],
        [18.5, 11.5],
      ],
      [0, 1, 1, 0],
      p,
    ),
    path('M9 18c2-3 4 2 6-1'),
    dot(17.5, 7),
  ],
  'sticker-roll': (p) => [
    round(9, 9, 6.5, p),
    round(9, 9, 2, p),
    pline(
      [
        [9, 15.5],
        [21.5, 15.5],
        [21.5, 21.5],
        [9, 21.5],
      ],
      [0, 1, 1, 0],
      p,
    ),
    round(13, 18.5, 1, p),
    round(18, 18.5, 1, p),
  ],
  'die-cut-sheet': (p) => [
    rect(3, 3, 18, 18, R(2.5, p, 9)),
    round(8.5, 8.5, 2.5, p),
    path('M15.5 5.8L16.4 7.7L18.4 7.9L16.9 9.3L17.3 11.3L15.5 10.3L13.7 11.3L14.1 9.3L12.6 7.9L14.6 7.7Z'),
    rect(6, 14, 12, 4, R(2, p, 2)),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'paper-ream': P(4, ['stack'], press(ALL, [12, 19.37], 1)),
  'sheet-stack': P(4, ['stack'], lift(0, [12, 6.75], 1)),
  booklet: P(6, ['flip'], swing(ALL, [5, 12], 4)),
  'brochure-trifold': P(6, ['unfold'], swing(2, [15, 11.5], 4)),
  flyer: P(4, ['toss'], swing(ALL, [12, 12], 7)),
  'poster-tube': P(4, ['swing'], swing(ALL, [11.88, 11.88], 7)),
  'banner-roll-stand': P(5, ['unroll'], press([0, 1, 3, 4], [12, 17.5], 1)),
  'vinyl-cutter': P(5, ['cut'], rattle([1, 3], [12, 13], 1.2)),
  'sticker-roll': P(5, ['unroll'], lift([2, 3, 4], [15.25, 15.5], 1)),
  'die-cut-sheet': P(4, ['peel'], pop([1, 2, 3], [12.2, 11.9], 0.1)),
}
