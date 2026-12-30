// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, rattle, swing } from '../../poses/dsl.ts'
import { path, poly, type Recipe, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'old-fashioned': 'drinks',
  'pina-colada': 'drinks',
  'spritz-glass': 'drinks',
}

export const recipes: Record<string, Recipe> = {
  'old-fashioned': (p) => [
    poly(
      [
        [4, 8],
        [18, 8],
        [17, 20.5],
        [5, 20.5],
      ],
      [2, 2, 2, 2],
      p,
    ),
    poly(
      [
        [6.49, 12.63],
        [11.87, 11.49],
        [13.01, 16.87],
        [7.63, 18.01],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M14 13.5C13 8.5 14 4.5 17 4C19.5 3.5 20.5 6 19 7C17.5 8 16.5 6 18 5'),
  ],
  'pina-colada': (p) => [
    path(
      'M4.5 9.5L15.5 9.5C15.5 11.5 14 12.5 14 14C14 15 15 16 14.5 17C13.5 19 6.5 19 5.5 17C5 16 6 15 6 14C6 12.5 4.5 11.5 4.5 9.5Z',
    ),
    path('M10 18.5L10 21.5'),
    path('M6 21.5L14 21.5'),
    poly(
      [
        [11, 9.5],
        [20.5, 5],
        [18.5, 12.5],
      ],
      [1, 1, 1],
      p,
    ),
    path('M8 9.5L5.5 3'),
  ],
  'spritz-glass': (p) => [
    path('M5.5 5L18.5 5C19.5 11 16.5 15 12 15S4.5 11 5.5 5Z'),
    path('M12 15L12 21'),
    path('M8 21L16 21'),
    round(9.5, 10.5, 3, p),
    path('M12.47 10.92L17 2.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'old-fashioned': P(3, ['rattle'], rattle(1, [9.75, 14.75], 0.9)),
  'pina-colada': P(5, ['swing'], swing(ALL, [12.24, 21.5], 6)),
  'spritz-glass': P(5, ['swing'], swing(ALL, [12, 21], 6)),
}
