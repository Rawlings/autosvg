// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, press, swing } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  portafilter: 'tools',
  'coffee-tamper': 'tools',
  'knock-box': 'tools',
  'milk-pitcher': 'tools',
  'pour-over-dripper': 'tools',
  'chemex-carafe': 'tools',
}

export const recipes: Record<string, Recipe> = {
  portafilter: (p) => [
    path('M2.5 5.5L13.5 5.5L13.5 9C13.5 12 11.5 14 8 14C4.5 14 2.5 12 2.5 9Z'),
    path('M13.5 8L15.5 8'),
    rect(15.5, 6, 6, 4, R(2, p, 2)),
    path('M6 13.8L5.5 18.5'),
    path('M10 13.8L10.5 18.5'),
  ],
  'coffee-tamper': (p) => [
    path(
      'M10 4.5C10 2.5 14 2.5 14 4.5C15.5 5.5 15.5 7.5 14 9.5C13 11 13 13 15 15L9 15C11 13 11 11 10 9.5C8.5 7.5 8.5 5.5 10 4.5Z',
    ),
    rect(4.5, 15, 15, 6, R(2, p, 3)),
  ],
  'knock-box': (p) => [
    poly(
      [
        [4, 9.5],
        [20, 9.5],
        [18.5, 21.5],
        [5.5, 21.5],
      ],
      [2, 2, 2, 2],
      p,
    ),
    path('M2.5 9.5L21.5 9.5'),
    path('M4.57 14L19.43 14'),
    poly(
      [
        [8.68, 4],
        [14.39, 2.15],
        [15.32, 5],
        [9.61, 6.85],
      ],
      [1, 1, 1, 1],
      p,
    ),
  ],
  'milk-pitcher': () => [
    path(
      'M3 3.5L16.5 3.5L15.5 6C15.5 8.5 17.5 10.5 17.5 15L17.5 19C17.5 20.3 16.5 21 15.5 21L7.5 21C6.5 21 5.5 20.3 5.5 19L5.5 15C5.5 10.5 7.5 8.5 7.5 6.5Z',
    ),
    path('M15.74 7.57C21.5 7 22 16.5 17.5 16.5'),
  ],
  'pour-over-dripper': (p) => [
    poly(
      [
        [4.5, 3],
        [18.5, 3],
        [14.5, 11],
        [8.5, 11],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M5.5 13L17.5 13'),
    path('M6.5 15.5L16.5 15.5L16 19C15.7 20.5 14.5 21.5 13 21.5L10 21.5C8.5 21.5 7.3 20.5 7 19Z'),
    path('M16.36 16.48C20 16 20 20 15.67 19.93'),
    path('M9 3L10.5 11'),
    path('M14 3L12.5 11'),
  ],
  'chemex-carafe': (p) => [
    path('M7 2.5L17 2.5L14 10L19 18.5C20 20.3 19 21.5 17 21.5L7 21.5C5 21.5 4 20.3 5 18.5L10 10Z'),
    rect(8.5, 9, 7, 3, R(1, p, 1.5)),
    dot(12, 10.5),
    path('M6.26 16.5L17.74 16.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  portafilter: P(5, ['swing'], swing(ALL, [12, 12], 10)),
  'coffee-tamper': P(2, ['press'], press(ALL, [12, 3], 1)),
  'knock-box': P(4, ['lift'], lift(3, [12, 4.5], 1)),
  'milk-pitcher': P(2, ['swing'], swing(ALL, [11.76, 21], 8)),
  'pour-over-dripper': P(6, ['lift'], lift([0, 1, 4, 5], [11.5, 13], 1)),
  'chemex-carafe': P(4, ['swing'], swing(ALL, [12, 21.5], 5)),
}
