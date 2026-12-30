// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, press, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'poly-mailer': 'industry',
  'labeling-machine': 'industry',
  'cartoning-machine': 'industry',
  'bagging-machine': 'industry',
  'vacuum-sealer': 'industry',
  'impulse-sealer': 'industry',
  'palletizing-robot': 'industry',
  'pallet-wrapper': 'industry',
  'case-sealer': 'industry',
  'reach-truck': 'industry',
}

export const recipes: Record<string, Recipe> = {
  'poly-mailer': (p) => [
    path('M4 3.5L20 3.5C19 8 19 16 20.5 20.5C15 19.5 9 19.5 3.5 20.5C5 16 5 8 4 3.5Z'),
    pline(
      [
        [4.5, 6],
        [12, 10],
        [19.5, 6],
      ],
      [0, 0.5, 0],
      p,
    ),
    rect(8, 12.5, 8, 4.5, R(1, p, 2.25)),
  ],
  'labeling-machine': (p) => [
    round(6.5, 7, 4, p),
    round(6.5, 7, 1, p),
    path('M6.5 11L11 14'),
    path('M13 7L13 9C11.5 10 11 11 11 12.5L11 19.5L20 19.5L20 12.5C20 11 19.5 10 18 9L18 7'),
    rect(13, 13, 5, 3.5, R(0.5, p, 1.75)),
    path('M2.5 21.5L21.5 21.5'),
  ],
  'cartoning-machine': (p) => [
    rect(9, 2.5, 6, 6, R(1.5, p, 3)),
    path('M12 12L12 11'),
    rect(6, 13.5, 12, 5, R(1, p, 2.5)),
    path('M6.29 13.79L3 10.5'),
    path('M17.71 13.79L21 10.5'),
    path('M2.5 21.5L21.5 21.5'),
  ],
  'bagging-machine': (p) => [
    poly(
      [
        [5, 2.5],
        [19, 2.5],
        [14.5, 7.5],
        [9.5, 7.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M12 7.5L12 9.5'),
    path(
      'M6.5 11.5L9 12.5L12 11.5L15 12.5L17.5 11.5C17 14 19 16 19 19C19 21 17.5 21.5 15.5 21.5L8.5 21.5C6.5 21.5 5 21 5 19C5 16 7 14 6.5 11.5Z',
    ),
    path('M9.5 17.5L14.5 17.5'),
  ],
  'vacuum-sealer': (p) => [
    rect(3, 13, 18, 8, R(2.5, p, 4)),
    path('M6.5 13L6.5 2.5L17.5 2.5L17.5 13'),
    path('M12 5.5C15 5.5 15.5 7 14.5 8S15 10.5 12 10.5S8.5 9 9.5 8S9 5.5 12 5.5Z'),
    path('M7 17L12 17'),
    dot(16.5, 17),
  ],
  'impulse-sealer': (p) => [
    rect(2.5, 16.5, 19, 4.5, R(1.5, p, 2.25)),
    poly(
      [
        [4, 5.5],
        [5, 3],
        [21.5, 10.5],
        [20.5, 13],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M20 12.66L20 16.5'),
    path('M2.5 13L14 13'),
  ],
  'palletizing-robot': (p) => [
    pline(
      [
        [3, 18.11],
        [3, 9],
        [8, 3.5],
        [16, 3.5],
        [16, 7],
      ],
      [0, 1, 1, 1, 0],
      p,
    ),
    rect(2.5, 18, 5, 3.5, R(1, p, 1.75)),
    rect(12.5, 7, 7, 5, R(1, p, 2.5)),
    rect(11, 15.5, 10.5, 6, R(1, p, 3)),
    path('M16.2 15.5L16.2 21.5'),
  ],
  'pallet-wrapper': (p) => [
    path('M3.5 3L3.5 21.5'),
    rect(2.5, 7, 4, 6, R(1.5, p, 2)),
    rect(10, 4, 11, 14.5, R(1, p, 5.5)),
    path('M10 11L21 7.5'),
    path('M10 15.5L21 12'),
    path('M9 21.5L21.5 21.5'),
  ],
  'case-sealer': (p) => [
    pline(
      [
        [3, 21.5],
        [3, 3.5],
        [21, 3.5],
        [21, 21.5],
      ],
      [0, 2, 2, 0],
      p,
    ),
    rect(9, 3.5, 6, 4, R(1, p, 2)),
    rect(6.5, 11.5, 11, 7.5, R(1, p, 3.75)),
    path('M12 11.5L12 15'),
  ],
  'reach-truck': (p) => [
    rect(3, 12.5, 8.5, 6, R(1.5, p, 3)),
    pline(
      [
        [5, 12.5],
        [5, 4],
        [10, 4],
        [11.06, 12.94],
      ],
      [0, 1, 1, 0],
      p,
    ),
    pline(
      [
        [15, 2.5],
        [15, 19.5],
        [21, 19.5],
      ],
      [0, 0.5, 0],
      p,
    ),
    pline(
      [
        [17, 8],
        [17, 15],
        [21.5, 15],
      ],
      [0, 0.5, 0],
      p,
    ),
    round(6.5, 20, 1.5, p),
    round(19.5, 20, 1.5, p),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'poly-mailer': P(3, ['toss'], swing(ALL, [12, 12], 7)),
  'labeling-machine': P(6, ['apply'], swing([0, 1], [6.5, 7], 12)),
  'cartoning-machine': P(6, ['insert'], press([0, 1], [12, 12], 1.5)),
  'bagging-machine': P(4, ['fill'], press(3, [12, 17.5], 0.9), press([0, 1], [12, 2.5], 1)),
  'vacuum-sealer': P(5, ['suck'], press(2, [12, 8], 0.9)),
  'impulse-sealer': P(4, ['seal'], swing(1, [20, 12.5], -10)),
  'palletizing-robot': P(5, ['place'], press(2, [16, 7], 1.5)),
  'pallet-wrapper': P(6, ['wrap'], lift(1, [4.5, 10], 2)),
  'case-sealer': P(4, ['seal'], rattle([2, 3], [12, 15.25], 1.2)),
  'reach-truck': P(6, ['lift'], lift(3, [19.25, 11.5], 1.8)),
}
