// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, press, rattle, swing } from '../../poses/dsl.ts'
import { path, pline, poly, type Recipe } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  ski: 'health',
  'climbing-carabiner': 'health',
  crutch: 'health',
}

export const recipes: Record<string, Recipe> = {
  ski: () => [
    path(
      'M7.33 7.95C6.47 6.72 6.02 5.2 6.96 3.93C8.11 4.35 8.93 5 9.79 6.22L17.82 17.69C18.96 19.33 16.51 21.05 15.36 19.41Z',
    ),
    path(
      'M14.21 6.22C15.07 5 15.89 4.35 17.04 3.93C17.98 5.2 17.53 6.72 16.67 7.95L8.64 19.41C7.49 21.05 5.04 19.33 6.18 17.69Z',
    ),
  ],
  'climbing-carabiner': () => [
    path('M18 9C18.5 4.5 15.5 3 11.5 3C7.5 3 4.5 5.6 5.5 9L8 17.5C9 22 16.5 22 18 17.5'),
    path('M18 17.5L14 9'),
  ],
  crutch: (p) => [
    poly(
      [
        [11.54, 2.71],
        [18.46, 6.71],
        [16.96, 9.3],
        [10.04, 5.3],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    pline(
      [
        [10.9, 5.8],
        [7.45, 14.78],
        [10.05, 16.28],
        [16.1, 8.8],
      ],
      [0, 1.5, 1.5, 0],
      p,
    ),
    path('M9.34 10.1L13.16 12.3'),
    path('M8.75 15.53L5.75 20.73'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  ski: P(2, ['swing'], swing(0, [12, 13], 6), swing(1, [12, 13], -6)),
  'climbing-carabiner': P(2, ['press'], press(1, [18, 17.5], 1)),
  crutch: P(4, ['rattle'], rattle(ALL, [11.83, 20.73], 0.8)),
}
