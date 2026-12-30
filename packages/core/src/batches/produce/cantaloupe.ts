// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, pop, swing } from '../../poses/dsl.ts'
import { dot, path, poly, type Recipe, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  cantaloupe: 'produce',
  'passion-fruit': 'produce',
  kiwano: 'produce',
  cherimoya: 'produce',
  soursop: 'produce',
  breadfruit: 'produce',
}

export const recipes: Record<string, Recipe> = {
  cantaloupe: (p) => [
    round(12, 13, 8.5, p),
    path('M6 7C9 12 15 16 19.29 17.37'),
    path('M3.75 10.94C7 15 11 19 15 21'),
    path('M18 7C15 12 9 16 4.71 17.37'),
    path('M20.25 10.94C17 15 13 19 9 21'),
    path('M12 4.5L12 2L15 2'),
  ],
  'passion-fruit': (p) => [
    round(12, 12, 9.5, p),
    path('M12 5.5C16 5.5 18.5 8 18.5 12S16 18.5 12 18.5S5.5 16 5.5 12S8 5.5 12 5.5Z'),
    dot(10, 9.5),
    dot(14.5, 10),
    dot(9, 14),
    dot(12.5, 12.5),
    dot(14, 15.5),
  ],
  kiwano: () => [
    path('M12 5C16 5 18 8 18 12.5S16 20 12 20S6 17 6 12.5S8 5 12 5Z'),
    path(
      'M12 5L12 1.5M16 7L19 4.5M18 12.5L21.5 12.5M16.5 18L19 20.5M12 20L12 22.5M7.5 18L5 20.5M6 12.5L2.5 12.5M8 7L5 4.5',
    ),
    dot(10.5, 10),
    dot(14, 13),
    dot(10, 15.5),
  ],
  cherimoya: () => [
    path('M12 6C15 3.5 20.5 5.5 20.5 11.5C20.5 17 15.5 21.5 12 21.5S3.5 17 3.5 11.5C3.5 5.5 9 3.5 12 6Z'),
    path('M7 10C7.5 12 10.5 12 12 10C13.5 12 16.5 12 17 10'),
    path('M5 14C6 16 8.5 16 9.5 14C10.5 16 13.5 16 14.5 14C15.5 16 18 16 19 14'),
    path('M9.5 17.5C10 19 13 19.5 14.5 17.5'),
    path('M12 6C12 4 12 3 13.5 2'),
  ],
  soursop: () => [
    path('M8.5 5C11.5 3.5 15.5 4.5 18 8S21 17 17.5 19.5S8.5 20.5 6 16.5S5 7 8.5 5Z'),
    path(
      'M10.48 4.39L9.5 2M15 5.5L16.5 3M18.5 9.5L21 8.5M19.5 14.5L22 15M17 19L18.5 21.5M11 20.5L10 22.5M6 16.5L3.5 18M5 11L2.5 10',
    ),
    dot(9.5, 9.5),
    dot(14, 11),
    dot(10, 14.5),
    dot(14.5, 15.5),
  ],
  breadfruit: (p) => [
    round(12, 14, 8, p),
    poly(
      [
        [12, 10],
        [15.5, 12],
        [15.5, 16],
        [12, 18],
        [8.5, 16],
        [8.5, 12],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M12 10L12 6M15.5 12L18.4 9.2M15.5 16L18.5 18.5M12 18L12 22M8.5 16L5.5 18.5M8.5 12L5.5 9.5'),
    path('M12 6C13 2.5 16 1.5 18.5 3C18 5.5 15.5 6.5 12 6Z'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  cantaloupe: P(6, ['roll'], swing(ALL, [12, 11.75], 10)),
  'passion-fruit': P(7, ['roll'], swing(ALL, [12, 12], 10)),
  kiwano: P(5, ['bristle'], pop(ALL, [12, 12], 0.08)),
  cherimoya: P(5, ['bob'], swing(ALL, [12, 2], 8)),
  soursop: P(6, ['bob'], swing(ALL, [12.25, 2], 6)),
  breadfruit: P(4, ['bob'], swing(ALL, [12, 2.33], 6)),
}
