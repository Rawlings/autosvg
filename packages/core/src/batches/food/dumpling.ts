// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, on, P, type PoseSpec, pop, pulse, rattle, stagger, swing, wave } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  dumpling: 'food',
  'bao-bun': 'food',
  wonton: 'food',
  mooncake: 'food',
  'fortune-cookie': 'food',
  'hot-pot': 'food',
  'peking-duck': 'food',
  'dim-sum-cart': 'food',
}

export const recipes: Record<string, Recipe> = {
  dumpling: () => [
    path('M2.5 17C2.5 11 6.5 6.5 12 6.5S21.5 11 21.5 17C21.5 17.8 20.8 18.5 20 18.5L4 18.5C3.2 18.5 2.5 17.8 2.5 17Z'),
    path('M6.74 8.13L9 11.5'),
    path('M10.5 6.7L11.3 10.2'),
    path('M14 6.8L13.2 10.3'),
    path('M17.75 8.49L15.5 11.8'),
  ],
  'bao-bun': () => [
    path('M3 15C3 10 7 6 12 5C17 6 21 10 21 15C21 17.5 17.5 19 12 19S3 17.5 3 15Z'),
    path('M12 5C11 7 9.5 8 7.5 9'),
    path('M12 5C13 7 14.5 8 16.5 9'),
    path('M12 5L12 9.5'),
  ],
  wonton: () => [
    path('M12 3C14 7.5 17 10.5 21.5 12C20.7 16 17 17.5 12 17.5S3.3 16 2.5 12C7 10.5 10 7.5 12 3Z'),
    path('M8 13c0-5 8-5 8 0'),
    path('M8.5 17.3C10 19.8 13 21.5 18.5 21.5C18 19 17 17.5 15.54 17.19'),
    path('M15.5 17.3C14 19.8 11 21.5 5.5 21.5C6 19 7 17.5 8.46 17.19'),
  ],
  mooncake: (p) => [
    path(
      'M12 3Q14 3 15 4.5Q17 4.5 18 6T19.5 9Q21 10 21 12T19.5 15Q19.5 17 18 18T15 19.5Q14 21 12 21T9 19.5Q7 19.5 6 18T4.5 15Q3 14 3 12T4.5 9Q4.5 7 6 6T9 4.5Q10 3 12 3Z',
    ),
    round(12, 12, 5.5, p),
    poly(
      [
        [12, 9.17],
        [14.83, 12],
        [12, 14.83],
        [9.17, 12],
      ],
      [0.8, 0.8, 0.8, 0.8],
      p,
    ),
  ],
  'fortune-cookie': (p) => [
    path('M3 16C2.5 8.5 7 4 12 4S21.5 8.5 21 16C17.5 18 14 16.5 12 11.5C10 16.5 6.5 18 3 16Z'),
    path('M12 11.5L12 8'),
    pline(
      [
        [10.34, 14.48],
        [14, 21],
        [18.5, 19],
        [15.5, 13],
      ],
      [0, 0.8, 0.8, 0],
      p,
    ),
  ],
  'hot-pot': (p) => [
    path('M4 11.5L20 11.5L20 14C20 17 17.5 19.5 14.5 19.5L9.5 19.5C6.5 19.5 4 17 4 14Z'),
    pline(
      [
        [9.5, 11.5],
        [10.8, 5.5],
        [13.2, 5.5],
        [14.5, 11.5],
      ],
      [0, 0.8, 0.8, 0],
      p,
    ),
    path('M2.5 13.5L4 13.5'),
    path('M20 13.5L21.5 13.5'),
    path('M6 4.5L6 8'),
    path('M18 4.5L18 8'),
  ],
  'peking-duck': () => [
    path('M12.89 4.88L12.89 3.66C12.89 2.05 15.58 2.05 15.58 3.66'),
    path(
      'M6.63 8.13C7.97 7.68 8.42 6.79 9.14 5.63C10.21 4.19 12.89 4.19 13.79 5.89C14.5 7.33 13.34 8.31 13.34 9.47C13.61 11.26 18.26 12.87 18.26 16.18C18.26 19.13 15.58 20.21 12 20.21S5.74 19.13 5.74 16.18C5.74 13.05 10.21 11.71 10.66 9.47C10.84 8.76 10.39 8.13 9.76 8.31C8.87 9.03 7.53 9.47 6.63 8.13z',
    ),
    path('M15.13 12.7C16.03 14.94 14.24 17.17 9.76 16.72C10.66 14.49 12.45 13.15 15.13 12.7z'),
    path('M10.19 20.1L9.32 21.55M13.79 19.94L14.68 21.55'),
  ],
  'dim-sum-cart': (p) => [
    path('M7.5 6.5C8.5 3 17.5 3 18.5 6.5Z'),
    rect(7.5, 6.5, 11, 4, R(1, p, 2)),
    path('M3 5L4.5 5L4.5 14L21 14L21 12'),
    round(8.5, 18.5, 2, p),
    round(17.5, 18.5, 2, p),
    path('M9.5 10.5L9.5 14'),
    path('M16.5 10.5L16.5 14'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  dumpling: P(5, ['bounce'], pop(ALL, [12, 18.5], 0.1)),
  'bao-bun': P(4, ['bounce'], pop(ALL, [12, 19], 0.1)),
  wonton: P(4, ['bounce'], pop(ALL, [12, 21.5], 0.1)),
  mooncake: P(
    3,
    ['spin'],
    on([1, 2], [12, 12], wave(1, { n: 2, r: 10 })),
    on(0, [12, 12], pulse(1, { t: 0.2, w: 0.7, r: -5 })),
  ),
  'fortune-cookie': P(3, ['rattle'], rattle(ALL, [12, 12.39], 0.8)),
  'hot-pot': P(6, ['boil'], ...stagger([4, 5], { x: 0, y: -1.2 })),
  'peking-duck': P(4, ['sway'], swing(ALL, [12, 2.45], 5)),
  'dim-sum-cart': P(7, ['rattle'], rattle(ALL, [12, 12.19], 0.8)),
}
