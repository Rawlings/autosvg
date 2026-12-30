// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, swing } from '../../poses/dsl.ts'
import { dot, path, pline, type Recipe, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'blood-orange': 'produce',
  pomelo: 'produce',
  citron: 'produce',
  honeydew: 'produce',
  guava: 'produce',
  plantain: 'produce',
  'acai-berry': 'produce',
  loquat: 'produce',
  'rowan-berry': 'produce',
  rutabaga: 'produce',
  horseradish: 'produce',
  chive: 'produce',
  romanesco: 'produce',
  'baby-corn': 'produce',
}

export const recipes: Record<string, Recipe> = {
  'blood-orange': (p) => [
    round(10, 13.5, 7.5, p),
    path('M10 6C10 3.5 12.5 2.5 15 3C14.7 5.5 12.5 6.5 10 6Z'),
    path('M10 9.5L10 17.5'),
    path('M6.5 11.5L13.5 15.5'),
    path('M13.5 11.5L6.5 15.5'),
    path('M19.5 13.5C20.7 15.2 21.5 16.5 21.5 17.5C21.5 20.2 17.5 20.2 17.5 17.5C17.5 16.5 18.3 15.2 19.5 13.5Z'),
  ],
  pomelo: (p) => [
    path(
      'M12 3.5C13.5 3.5 14 4.5 14.5 5.5C18.5 7 21 10 21 14C21 18.5 17 21 12 21S3 18.5 3 14C3 10 5.5 7 9.5 5.5C10 4.5 10.5 3.5 12 3.5Z',
    ),
    round(12, 13.5, 4.5, p),
    path('M12 9L12 18'),
    path('M7.5 13.5L16.5 13.5'),
  ],
  citron: () => [
    path(
      'M3 21C3.5 19.5 4 19.5 4 18C3.5 14 5 10 8.5 7.5S15.5 4.5 18 6C20.5 8 20.5 12 18 15.5S11.5 20.5 7.5 20C6 20 5.5 20.5 3 21Z',
    ),
    path('M18 6C18 4.5 19 3.5 21 3.5C21 5.5 20 6 18 6Z'),
    dot(9, 13),
    dot(12.5, 11),
    dot(12, 15.5),
  ],
  honeydew: () => [
    path('M3 6.5L21 6.5C21 13 17 17.5 12 17.5S3 13 3 6.5Z'),
    path('M5.5 6.5C5.5 11.5 8.5 15 12 15S18.5 11.5 18.5 6.5'),
    dot(9.5, 9),
    dot(12, 11),
    dot(14.5, 9),
  ],
  guava: (p) => [
    round(10.5, 13, 8, p),
    round(10.5, 13, 4.5, p),
    dot(9, 11.5),
    dot(12.5, 12),
    dot(10.5, 15),
    path('M16 7C16 4.5 18 2.5 21 2.5C21 5 19 7 16 7Z'),
  ],
  plantain: () => [
    path(
      'M18 2.5L20.5 3.5C20 5 20 5.5 20.5 7C22.5 15 16.5 21 9 21.5C7 21.7 4.5 21 3 19.5C3 18 3.5 17.5 4.5 17.5C11 18 16 13 17 6.5C17.3 5 18 4 18 2.5Z',
    ),
    path('M19.5 9C18 14 13 18 8 18.5'),
  ],
  'acai-berry': (p) => [
    round(6.5, 14, 3, p),
    round(12, 17.5, 3, p),
    round(17.5, 14, 3, p),
    path('M12 3C11.5 7 9 10 6.5 11'),
    path('M12 3L12 14.5'),
    path('M12 3C12.5 7 15 10 17.5 11'),
  ],
  loquat: () => [
    path('M7.5 10C10.5 10 12 13 12 16S10.5 21.5 7.5 21.5S3 19 3 16S4.5 10 7.5 10Z'),
    path('M16.5 10.5C19.5 10.5 21 13.5 21 16.5S19.5 21.5 16.5 21.5S12 19.5 12 16.5S13.5 10.5 16.5 10.5Z'),
    path('M7.5 10C8 8 10 7 12 7S16 8.5 16.5 10.5'),
    path('M12 7C11 4 14 2.5 19 3.5C17 7 14.5 8 12 7Z'),
  ],
  'rowan-berry': (p) => [
    round(7, 15, 2.5, p),
    round(12, 13.5, 2.5, p),
    round(17, 15, 2.5, p),
    round(9.5, 19, 2.5, p),
    round(14.5, 19, 2.5, p),
    path('M12 11L12 7C12 4.5 10 3 7 3'),
    path('M12 7C13.5 4 16 3 19 3.5C18 6.5 15.5 7.5 12 7Z'),
  ],
  rutabaga: () => [
    path('M12 8.5C17 8.5 20 11 20 14C20 17.5 15.5 19 12 19.5C8.5 19 4 17.5 4 14C4 11 7 8.5 12 8.5Z'),
    path('M12 19.5L12 21.5'),
    path('M4.5 12C8.5 14 15.5 14 19.5 12'),
    path('M12 8.5C11 5 9 3 6 2.5C6 6 8 8 12 8.5Z'),
    path('M12 8.5C13 5 15 3 18 2.5C18 6 16 8 12 8.5Z'),
  ],
  horseradish: () => [
    path(
      'M12.5 8C15 7.5 17 10 16 12C14 13 14 14.5 12.5 15.5S11 15.5 9.5 17.5S5.5 20.5 3.5 21.5C2.5 20.5 4.5 19.5 5.5 17.5S5.5 15 7 13S10 12 10.5 10.5S10.5 8.5 12.5 8Z',
    ),
    path('M6.67 13.48L5 13'),
    path('M11.37 16.02L13 19'),
    path('M14 8C13 5 14.5 3 17.5 2.5C18 5.5 17 7.5 14 8Z'),
    path('M14.5 8.5C17 7 19.5 7.5 20.5 9.5C18.5 11.5 16 11 14.5 8.5Z'),
  ],
  chive: (p) => [
    pline(
      [
        [6.5, 21.5],
        [8, 13.5],
        [4.5, 3],
      ],
      [0, 1, 0],
      p,
    ),
    pline(
      [
        [9.5, 21.5],
        [10.5, 13.5],
        [10, 2.5],
      ],
      [0, 1, 0],
      p,
    ),
    pline(
      [
        [13, 21.5],
        [13, 13.5],
        [16, 4],
      ],
      [0, 1, 0],
      p,
    ),
    pline(
      [
        [16.5, 21.5],
        [15, 13.5],
        [19.5, 7.5],
      ],
      [0, 1, 0],
      p,
    ),
    path('M7.4 16.5L17 16.5'),
  ],
  romanesco: () => [
    path(
      'M12 2.5C13 2.5 14 4 14 5C15.5 5 16.5 6.5 16 8C17.5 8.5 18.5 10 17.5 11.5C19 12 19.5 13.5 18.5 15L5.5 15C4.5 13.5 5 12 6.5 11.5C5.5 10 6.5 8.5 8 8C7.5 6.5 8.5 5 10 5C10 4 11 2.5 12 2.5Z',
    ),
    path('M3 13C3 18 7 21.5 12 21.5S21 18 21 13C17 13 14 15 12 18C10 15 7 13 3 13Z'),
    dot(12, 7.5),
    dot(10, 11),
    dot(14, 11),
  ],
  'baby-corn': () => [
    path('M12 2.5C14.5 4.5 15.5 7.5 15.5 11.5S14.5 18.5 12 18.5S8.5 15.5 8.5 11.5S9.5 4.5 12 2.5Z'),
    path('M8.72 8.5C11 10 13 10 15.28 8.5'),
    path('M8.5 12.5C11 14 13 14 15.5 12.5'),
    path('M12 18.5C8 18.5 5.5 16 5 11C9 11.5 11.5 14 12 18.5Z'),
    path('M12 18.5C16 18.5 18.5 16 19 11C15 11.5 12.5 14 12 18.5Z'),
    path('M12 18.5L12 21.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'blood-orange': P(6, ['bounce'], lift(ALL, [12, 21], 1)),
  pomelo: P(4, ['wobble'], swing(ALL, [12, 21], 5)),
  citron: P(5, ['wobble'], swing(ALL, [12, 12.25], 6)),
  honeydew: P(5, ['wobble'], swing(ALL, [12, 17.5], 6)),
  guava: P(6, ['bounce'], lift(ALL, [11.75, 21], 1)),
  plantain: P(2, ['wobble'], swing(ALL, [11.94, 12.02], 6)),
  'acai-berry': P(6, ['swing'], swing(ALL, [12, 3], 6)),
  loquat: P(4, ['swing'], swing(ALL, [12, 3.19], 6)),
  'rowan-berry': P(7, ['swing'], swing(ALL, [12, 3], 6)),
  rutabaga: P(5, ['swing'], swing(ALL, [12, 21.5], 5)),
  horseradish: P(5, ['swing'], swing(ALL, [3.23, 21.5], 5)),
  chive: P(5, ['swing'], swing(ALL, [12, 21.5], 5)),
  romanesco: P(5, ['wobble'], swing(ALL, [12, 21.5], 5)),
  'baby-corn': P(6, ['swing'], swing(ALL, [12, 21.5], 5)),
}
