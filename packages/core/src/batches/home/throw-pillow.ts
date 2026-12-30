// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, pop, swing } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'throw-pillow': 'home',
  'bolster-pillow': 'home',
  'throw-blanket': 'home',
  'area-rug': 'home',
  'runner-rug': 'home',
  tapestry: 'home',
  'wall-art': 'home',
  'poster-frame': 'home',
  'gallery-wall': 'home',
}

export const recipes: Record<string, Recipe> = {
  'throw-pillow': (p) => [
    path('M4 4C7 5.8 17 5.8 20 4C18.2 7 18.2 17 20 20C17 18.2 7 18.2 4 20C5.8 17 5.8 7 4 4Z'),
    poly(
      [
        [12, 8],
        [16, 12],
        [12, 16],
        [8, 12],
      ],
      [1, 1, 1, 1],
      p,
    ),
  ],
  'bolster-pillow': () => [
    path('M6 6.5L18 6.5C20 6.5 21.5 9 21.5 12S20 17.5 18 17.5L6 17.5C4 17.5 2.5 15 2.5 12S4 6.5 6 6.5Z'),
    path('M6 6.5C8 6.5 9.5 9 9.5 12S8 17.5 6 17.5'),
    dot(6, 12),
    path('M16.5 6.5C17.8 8 18.5 10 18.5 12S17.8 16 16.5 17.5'),
  ],
  'throw-blanket': (p) => [
    rect(4, 4, 16, 13, R(2, p, 6.5)),
    path('M4 9.5L15 9.5C16.5 9.5 17 10.5 17 11.5L17 17'),
    path('M6 17v4M10 17v4M14 17v4M18 17v4'),
  ],
  'area-rug': (p) => [
    rect(5.5, 5, 13, 14, R(1, p, 6.5)),
    poly(
      [
        [12, 8],
        [15.5, 12],
        [12, 16],
        [8.5, 12],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path(
      'M5.5 6L3 6M5.5 9L3 9M5.5 12L3 12M5.5 15L3 15M5.5 18L3 18M18.5 6L21 6M18.5 9L21 9M18.5 12L21 12M18.5 15L21 15M18.5 18L21 18',
    ),
  ],
  'runner-rug': (p) => [
    poly(
      [
        [8.5, 3],
        [15.5, 3],
        [19.5, 18.5],
        [4.5, 18.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
    poly(
      [
        [10.5, 6.5],
        [13.5, 6.5],
        [15.5, 15],
        [8.5, 15],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M6 18.5L6 21M10 18.5L10 21M14 18.5L14 21M18 18.5L18 21'),
  ],
  tapestry: (p) => [
    path('M3 4L21 4'),
    path('M5.5 4L5.5 17L12 21L18.5 17L18.5 4'),
    poly(
      [
        [12, 8],
        [15, 11.5],
        [12, 15],
        [9, 11.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
  ],
  'wall-art': (p) => [
    path('M8 8l4-5l4 5'),
    rect(3.5, 8, 17, 13, R(2, p, 6.5)),
    path('M3.5 18.5L9 13.5L13 17.5L16 14.5L20.5 19'),
    dot(16, 11.5),
  ],
  'poster-frame': (p) => [
    rect(4.5, 2.5, 15, 19, R(2, p, 7.5)),
    round(12, 9, 3, p),
    path('M8.5 15L15.5 15'),
    path('M10 18L14 18'),
  ],
  'gallery-wall': (p) => [
    rect(2.5, 3, 12, 10, R(1.5, p, 5)),
    rect(17, 3, 4.5, 10, R(1, p, 2.25)),
    rect(2.5, 15.5, 6.5, 5.5, R(1, p, 2.75)),
    rect(11.5, 15.5, 10, 5.5, R(1, p, 2.75)),
    path('M2.5 11L6 7.5L9 10.5L11 8.5L14.5 12'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'throw-pillow': P(2, ['squish'], pop(ALL, [12, 12], 0.08)),
  'bolster-pillow': P(4, ['roll'], swing(ALL, [12, 12], 8)),
  'throw-blanket': P(3, ['flutter'], swing(2, [12, 17], 8)),
  'area-rug': P(3, ['unroll'], pop(ALL, [12, 12], 0.08)),
  'runner-rug': P(3, ['unroll'], pop(ALL, [12, 3], 0.08)),
  tapestry: P(3, ['sway'], swing([1, 2], [12, 4], 5)),
  'wall-art': P(4, ['sway'], swing(ALL, [12, 3], 6)),
  'poster-frame': P(4, ['hang'], swing(ALL, [12, 2.5], 5)),
  'gallery-wall': P(5, ['pop'], pop([0, 2, 4], [8.5, 12], 0.08), pop([1, 3], [16.5, 12], 0.08)),
}
