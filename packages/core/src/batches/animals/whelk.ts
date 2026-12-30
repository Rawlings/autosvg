// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, pop, swing } from '../../poses/dsl.ts'
import { dot, path, poly, type Recipe, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  whelk: 'animals',
  periwinkle: 'animals',
  barnacle: 'animals',
  lionfish: 'animals',
  pufferfish: 'animals',
  marlin: 'animals',
  anglerfish: 'animals',
}

export const recipes: Record<string, Recipe> = {
  whelk: () => [
    path('M12 2.5L15 7C17.3 8 19 10 19 13C19 17 16.5 19 13 19.5L10 21.5L9 18.5C6.5 17.3 5 15.3 5 12.7C5 10 6.5 8 9 7Z'),
    path('M9 7C11 8.2 13 8.2 15 7'),
    path('M6.5 10.5C9.5 12.5 14.5 12.5 18.46 10.5'),
    path('M12.5 13.5C14.5 14 15 17 12.5 18C10.5 17 10.5 14.5 12.5 13.5Z'),
  ],
  periwinkle: () => [
    path(
      'M3.5 14.5C3.5 10 6.5 6.5 11 6C13.5 5.8 16 4.5 18 2.5C18 4.5 18.3 6 19 7C20.2 8.5 21 10.5 21 13C21 17.5 17.5 21 12.5 21S3.5 18.5 3.5 14.5Z',
    ),
    path('M10.04 20.79C7 18.5 7 13 11.5 12C15 11.5 17.5 14 16.5 16.5C15.7 18.5 12.5 18.5 12.5 16'),
    path('M11 6C12.5 9 16 10 19 9.5'),
  ],
  barnacle: (p) => [
    poly(
      [
        [2.5, 20],
        [6, 9.5],
        [7.5, 11],
        [9, 8],
        [10.5, 11],
        [12, 9.5],
        [15, 20],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    poly(
      [
        [15, 20],
        [16.5, 13],
        [17.5, 14.5],
        [18.5, 12.5],
        [19.5, 14],
        [20.2, 13],
        [21.5, 20],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M2.79 20L21.28 20'),
    path('M9 11L9 20'),
    path('M9 8.61C9 5 10.5 3.5 13 3'),
  ],
  lionfish: () => [
    path('M3 12.5C5 10 8 9 11 9S16 10.5 17 12L21 9.5L21 16.5L17 14C15.5 16 13.5 17 11 17C7.5 17 5 15 3 12.5Z'),
    path('M6.96 9.68L4 4.5'),
    path('M10 9L9.5 2.5M13.5 9.7L15.5 3M16.1 10.9L19.5 5'),
    path('M7.32 16.17L4.5 20.3M11 17L11 21.5M14.6 16.1L17 20.5'),
    dot(7, 12),
    path('M11.5 9C13 11.5 13 14.5 11.5 17'),
  ],
  pufferfish: (p) => [
    round(11, 12, 6.5, p),
    poly(
      [
        [17.5, 12],
        [21.5, 8.5],
        [21.5, 15.5],
      ],
      [1, 1, 1],
      p,
    ),
    path(
      'M11 5.5L11 3M15.6 7.4L17.4 5.6M6.4 7.4L4.6 5.6M4.5 12L2.5 12M6.4 16.6L4.6 18.4M11 18.5L11 21M15.6 16.6L17.4 18.4',
    ),
    dot(8, 10),
    path('M4.89 14L8 14'),
  ],
  marlin: () => [
    path(
      'M7.5 13C10 10.5 12 10 14 10.5C16 11 17.5 11.5 18 13L21.5 8.5C20.5 11.5 20.5 14.5 21.5 18L18 14C16.5 16 14.5 17 11.5 17S8 15.5 7.5 13Z',
    ),
    path('M2.5 10.5L7.5 13'),
    path('M9.93 11.08C11 7 12.5 4.5 15 4C14.2 6.5 15 9 16.37 11.27'),
    path('M11.5 17L14 20.5'),
    dot(10.5, 13.5),
  ],
  anglerfish: (p) => [
    path(
      'M10.5 15L3 11C4.5 7.5 8 6 11.5 6C16 6 18 8.5 19 12L21.5 9.5L21.5 18.5L19 16.5C18 20 15.5 21 11.5 21S4.5 19.5 3 18',
    ),
    path('M3 11L4.5 14L6 12.5L7.5 15.5L9 14L10.5 15L9 17L7.5 15.5L6 18.5L4.5 16.5L3 18Z'),
    path('M11.5 6C11.5 2.5 6.5 1.5 4.5 4'),
    round(4.5, 5.5, 1.5, p),
    dot(12.5, 10.5),
  ],
}

export const poses: Record<string, PoseSpec> = {
  whelk: P(4, ['rock'], swing(ALL, [12, 12], 8)),
  periwinkle: P(3, ['rock'], swing(ALL, [12.25, 21], 8)),
  barnacle: P(5, ['wave'], swing(4, [9, 8], 15)),
  lionfish: P(6, ['flare'], pop([1, 2, 3], [11.75, 12], 0.08)),
  pufferfish: P(5, ['puff'], pop(ALL, [12, 12], 0.08)),
  marlin: P(5, ['leap'], swing(ALL, [12, 12.25], 6)),
  anglerfish: P(5, ['lure'], swing([2, 3], [11.5, 6], 8)),
}
