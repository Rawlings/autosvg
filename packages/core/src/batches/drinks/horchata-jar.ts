// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, swing } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'horchata-jar': 'drinks',
  margarita: 'drinks',
  'tequila-bottle': 'drinks',
  'shot-glass': 'drinks',
  michelada: 'drinks',
}

export const recipes: Record<string, Recipe> = {
  'horchata-jar': (p) => [
    rect(5, 7, 12, 2.5, R(1, p, 1.25)),
    path('M6.5 9.5C4.5 11 3.5 13 3.5 15.5C3.5 19.5 6 21.5 11 21.5S18.5 19.5 18.5 15.5C18.5 13 17.5 11 15.5 9.5'),
    path('M14 16L20 2.5'),
    path('M3.7 13.5C6.2 12.5 8.2 14.5 11 13.5S15.5 12.5 18.3 13.5'),
  ],
  margarita: () => [
    path('M3 7L21 7C21 10 18 11 15.5 11.5C14 12 14 13.5 12 13.5S10 12 8.5 11.5C6 11 3 10 3 7Z'),
    path('M12 13.5L12 21'),
    path('M7.5 21L16.5 21'),
    path('M14.07 5.6C15.95 0.43 23.47 3.17 20.84 8.11'),
  ],
  'tequila-bottle': (p) => [
    rect(10, 2.5, 4, 3.5, R(1, p, 1.75)),
    path(
      'M10.5 5.89L10.5 8.5C10.5 10 6.5 10.5 6.5 13L6.5 19.5C6.5 20.7 7.3 21.5 8.5 21.5L15.5 21.5C16.7 21.5 17.5 20.7 17.5 19.5L17.5 13C17.5 10.5 13.5 10 13.5 8.5L13.5 5.89',
    ),
    path('M12 18.5L12 13.5'),
    path('M9.5 14C10 16.5 10.5 17.5 12 18.5C13.5 17.5 14 16.5 14.5 14'),
  ],
  'shot-glass': (p) => [
    poly(
      [
        [6, 4.5],
        [18, 4.5],
        [16, 19.5],
        [8, 19.5],
      ],
      [2, 2, 2, 2],
      p,
    ),
    path('M7 11.5L17 11.5'),
    path('M7.54 16L16.46 16'),
  ],
  michelada: () => [
    path('M5.5 7.5L16.5 7.5L15.7 19C15.6 20.2 14.8 21 13.7 21L8.3 21C7.2 21 6.4 20.2 6.3 19Z'),
    path('M16.29 10.5L17.5 10.5C21.5 10.5 21.5 17.5 17.5 17.5L15.81 17.5'),
    path('M7.5 7.5C7.5 2 15.5 2 15.5 7.5Z'),
    path('M11.5 7.5L11.5 3.3'),
    dot(4, 6),
    dot(17.5, 5.5),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'horchata-jar': P(4, ['bounce'], lift(2, [17, 16], 1)),
  margarita: P(4, ['sway'], swing(ALL, [12, 21], 5)),
  'tequila-bottle': P(4, ['sway'], swing(ALL, [12, 21.5], 5)),
  'shot-glass': P(3, ['bounce'], pop(ALL, [12, 19.5], 0.1)),
  michelada: P(6, ['bounce'], lift([2, 3], [11.5, 7.5], 1)),
}
