// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, press, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  cravat: 'fashion',
  suspenders: 'fashion',
  'belt-buckle': 'fashion',
  'pocket-square': 'fashion',
  'tie-clip': 'fashion',
  cufflink: 'fashion',
  'lapel-pin': 'fashion',
  brooch: 'fashion',
  'opera-glove': 'fashion',
}

export const recipes: Record<string, Recipe> = {
  cravat: (p) => [
    rect(6, 3, 12, 3.5, R(1.5, p, 1.75)),
    path('M9 6.5C8 8 7 9.5 7 11C8.5 12 10 12 12 11C14 12 15.5 12 17 11C17 9.5 16 8 15 6.5'),
    path('M9 11.7C8 13.5 7 15 7 16.5C8.5 17.5 10 17.5 12 16.5C14 17.5 15.5 17.5 17 16.5C17 15 16 13.5 15 11.7'),
    path('M9 17.2L8.5 21C10 22 11 21 12 20.5C13 21 14 22 15.5 21L15 17.2'),
  ],
  suspenders: (p) => [
    poly(
      [
        [5, 13],
        [19, 13],
        [20, 21],
        [13.5, 21],
        [12, 17],
        [10.5, 21],
        [4, 21],
      ],
      [1, 1, 1, 1, 1, 1, 1],
      p,
    ),
    path('M7 3L7 13'),
    path('M17 3L17 13'),
    rect(5, 6, 4.5, 4, R(1, p, 2)),
    rect(15, 6, 4.5, 4, R(1, p, 2)),
  ],
  'belt-buckle': (p) => [
    rect(6, 5, 12, 14, R(3, p, 6)),
    rect(9, 8.5, 6, 7, R(1, p, 3)),
    path('M9 12L18 12'),
    path('M6 8.5L2.5 8.5L2.5 15.5L6 15.5'),
    path('M18 8.5L20 8.5L21.5 12L20 15.5L18 15.5'),
  ],
  'pocket-square': (p) => [
    path('M4.5 11H19.5V18C19.5 19.7 18.2 21 16.5 21H7.5C5.8 21 4.5 19.7 4.5 18Z'),
    pline(
      [
        [6.5, 11],
        [8.5, 4.5],
        [11.5, 9],
        [15, 3],
        [17.5, 11],
      ],
      [0, 0.5, 0.5, 0.5, 0],
      p,
    ),
    path('M4.5 14L19.5 14'),
  ],
  'tie-clip': (p) => [
    poly(
      [
        [9.5, 3],
        [14.5, 3],
        [13, 7],
        [11, 7],
      ],
      [1, 1, 1, 1],
      p,
    ),
    poly(
      [
        [11, 7],
        [13, 7],
        [15.5, 18],
        [12, 21.5],
        [8.5, 18],
      ],
      [1, 1, 1, 1, 1],
      p,
    ),
    rect(5.5, 11, 13, 3, R(1, p, 1.5)),
  ],
  cufflink: (p) => [
    round(8, 12, 5.5, p),
    round(8, 12, 2, p),
    path('M13.5 12L17.5 12'),
    rect(17.5, 7, 3.5, 10, R(1.75, p, 1.75)),
  ],
  'lapel-pin': (p) => [
    poly(
      [
        [8, 3],
        [3.5, 5.5],
        [3.5, 21],
        [20.5, 21],
        [20.5, 5.5],
        [16, 3],
        [12, 13],
      ],
      [1, 1, 1, 1, 1, 1, 1],
      p,
    ),
    round(16.5, 15.5, 2, p),
  ],
  brooch: (p) => [
    path(
      'M12 5Q15 3.5 16.5 6.5Q20.5 6 20 9.5Q23 12 20 14.5Q20.5 18 16.5 17.5Q15 20.5 12 19Q9 20.5 7.5 17.5Q3.5 18 4 14.5Q1 12 4 9.5Q3.5 6 7.5 6.5Q9 3.5 12 5Z',
    ),
    poly(
      [
        [12, 8.5],
        [15.5, 12],
        [12, 15.5],
        [8.5, 12],
      ],
      [1, 1, 1, 1],
      p,
    ),
  ],
  'opera-glove': () => [
    path(
      'M9 21.5L10 12.5C9 11 6 9 6 7.5S8 6 10 8V4.5C10 3 12 3 12.2 4.5C12.4 2 14.5 2 14.6 4.5C15 3 17 3.2 17 5V9C17 11 15.5 11.5 15.5 13L16 21.5Z',
    ),
    path('M12.2 4.5L12.2 8'),
    path('M14.6 4.5L14.6 8'),
    dot(12.5, 14),
    dot(12.5, 17),
  ],
}

export const poses: Record<string, PoseSpec> = {
  cravat: P(4, ['swing'], swing(ALL, [12, 3], 5)),
  suspenders: P(5, ['bounce'], lift(ALL, [12, 21], 1)),
  'belt-buckle': P(5, ['press'], press(2, [13.5, 12], 1)),
  'pocket-square': P(3, ['lift'], lift(1, [12, 11], 1)),
  'tie-clip': P(3, ['press'], press(2, [12, 12.5], 1)),
  cufflink: P(4, ['pop'], pop([0, 1], [8, 12], 0.1)),
  'lapel-pin': P(2, ['pop'], pop(1, [16.5, 15.5], 0.2)),
  brooch: P(2, ['pop'], pop(ALL, [12, 12], 0.1)),
  'opera-glove': P(5, ['swing'], swing(ALL, [11.5, 21.5], 4)),
}
