// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, swing } from '../../poses/dsl.ts'
import { dot, path, pline, type Recipe } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  cormorant: 'animals',
  heron: 'animals',
  'crane-bird': 'animals',
  ibis: 'animals',
  spoonbill: 'animals',
  seagull: 'animals',
  kingfisher: 'animals',
  hummingbird: 'animals',
}

export const recipes: Record<string, Recipe> = {
  cormorant: () => [
    path(
      'M12 18C9.5 18 9.5 14.5 10 12C10.5 9.5 11 9 11 6.5C11 4.5 12.2 3 14 3C15.5 3 16.5 4 19 4.5C17.5 6 15.5 5.5 14 6C13.5 8 13.5 9 14 11C14.8 14.5 14.5 18 12 18z',
    ),
    path('M10.3 11C8.5 8 6 6.5 2.5 7C3 9.5 4 11 5.5 11.5C5.5 13.5 7.5 15 9.74 14.5'),
    path('M13.9 11C15.5 8.5 18.5 7.5 21.5 8C21 10.5 20 12 18.5 12.5C18.5 14.5 16.5 15.5 14.3 14.8'),
    path('M12 18L12 21'),
    path('M8 21L16 21'),
  ],
  heron: (p) => [
    path('M9.5 13C12 10.5 16.5 11 18 13C19 14.5 20 16 21.5 17.5C17 17.5 11 17 9.5 13z'),
    path('M9.5 13C8 11 8.5 9.5 10 8C11.5 6.5 11.5 3 8.8 3C7.5 3 6.8 3.8 6.5 4.8L2.5 7'),
    pline(
      [
        [14, 16.67],
        [14, 21.5],
        [11.5, 21.5],
      ],
      [0, 1, 0],
      p,
    ),
    path('M9.5 3.1C12 2.5 13.5 3.5 14.5 5.5'),
    dot(9.5, 5.5),
  ],
  'crane-bird': () => [
    path('M9 13C11 11.5 15 11.5 17 13C18.3 14 20 14 21.5 14C18.5 16.5 12 16.5 9 13z'),
    path('M9 13C7.5 11 6.5 8.5 6.5 5.5C6.5 4 5.8 3.5 5 3.5C4 3.5 3.5 4.5 2.5 6.5'),
    path('M11.02 12.1C11 7 14.5 3.5 20.5 3C20.5 7.5 18 11 14 12'),
    path('M13.03 15.4L17 21'),
    path('M11.16 14.69L13.5 21'),
  ],
  ibis: (p) => [
    path('M10 12C13 9.5 17.5 11.6 19 14L21.5 18C17 18 12 17.5 10 12z'),
    path('M10 12C9 10 9 8 10 7C11.5 5.5 11 3 8.5 3C5 3 3 7 3 12.5'),
    pline(
      [
        [13.5, 16.39],
        [13.5, 21.5],
        [11, 21.5],
      ],
      [0, 1, 0],
      p,
    ),
    dot(8, 5.5),
  ],
  spoonbill: (p) => [
    path('M11 12C14 9.5 17.5 11.6 19 14L21.5 18C17 18 13 17.5 11 12z'),
    path(
      'M11 12C9.5 10 10 8 11 6.5C12 5 11.5 3 9.5 3C8 3 7 4 6.5 5.5C6 7.5 6.5 9.5 5 11.5C3.5 13.5 2 14 3 15.5C4.5 17.5 7.5 14.5 6.5 12',
    ),
    pline(
      [
        [15, 17],
        [15, 21.5],
        [12.5, 21.5],
      ],
      [0, 1, 0],
      p,
    ),
    dot(9, 6),
  ],
  seagull: () => [
    path(
      'M2.5 8C5.5 3 9.5 3.5 12 8.5C14.5 3.5 18.5 3 21.5 8C18.5 6.5 15.5 7.5 14 11C13 13 11 13 10 11C8.5 7.5 5.5 6.5 2.5 8Z',
    ),
    path('M3 18.5C4.5 17 6 17 7.5 18.5C9 20 10.5 20 12 18.5C13.5 17 15 17 16.5 18.5C18 20 19.5 20 21 18.5'),
  ],
  kingfisher: () => [
    path(
      'M10.5 7C11 5 12.5 4 14 4C16.5 4 18 6 18 8.5C18 11 19.5 13 18.5 16L21.5 20.5L16.5 18C12.5 19 9.5 16 10.5 10.5L3 8Z',
    ),
    dot(14, 7.5),
    path('M18 9C16.5 12 15 13.5 12.5 14'),
    path('M4.5 18L16.5 18'),
  ],
  hummingbird: () => [
    path(
      'M9 9C9.8 7.5 11 7 12.5 7.5C14.5 8.2 15 10.5 15 13C15 15.5 16.5 18 18 21C15 19 14.2 17.2 13 16.5C11 15.3 7.4 12 9 9z',
    ),
    path('M9 9L2.5 6.5'),
    path('M14.5 9.5C15 6.5 17.5 3.5 21.5 3C21 7.5 19 10.5 15 12'),
    dot(11.5, 10),
  ],
}

export const poses: Record<string, PoseSpec> = {
  cormorant: P(5, ['flap'], swing(1, [10, 12], -8), swing(2, [14, 12], 8)),
  heron: P(5, ['peck'], swing([1, 3, 4], [9.5, 13], -10)),
  'crane-bird': P(5, ['flap'], swing(2, [12.5, 12], 10)),
  ibis: P(4, ['peck'], swing([1, 3], [10, 12], -10)),
  spoonbill: P(4, ['peck'], swing([1, 3], [11, 12], -8)),
  seagull: P(2, ['soar'], lift(0, [12, 8.5], 1.5)),
  kingfisher: P(4, ['dip'], swing(ALL, [13.5, 18], -6)),
  hummingbird: P(4, ['flap'], swing(2, [14.5, 11], 14)),
}
