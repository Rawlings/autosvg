// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, press, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, poly, type Recipe, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  pinecone: 'science',
  acorn: 'science',
  bacteriophage: 'science',
  'bacillus-rods': 'science',
  'coccus-chain': 'science',
  spirillum: 'science',
  'algae-strand': 'science',
  plankton: 'science',
  krill: 'science',
}

export const recipes: Record<string, Recipe> = {
  pinecone: () => [
    path('M12 4.5C16.5 6 19 10 19 14.5C19 18.5 16 21.5 12 21.5S5 18.5 5 14.5C5 10 7.5 6 12 4.5Z'),
    path('M5.75 10.4L14.5 21M9.37 5.8L18.8 16.5'),
    path('M18.25 10.4L9.5 21M14.63 5.8L5.2 16.5'),
    path('M12 4.5L12 2.5'),
  ],
  acorn: () => [
    path('M4.5 10C4.5 6.5 7.5 4.5 12 4.5S19.5 6.5 19.5 10Z'),
    path('M6 10C6 16 8.5 19 12 21.5C15.5 19 18 16 18 10'),
    path('M12 4.5C12 3.6 12.6 2.9 14 2.5'),
  ],
  bacteriophage: (p) => [
    poly(
      [
        [12, 2.5],
        [16, 5],
        [16, 9.5],
        [12, 12],
        [8, 9.5],
        [8, 5],
      ],
      [1, 1, 1, 1, 1, 1],
      p,
    ),
    path('M12 11.82L12 18.35'),
    path('M9.82 18.35L14.18 18.35'),
    path('M9.82 18.35L7 16L4 21.5M14.18 18.35L17 16L20 21.5'),
    path('M10 15L14 15'),
  ],
  'bacillus-rods': (p) => [
    poly(
      [
        [4.68, 2.43],
        [14.65, 7.08],
        [12.32, 12.07],
        [2.35, 7.42],
      ],
      [2.5, 2.5, 2.5, 2.5],
      p,
    ),
    poly(
      [
        [9.42, 13.65],
        [18.43, 7.34],
        [21.58, 11.85],
        [12.57, 18.16],
      ],
      [2.5, 2.5, 2.5, 2.5],
      p,
    ),
    poly(
      [
        [4.44, 14.26],
        [15.33, 15.79],
        [14.56, 21.24],
        [3.67, 19.71],
      ],
      [2.5, 2.5, 2.5, 2.5],
      p,
    ),
  ],
  'coccus-chain': (p) => [
    round(5.5, 19, 2.5, p),
    round(8.5, 14.5, 2.5, p),
    round(13.5, 13, 2.5, p),
    round(17.5, 10, 2.5, p),
    round(19, 5.5, 2.5, p),
  ],
  spirillum: () => [
    path(
      'M5.72 13.8C6.22 10.86 7.77 9.96 10.66 10.95S15.27 10.94 15.16 8.35C15.22 5.66 18.55 5.82 18.48 8.51C18.24 14.08 14.77 16.08 10.52 14.72C9.11 14.27 8.24 14.77 7.93 16.22C7.63 18.7 5 16.76 5.72 13.8Z',
    ),
    path('M5.6 15C4 15.5 4.2 17.2 3 17.8M18.5 9C20 8.5 19.8 6.8 21 6.2'),
  ],
  'algae-strand': () => [
    path('M9 21C6 17 11 14.5 9 10.5C7.5 7.5 9 4.5 12 3C13.5 6 10.5 7.5 12 10.5C14 14.5 10 17 12 21Z'),
    path('M16 21C14.5 18.5 18 17.5 17 15C16.4 13.5 17.2 12 19 11C19.8 12.5 18.4 13.5 19 15C20 17.5 18.2 19 18.5 21'),
    path('M3.5 21L20.5 21'),
  ],
  plankton: (p) => [
    path('M8 8.5C8 3 16 3 16 8.5C16 12.5 14 15.5 12 15.5S8 12.5 8 8.5Z'),
    path('M9.81 4.98C8 3 5 2.5 2.5 4.5M14.19 4.98C15.99 2.98 19 2.5 21.5 4.5'),
    path('M12 15.5C12 18 11 19.5 9 21M12 15.5C12 18 13 19.5 15 21'),
    round(12, 8.5, 1.5, p),
  ],
  krill: () => [
    path('M5 11C7 6.5 13.5 6 17.5 9C20.5 11.3 20.7 14.5 19 17.5'),
    path('M5 11C7.5 12 9.5 14 12 14.7C14.5 15.5 16.5 15.5 19 17'),
    path('M19 17L21.5 18.5M19 17L18.5 20.5'),
    dot(8.5, 10.5),
    path('M9 13.2L7.5 17.2M12 14.7L11.2 18.7M14.94 15.45L14.44 18.95'),
    path('M5 11C3.5 9 3 6.5 3 3.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  pinecone: P(4, ['sway'], swing(ALL, [12, 2.5], 8)),
  acorn: P(3, ['wobble'], swing(ALL, [12, 21.5], 8)),
  bacteriophage: P(5, ['land'], press(ALL, [12, 21.5], 1)),
  'bacillus-rods': P(3, ['jiggle'], rattle(ALL, [11.89, 12.08], 1)),
  'coccus-chain': P(5, ['wriggle'], rattle(ALL, [12.25, 12.25], 1)),
  spirillum: P(2, ['corkscrew'], rattle(ALL, [12, 12], 1)),
  'algae-strand': P(3, ['sway'], swing([0, 1], [12, 21], 6)),
  plankton: P(4, ['drift'], lift(ALL, [12, 12.11], 1)),
  krill: P(6, ['swim'], swing(ALL, [12.25, 12], 6)),
}
