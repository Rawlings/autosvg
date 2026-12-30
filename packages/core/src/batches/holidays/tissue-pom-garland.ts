// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'tissue-pom-garland': 'holidays',
  'honeycomb-ball': 'holidays',
  'balloon-weight': 'holidays',
  'table-confetti': 'holidays',
  'candy-buffet-jar': 'holidays',
  'masquerade-mask': 'holidays',
  'clown-nose': 'holidays',
  'clown-face': 'holidays',
  'jester-hat': 'holidays',
}

export const recipes: Record<string, Recipe> = {
  'tissue-pom-garland': () => [
    path('M2.5 5Q12 9 21.5 5'),
    path(
      'M7.00 9.60Q9.04 8.77 9.66 10.88Q11.58 11.95 10.31 13.76Q10.67 15.93 8.48 16.06Q7.00 17.70 5.52 16.06Q3.33 15.93 3.69 13.76Q2.42 11.95 4.34 10.88Q4.96 8.77 7.00 9.60z',
    ),
    path(
      'M16.00 12.10Q18.04 11.27 18.66 13.38Q20.58 14.45 19.31 16.26Q19.67 18.43 17.48 18.56Q16.00 20.20 14.52 18.56Q12.33 18.43 12.69 16.26Q11.42 14.45 13.34 13.38Q13.96 11.27 16.00 12.10z',
    ),
    path('M7 6.44L7 9.53'),
    path('M16 6.64L16 12.03'),
  ],
  'honeycomb-ball': (p) => [
    round(12, 13, 8.5, p),
    path('M12 4.5L12 2.5'),
    pline(
      [
        [8.4, 5.3],
        [15.5, 10],
        [8.5, 15],
        [15.6, 20.7],
      ],
      [0, 1, 1, 0],
      p,
    ),
    pline(
      [
        [15.6, 5.3],
        [8.5, 10],
        [15.5, 15],
        [8.4, 20.7],
      ],
      [0, 1, 1, 0],
      p,
    ),
  ],
  'balloon-weight': (p) => [
    path('M12 12.5C8.5 11 7 9 7 6.7A5 4 0 0 1 17 6.7C17 9 15.5 11 12 12.5Z'),
    path('M12 12.5C10 14 14 15.5 12 17.5'),
    poly(
      [
        [8.5, 17.5],
        [15.5, 17.5],
        [17, 21.5],
        [7, 21.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
  ],
  'table-confetti': (p) => [
    path('M2.5 20.5L21.5 20.5'),
    round(7, 15, 2, p),
    poly(
      [
        [14, 11.5],
        [18, 13],
        [15.5, 16],
      ],
      [0.5, 0.5, 0.5],
      p,
    ),
    path('M5 8Q7 5 8.5 8T12 8'),
    path('M16 4.5L18.5 7.5'),
    dot(12, 4),
  ],
  'candy-buffet-jar': (p) => [
    round(12, 4, 1.5, p),
    path('M7.5 8C7.5 4 16.5 4 16.5 8Z'),
    path('M7.5 8C4.5 10 4 12 4 14C4 18.5 7.5 21.5 12 21.5S20 18.5 20 14C20 12 19.5 10 16.5 8'),
    round(9, 16.5, 1.5, p),
    round(15, 16.5, 1.5, p),
    round(12, 12.5, 1.5, p),
  ],
  'masquerade-mask': () => [
    path(
      'M2.5 4C5.5 6 8.5 6.5 12 6.5S18.5 6 21.5 4C21.5 10 19.5 15 16 15C14 15 13.5 12.5 12 12.5S10 15 8 15C4.5 15 2.5 10 2.5 4Z',
    ),
    path('M6.5 10Q8.5 8 10.5 10Q8.5 12 6.5 10Z'),
    path('M13.5 10Q15.5 8 17.5 10Q15.5 12 13.5 10Z'),
    path('M19.48 12.81L21 20'),
  ],
  'clown-nose': (p) => [
    round(12, 12, 5.5, p),
    path('M9.5 11C9.8 10 10.5 9.3 11.5 9'),
    path('M2.5 9Q5 12 6.5 12'),
    path('M21.5 9Q19 12 17.5 12'),
  ],
  'clown-face': (p) => [
    round(12, 14.5, 6.5, p),
    round(12, 15, 1.5, p),
    path('M9 17.5Q12 19.5 15 17.5M9.5 12L9.5 12M14.5 12L14.5 12'),
    path('M6.18 11.59C3.5 12.5 1.5 10.5 3 8.5C2 6 5 4.5 6.5 6.5C7.5 5.5 9.5 6 8.89 8.79'),
    path('M17.82 11.59C20.5 12.5 22.5 10.5 21 8.5C22 6 19 4.5 17.5 6.5C16.5 5.5 14.5 6 15.11 8.79'),
    poly(
      [
        [12, 2.5],
        [15, 8.5],
        [9, 8.5],
      ],
      [0.5, 0.5, 0.5],
      p,
    ),
  ],
  'jester-hat': (p) => [
    path(
      'M7 17C7 11.5 5.5 10.5 3.8 13C3 8 7.5 5.5 11 10C10.5 7.5 11 6 12 4.8C13 6 13.5 7.5 13 10C16.5 5.5 21 8 20.2 13C18.5 10.5 17 11.5 17 17Z',
    ),
    rect(6, 17, 12, 3.5, R(1, p, 1.75)),
    round(4, 14, 1, p),
    round(12, 3.5, 1, p),
    round(20, 14, 1, p),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'tissue-pom-garland': P(5, ['swing'], swing([1, 3], [7, 6], 7), swing([2, 4], [16, 6], 7)),
  'honeycomb-ball': P(4, ['swing'], swing(ALL, [12, 2.5], 8)),
  'balloon-weight': P(3, ['swing'], swing([0, 1], [12, 17.5], 6)),
  'table-confetti': P(6, ['bounce'], lift([1, 2], [11.33, 14.42], 1), rattle([3, 4], [11.75, 7], 0.8)),
  'candy-buffet-jar': P(6, ['rattle'], rattle([3, 4, 5], [12, 14.5], 0.8)),
  'masquerade-mask': P(4, ['swing'], swing(ALL, [21, 20], 6)),
  'clown-nose': P(4, ['pop'], pop(ALL, [12, 12], 0.12)),
  'clown-face': P(6, ['pop'], pop(1, [12, 15], 0.2)),
  'jester-hat': P(5, ['rattle'], swing(2, [3.8, 13], 12), swing(4, [20.2, 13], 12), lift(3, [12, 3.5], 0.8)),
}
