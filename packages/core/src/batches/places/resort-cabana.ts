// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { P, type PoseSpec, swing } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'resort-cabana': 'places',
  'beach-lounger': 'places',
  'valet-stand': 'places',
}

export const recipes: Record<string, Recipe> = {
  'resort-cabana': (p) => [
    poly(
      [
        [3, 8.5],
        [12, 3],
        [21, 8.5],
      ],
      [1, 1, 1],
      p,
    ),
    path('M4.5 8.5L4.5 21'),
    path('M19.5 8.5L19.5 21'),
    path('M10 8.5C10 12.5 8 14.5 4.5 15'),
    path('M14 8.5C14 12.5 16 14.5 19.5 15'),
  ],
  'beach-lounger': (p) => [
    path('M11.5 8C11.5 5 13.5 3.5 16.5 3.5s5 1.5 5 4.5z'),
    path('M16.5 8L16.5 15.5'),
    pline(
      [
        [2.5, 9.5],
        [7.5, 15.5],
        [21.5, 15.5],
      ],
      [0, 2, 0],
      p,
    ),
    path('M8 15.5L6.5 20.5'),
    path('M18.5 15.5L20 20.5'),
  ],
  'valet-stand': (p) => [
    path('M4 8.5C4 5 7.6 3 12 3S20 5 20 8.5Z'),
    path('M12 8.5L12 11.5'),
    rect(6.5, 11.5, 11, 9.5, R(1.5, p, 4.75)),
    path('M10.5 18.5L10.5 14L12.2 14C14.2 14 14.2 16.8 12.2 16.8L10.5 16.8'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'resort-cabana': P(5, ['rattle'], swing(3, [10, 8.5], 5), swing(4, [14, 8.5], -5)),
  'beach-lounger': P(5, ['rattle'], swing([0, 1], [16.5, 15.5], 5)),
  'valet-stand': P(4, ['rattle'], swing([0, 1], [12, 11.5], 5)),
}
