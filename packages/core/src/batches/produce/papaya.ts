// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec } from '../../poses/dsl.ts'
import { dot, path, type Recipe } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  papaya: 'produce',
  'bitter-melon': 'produce',
}

export const recipes: Record<string, Recipe> = {
  papaya: () => [
    path(
      'M12 2.5C14.5 2.5 15 5.5 16 8.5S19 13.5 19 16C19 19.5 16 21.5 12 21.5S5 19.5 5 16C5 13.5 7 11.5 8 8.5S9.5 2.5 12 2.5Z',
    ),
    path(
      'M12 9.5C13.5 9.5 14 11.5 14.5 13S15.5 15 15.5 16.5C15.5 18 14 19 12 19S8.5 18 8.5 16.5C8.5 15 9 14.5 9.5 13S10.5 9.5 12 9.5Z',
    ),
    dot(11, 14.5),
    dot(13, 15.5),
    dot(11.5, 17),
  ],
  'bitter-melon': () => [
    path(
      'M18.07 5.93Q19.82 5.60 18.72 7.66Q19.90 8.14 18.20 10.20Q18.62 11.43 16.58 13.17Q16.18 14.96 14.11 16.11Q12.96 18.18 11.17 18.58Q9.43 20.62 8.20 20.20Q6.14 21.90 5.66 20.72Q3.60 21.82 3.93 20.07Q2.18 20.40 3.28 18.34Q2.10 17.86 3.80 15.80Q3.38 14.57 5.42 12.83Q5.82 11.04 7.89 9.89Q9.04 7.82 10.83 7.42Q12.57 5.38 13.80 5.80Q15.86 4.10 16.34 5.28Q18.40 4.18 18.07 5.93z',
    ),
    path('M18 6L21 3'),
    path('M7 17C7 15 9 15 9.5 14.5S9.5 12 11.5 11.5S13.5 11.5 14 10S15 8.5 16 8.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  papaya: P(5, ['bounce'], lift(ALL, [12, 21.5], 1)),
  'bitter-melon': P(3, ['bounce'], lift(ALL, [11.9, 12.1], 1)),
}
