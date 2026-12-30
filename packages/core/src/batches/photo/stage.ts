// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, pop, rattle, swing } from '../../poses/dsl.ts'
import { path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  stage: 'photo',
  proscenium: 'photo',
  'theater-curtain': 'photo',
  'stage-spotlight': 'photo',
  'par-can': 'photo',
  'moving-head-light': 'photo',
  'lighting-truss': 'photo',
  'lighting-console': 'photo',
  'follow-spot': 'photo',
  footlight: 'photo',
}

export const recipes: Record<string, Recipe> = {
  stage: (p) => [
    path('M3 3H21V6C19.5 8 17.5 8 16.5 6C15.5 8 13 8 12 6C11 8 8.5 8 7.5 6C6.5 8 4.5 8 3 6z'),
    path('M5 7.5L5 15'),
    path('M19 7.5L19 15'),
    poly(
      [
        [5, 15],
        [19, 15],
        [21.5, 18.5],
        [2.5, 18.5],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    rect(2.5, 18.5, 19, 3, R(0.5, p, 1.5)),
  ],
  proscenium: (p) => [
    rect(2.5, 3, 19, 18, R(2, p, 9)),
    path('M5.5 21V12C5.5 8.5 8 6.5 12 6.5S18.5 8.5 18.5 12V21'),
    path('M12 6.5C12 11.5 9.5 14.5 5.5 15.5M12 6.5C12 11.5 14.5 14.5 18.5 15.5'),
  ],
  'theater-curtain': () => [
    path('M2.5 3.5L21.5 3.5'),
    path('M4 3.5V21H9.5C7.5 18 7 16 7.5 13.5C10.5 12 12 8.5 12 3.5'),
    path('M20 3.5V21H14.5C16.5 18 17 16 16.5 13.5C13.5 12 12 8.5 12 3.5'),
    path('M4 13.5L7.5 13.5'),
    path('M16.5 13.5L20 13.5'),
  ],
  'stage-spotlight': (p) => [
    path('M8 2.5L8 6'),
    poly(
      [
        [4.5, 8],
        [9.5, 5],
        [16, 12.5],
        [8, 17.5],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M12.5 19L14 21M17 16L19.5 17.5M16 19.5L17.5 21.5'),
  ],
  'par-can': (p) => [
    round(12, 14.5, 6.5, p),
    round(12, 14.5, 3, p),
    path('M2.5 14.5L2.5 8.5C2.5 7 3.5 6 5 6L19 6C20.5 6 21.5 7 21.5 8.5L21.5 14.5'),
    path('M12 3.5L12 6'),
    path('M2.5 14.5L5.5 14.5'),
    path('M18.5 14.5L21.5 14.5'),
  ],
  'moving-head-light': (p) => [
    rect(4.5, 17.5, 15, 4, R(1.5, p, 2)),
    path('M5.5 17.5V10.5H7.5M18.5 17.5V10.5H16.5'),
    poly(
      [
        [12.29, 2],
        [19.21, 6],
        [13.21, 16.4],
        [6.29, 12.4],
      ],
      [3, 3, 3, 3],
      p,
    ),
    path('M10.54 5.04L17.46 9.04'),
  ],
  'lighting-truss': (p) => [
    rect(2.5, 3, 19, 5, R(0.5, p, 2.5)),
    path('M2.65 7.85L6.5 3L10.5 8L14.5 3L18.5 8L21.5 4'),
    poly(
      [
        [5.5, 12],
        [8.5, 12],
        [10, 17],
        [4, 17],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    poly(
      [
        [15.5, 12],
        [18.5, 12],
        [20, 17],
        [14, 17],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M7 8V12M17 8V12M7 20V21.5M17 20V21.5'),
  ],
  'lighting-console': (p) => [
    rect(6.5, 2.5, 11, 6.5, R(1, p, 3.25)),
    poly(
      [
        [4.5, 12],
        [19.5, 12],
        [21.5, 21],
        [2.5, 21],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M8 14.5L7.5 18.5'),
    path('M12 14.5L12 18.5'),
    path('M16 14.5L16.5 18.5'),
    path('M12 9L12 12'),
  ],
  'follow-spot': (p) => [
    poly(
      [
        [5.4, 3.16],
        [17.76, 7.18],
        [15.6, 13.84],
        [3.24, 9.82],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    poly(
      [
        [16.98, 7.98],
        [20.78, 9.21],
        [18, 17.77],
        [14.2, 16.54],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M9.5 11.87L9.5 16'),
    path('M9.5 16L6 20.5M9.5 16L13 20.5M9.5 16L9.5 20.5'),
  ],
  footlight: () => [
    path('M3 18.5L21 18.5'),
    path('M3 18.5C3 15.5 4.8 13.5 7 13.5S11 15.5 11 18.5M13 18.5C13 15.5 14.8 13.5 17 13.5S21 15.5 21 18.5'),
    path('M7 10L7 6M4 10.5L2.8 8M10 10.5L11.2 8'),
    path('M17 10L17 6M14 10.5L12.8 8M20 10.5L21.2 8'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  stage: P(5, ['glow'], pop(0, [12, 3], 0.06)),
  proscenium: P(3, ['open'], pop(2, [12, 6.5], 0.08)),
  'theater-curtain': P(5, ['open'], swing([1, 3], [4, 3.5], 4), swing([2, 4], [20, 3.5], -4)),
  'stage-spotlight': P(3, ['glow'], pop(2, [12, 15], 0.12)),
  'par-can': P(6, ['swing'], swing(ALL, [12, 3.5], 6)),
  'moving-head-light': P(4, ['pan'], swing([2, 3], [12, 10.5], 20)),
  'lighting-truss': P(5, ['glow'], swing(2, [7, 8], 8), swing(3, [17, 8], -8)),
  'lighting-console': P(6, ['slide'], rattle([2, 3, 4], [12, 16.5], 0.8)),
  'follow-spot': P(4, ['pan'], swing([0, 1], [9.5, 12], 8)),
  footlight: P(4, ['glow'], pop(2, [7, 10.5], 0.1), pop(3, [17, 10.5], 0.1)),
}
