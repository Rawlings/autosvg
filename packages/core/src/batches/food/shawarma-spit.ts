// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'shawarma-spit': 'food',
  'shish-kebab': 'food',
  baklava: 'food',
  tabbouleh: 'food',
  'turkish-delight': 'food',
  manakish: 'food',
  shakshuka: 'food',
}

export const recipes: Record<string, Recipe> = {
  'shawarma-spit': () => [
    path('M12 2.5L12 4.5'),
    path('M6 4.5L18 4.5L14.5 17.5L9.5 17.5Z'),
    path('M7 8C10 9.5 14 9.5 17 8M8 12C10.5 13.2 13.5 13.2 16 12'),
    path('M12 17.5L12 19.5'),
    path('M6 21L18 21'),
  ],
  'shish-kebab': (p) => [
    path('M3 21L6.63 17.37'),
    poly(
      [
        [9, 11.26],
        [13.24, 15.5],
        [9, 19.74],
        [4.76, 15.5],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    round(12, 12, 3, p),
    poly(
      [
        [15, 5.26],
        [19.24, 9.5],
        [15, 13.74],
        [10.76, 9.5],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M16.87 7.13L21 3'),
  ],
  baklava: () => [
    path('M12 4L21.5 10.5L12 17L2.5 10.5Z'),
    path('M2.5 10.5L2.5 14L12 20.5L21.5 14L21.5 10.5'),
    path('M7 7.5L16.5 14'),
    path('M17 7.5L7.5 14'),
    dot(12, 7.5),
  ],
  tabbouleh: (p) => [
    path('M2.5 12.5L21.5 12.5C21 17 17 20.5 12 20.5S3 17 2.5 12.5Z'),
    path('M4.5 12.5C4.5 10 7 9 8.5 10.5C9 8 12.5 7.5 14 10C16 8 19.5 9.5 19.5 12.5'),
    path('M13 7C13 4.5 15 3 18 2.5C18 5.5 16 7.5 13 7Z'),
    round(6.5, 6, 2, p),
    dot(9, 15.5),
    dot(14, 16.5),
  ],
  'turkish-delight': (p) => [
    rect(3, 12, 8.5, 8.5, R(2, p, 4.25)),
    rect(12.5, 12, 8.5, 8.5, R(2, p, 4.25)),
    poly(
      [
        [6.71, 4.48],
        [15.02, 2.71],
        [16.79, 11.02],
        [8.48, 12.79],
      ],
      [2, 2, 2, 2],
      p,
    ),
    dot(6, 15),
    dot(8.5, 17.5),
    dot(16, 16),
  ],
  manakish: () => [
    path(
      'M12 2.5Q15 2 16.5 4Q19.5 4.5 20 7.5Q22 9.5 21.5 12Q22 15 20 16.5Q19.5 19.5 16.5 20Q14.5 22 12 21.5Q9 22 7.5 20Q4.5 19.5 4 16.5Q2 14.5 2.5 12Q2 9 4 7.5Q4.5 4.5 7.5 4Q9.5 2 12 2.5Z',
    ),
    path('M8 8L9.5 9.5'),
    path('M14 7.5L14 9.5'),
    path('M11 12L13 11.5'),
    path('M7.5 14.5L9 13'),
    path('M15.5 13L17 14'),
  ],
  shakshuka: (p) => [
    round(10, 12, 7.5, p),
    path('M17.5 12L21.5 12'),
    path('M7 8C9 6.5 12 7.5 11 9.8S8.4 12.3 6.8 11.3S6 8.8 7 8Z'),
    path('M10.5 13.5C12.5 12 15 13 14.5 15S12.2 17.5 11 17S9.2 14.7 10.5 13.5Z'),
    dot(8.5, 9.5),
    dot(12.5, 15),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'shawarma-spit': P(5, ['swing'], swing([1, 2], [12, 4.5], 4)),
  'shish-kebab': P(5, ['rattle'], rattle(ALL, [12, 12], 1)),
  baklava: P(5, ['pop'], pop(ALL, [12, 12.25], 0.08)),
  tabbouleh: P(6, ['bounce'], lift([2, 3], [11.25, 8], 1)),
  'turkish-delight': P(6, ['bounce'], lift(2, [11.75, 12.42], 1.2)),
  manakish: P(6, ['swing'], swing(ALL, [12, 12], 10)),
  shakshuka: P(6, ['rattle'], rattle(ALL, [21.5, 12], 0.8)),
}
