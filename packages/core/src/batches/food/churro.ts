// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, poly, type Recipe, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  churro: 'food',
  empanada: 'food',
  'guacamole-bowl': 'food',
  'tortilla-stack': 'food',
  elote: 'food',
  pozole: 'food',
  flan: 'food',
  concha: 'food',
}

export const recipes: Record<string, Recipe> = {
  churro: () => [
    path(
      'M6.63 15.63Q8.60 15.60 8.63 13.63Q10.60 13.60 10.63 11.63Q12.60 11.60 12.63 9.63Q14.60 9.60 14.63 7.63C16.74 5.51 13.49 2.26 11.37 4.37Q9.40 4.40 9.37 6.37Q7.40 6.40 7.37 8.37Q5.40 8.40 5.37 10.37Q3.40 10.40 3.37 12.37C1.26 14.49 4.51 17.74 6.63 15.63z',
    ),
    path(
      'M12.63 20.63Q14.60 20.60 14.63 18.63Q16.60 18.60 16.63 16.63Q18.60 16.60 18.63 14.63Q20.60 14.60 20.63 12.63C22.74 10.51 19.49 7.26 17.37 9.37Q15.40 9.40 15.37 11.37Q13.40 11.40 13.37 13.37Q11.40 13.40 11.37 15.37Q9.40 15.40 9.37 17.37C7.26 19.49 10.51 22.74 12.63 20.63z',
    ),
    path('M5 14L13 6'),
    path('M11 19L19 11'),
    dot(4.5, 5),
    dot(19, 19.5),
  ],
  empanada: () => [
    path(
      'M3.5 16Q2.5 13.78 4.15 12.17Q3.94 9.67 5.99 8.93Q6.62 6.52 8.75 6.76Q10.11 4.82 12 6Q13.89 4.82 15.25 6.76Q17.38 6.52 18.01 8.93Q20.06 9.67 19.85 12.17Q21.5 13.78 20.5 16L20.5 16C21 17.5 20 18.5 18.5 18.5L5.5 18.5C4 18.5 3 17.5 3.5 16Z',
    ),
    path('M7.5 14.5C8 12 9.7 10.5 12 10.5S16 12 16.5 14.5'),
  ],
  'guacamole-bowl': (p) => [
    path('M3 12.5L21 12.5C21 17 17 20.5 12 20.5S3 17 3 12.5Z'),
    path('M5 12.5C5 9.5 8.5 9 9.5 11C10 8 14.5 8 15 11C16 9 19 9.5 19 12.5'),
    poly(
      [
        [13, 9],
        [15.5, 2.5],
        [20.5, 7.5],
      ],
      [1, 1, 1],
      p,
    ),
    dot(9, 15.5),
    dot(14, 17),
  ],
  'tortilla-stack': () => [
    path('M3 8c0-6 18-6 18 0S3 14 3 8z'),
    path('M3 12c0 6 18 6 18 0'),
    path('M3 16c0 6 18 6 18 0'),
    dot(9, 7.5),
    dot(14.5, 8.5),
  ],
  elote: () => [
    path(
      'M16.45 4.22C19.32 6.23 18.54 9.95 15.96 13.64S10.59 17.82 8.13 16.1S5.18 11.59 7.76 7.9S13.58 2.21 16.45 4.22Z',
    ),
    path('M8.13 16.1L5.26 20.19'),
    path('M9.73 5.56L12.84 10.24L8.54 10.28L10.79 14.91'),
    dot(14.5, 8),
    dot(13.5, 11.5),
  ],
  pozole: (p) => [
    path('M3 12L21 12C21 17 17 20.5 12 20.5S3 17 3 12Z'),
    round(7.5, 9, 2.5, p),
    dot(7.5, 9),
    path('M11 12C11 8.5 16 8.5 16 12'),
    path('M16.5 12L20.5 4.5'),
    path('M12 6.5C11 5 13 4.5 12 3'),
  ],
  flan: () => [
    path('M7.5 5L16.5 5C17.3 5 17.7 5.5 18 6.5L20.5 17L3.5 17L6 6.5C6.3 5.5 6.7 5 7.5 5Z'),
    path('M5.6 8.5C6.6 10 8 9.7 8.5 8.5C8.8 12 11.5 12 11.7 8.7C13 10 14.7 9.9 15.2 8.5C15.7 10.5 17.8 10.5 18.4 8.5'),
    path('M2.5 19.5L21.5 19.5'),
  ],
  concha: () => [
    path('M2.5 15C2.5 9 6.5 4.5 12 4.5S21.5 9 21.5 15C21.5 18 17.5 19.5 12 19.5S2.5 18 2.5 15Z'),
    path('M12 19.5C11 14 10.5 9 12 4.5'),
    path('M12 19.5C8 16 5.5 12 5.23 7.45'),
    path('M12 19.5C16 16 18.5 12 18.77 7.45'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  churro: P(6, ['rattle'], rattle(ALL, [12, 12.5], 0.8)),
  empanada: P(2, ['bounce'], lift(ALL, [12, 18.5], 1)),
  'guacamole-bowl': P(5, ['bounce'], lift(2, [16.53, 8.66], 1)),
  'tortilla-stack': P(5, ['bounce'], lift([0, 3, 4], [12, 8], 1)),
  elote: P(5, ['sway'], swing(ALL, [5, 20], 5)),
  pozole: P(6, ['boil'], rattle([1, 2], [7.5, 11.5], 0.8)),
  flan: P(3, ['bounce'], pop([0, 1], [12, 17], 0.1)),
  concha: P(4, ['bounce'], pop(ALL, [12, 19.5], 0.08)),
}
