// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, press, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'printing-plate': 'design',
  'relief-block': 'design',
  'rubber-stamp-set': 'design',
  'linocut-gouge': 'design',
  'registration-mark': 'design',
  'crop-marks': 'design',
  'color-swatch-fan': 'design',
  densitometer: 'design',
  'paper-roll': 'design',
}

export const recipes: Record<string, Recipe> = {
  'printing-plate': (p) => [
    rect(4, 2.5, 16, 19, R(2, p, 8)),
    path('M7 5.5L9.5 5.5'),
    path('M14.5 5.5L17 5.5'),
    pline(
      [
        [8, 18],
        [12, 9],
        [16, 18],
      ],
      [0, 0.5, 0],
      p,
    ),
    path('M9.36 15L14.64 15'),
  ],
  'relief-block': (p) => [
    path('M12 3.5L21.5 9.5L12 15.5L2.5 9.5Z'),
    path('M2.5 9.5L2.5 14.5L12 20.5L21.5 14.5L21.5 9.5'),
    path('M12 15.5L12 20.5'),
    poly(
      [
        [12, 6.5],
        [16.5, 9.5],
        [12, 12.5],
        [7.5, 9.5],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
  ],
  'rubber-stamp-set': (p) => [
    path('M5 13C5 11 6 10.5 6 9C5 8 5 3.5 7.5 3.5S10 8 9 9C9 10.5 10 11 10 13'),
    rect(2.5, 13, 10, 4, R(1, p, 2)),
    path('M16 13C16 11.5 16.5 11.5 16.5 10.5C15.5 9.5 16 7 18 7S20.5 9.5 19.5 10.5C19.5 11.5 20 11.5 20 13'),
    rect(14.5, 13, 7, 4, R(1, p, 2)),
    path('M3 20.5L12 20.5'),
    path('M15 20.5L21 20.5'),
  ],
  'linocut-gouge': () => [
    path('M12.5 6.5C14 3 18 2 20 4S21 10 17.5 11.5Z'),
    path('M14 8L5.5 16.5L3.5 20.5L7.5 18.5L16 10'),
    path('M10.5 20.5C13.5 21.5 17.5 20.5 17.5 18S14 16 14.5 18'),
  ],
  'registration-mark': (p) => [round(12, 12, 6, p), path('M12 2.5L12 21.5'), path('M2.5 12L21.5 12')],
  'crop-marks': (p) => [
    rect(7.5, 7.5, 9, 9, R(0.5, p, 4.5)),
    path('M7.5 2.5L7.5 5M2.5 7.5L5 7.5'),
    path('M16.5 2.5L16.5 5M21.5 7.5L19 7.5'),
    path('M7.5 21.5L7.5 19M2.5 16.5L5 16.5'),
    path('M16.5 21.5L16.5 19M21.5 16.5L19 16.5'),
  ],
  'color-swatch-fan': () => [
    path('M3 5C3 3.9 3.9 3 5 3L9 3C10.1 3 11 3.9 11 5L11 17C11 19.2 9.2 21 7 21S3 19.2 3 17Z'),
    path('M11 8.5L13.5 6C14.3 5.2 15.5 5.2 16.3 6L18.5 8.2C19.3 9 19.3 10.2 18.5 11L9.8 19.8'),
    path('M15.5 14L19 14C20.1 14 21 14.9 21 16L21 19C21 20.1 20.1 21 19 21L7 21'),
    dot(7, 17),
  ],
  densitometer: (p) => [
    rect(6, 2.5, 12, 12, R(2.5, p, 6)),
    rect(9, 5.5, 6, 4, R(0.5, p, 2)),
    pline(
      [
        [9, 14.5],
        [9.5, 17],
        [14.5, 17],
        [15, 14.5],
      ],
      [0, 0.5, 0.5, 0],
      p,
    ),
    rect(2.5, 17, 19, 4.5, R(1, p, 2.25)),
    path('M9 17L9 21.5'),
    path('M15 17L15 21.5'),
  ],
  'paper-roll': (p) => [
    path('M7 4c-6 0-6 13 0 13s6-13 0-13z'),
    path('M7 4L17 4C22.5 4 22.5 17 17 17L7 17'),
    dot(7, 10.5),
    pline(
      [
        [12, 17],
        [12, 21],
        [21, 21],
        [21, 12.5],
      ],
      [0, 1, 1, 0],
      p,
    ),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'printing-plate': P(5, ['stamp'], press(ALL, [12, 12], 1)),
  'relief-block': P(4, ['stamp'], press(ALL, [12, 20.5], 1)),
  'rubber-stamp-set': P(6, ['stamp'], press([0, 1], [7.5, 17], 1.2), press([2, 3], [18, 17], 1)),
  'linocut-gouge': P(3, ['carve'], rattle([0, 1], [12.26, 11.74], 1)),
  'registration-mark': P(3, ['align'], pop(ALL, [12, 12], 0.1)),
  'crop-marks': P(5, ['trim'], pop(0, [12, 12], 0.1)),
  'color-swatch-fan': P(4, ['fan'], swing([1, 2], [7, 17], 8)),
  densitometer: P(6, ['read'], press([0, 1, 2], [12, 2.5], 0.9)),
  'paper-roll': P(4, ['unroll'], lift(3, [16.5, 12.5], 1)),
}
