// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, swing } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  kulfi: 'food',
  momo: 'food',
  vada: 'food',
  'paneer-cube': 'food',
  'chutney-jar': 'food',
}

export const recipes: Record<string, Recipe> = {
  kulfi: () => [
    path('M7.5 16L9 5.5C9.2 3.7 10.3 2.5 12 2.5S14.8 3.7 15 5.5L16.5 16Z'),
    path('M12 16L12 21.5'),
    path('M10 8L11.5 7'),
    path('M13 11L14.5 10.5'),
    dot(11, 12.5),
  ],
  momo: () => [
    path('M12 5.5C14.5 8.5 21.5 10.5 21.5 16C21.5 19 17.5 20.5 12 20.5S2.5 19 2.5 16C2.5 10.5 9.5 8.5 12 5.5Z'),
    path('M12 5.5C11.5 8.5 10 11 7 12.5'),
    path('M12 5.5C12.5 8.5 14 11 17 12.5'),
    path('M12 5.5L12 13'),
    path('M12 5.5C11 5 10.5 4 11 3'),
  ],
  vada: (p) => [
    path(
      'M20.80 12.00Q21.44 14.15 19.93 15.82Q19.57 18.04 17.49 18.88Q16.20 20.72 13.96 20.58Q12.00 21.68 10.04 20.58Q7.80 20.72 6.51 18.88Q4.43 18.04 4.07 15.82Q2.56 14.15 3.20 12.00Q2.56 9.85 4.07 8.18Q4.43 5.96 6.51 5.12Q7.80 3.28 10.04 3.42Q12.00 2.32 13.96 3.42Q16.20 3.28 17.49 5.12Q19.57 5.96 19.93 8.18Q21.44 9.85 20.80 12.00z',
    ),
    round(12, 12, 3, p),
    dot(8, 8.5),
    dot(16.5, 9.5),
    dot(7.5, 15),
    dot(14.5, 17),
  ],
  'paneer-cube': (p) => [
    poly(
      [
        [11, 2.5],
        [18.5, 6],
        [11, 9.5],
        [3.5, 6],
      ],
      [1, 1, 1, 1],
      p,
    ),
    poly(
      [
        [3.5, 6],
        [11, 9.5],
        [11, 18.5],
        [3.5, 15],
      ],
      [1, 1, 1, 1],
      p,
    ),
    poly(
      [
        [11, 9.5],
        [18.5, 6],
        [18.5, 15],
        [11, 18.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M13 12.5L16.5 10.8'),
    path('M13 15.3L16.5 13.6'),
    rect(15, 16, 5.5, 5, R(1.5, p, 2.5)),
  ],
  'chutney-jar': (p) => [
    rect(7, 2.5, 10, 3.5, R(1, p, 1.75)),
    path('M8 6C8 8 5 8 5 11L5 19C5 20.5 6 21.5 7.5 21.5L16.5 21.5C18 21.5 19 20.5 19 19L19 11C19 8 16 8 16 6'),
    path('M9 17C12.5 17.5 15 15.5 15 12C13.5 15 12 15.5 9 15.5C8 15.5 8 17 9 17Z'),
    path('M15 12L16 10.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  kulfi: P(5, ['sway'], swing(ALL, [12, 21.5], 5)),
  momo: P(5, ['bounce'], lift(ALL, [12, 20.5], 1)),
  vada: P(6, ['bounce'], lift(ALL, [12, 12], 1)),
  'paneer-cube': P(6, ['bounce'], lift(5, [17.75, 21], 1)),
  'chutney-jar': P(4, ['bounce'], lift(0, [12, 4.25], 1.5)),
}
