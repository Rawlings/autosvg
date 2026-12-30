// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, flicker, lift, P, type PoseSpec, pop } from '../../poses/dsl.ts'
import { dot, path, type Recipe, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'salmon-steak': 'food',
  'fish-fillet': 'food',
  'smoked-fish': 'food',
  'caviar-tin': 'food',
  'roe-sushi': 'food',
  'calamari-ring': 'food',
}

export const recipes: Record<string, Recipe> = {
  'salmon-steak': (p) => [
    path(
      'M12 3.5C17 3.5 21 7 21 12.5C21 17.5 18 21 16 20.5S13.5 15 12 14.5C10.5 15 10 20 8 20.5S3 17.5 3 12.5C3 7 7 3.5 12 3.5Z',
    ),
    round(12, 10, 1.5, p),
    path('M10.9 9L7.5 7'),
    path('M13.1 9L16.5 7'),
    path('M10.9 11.1L7 13'),
    path('M13.1 11.1L17 13'),
  ],
  'fish-fillet': () => [
    path('M2.5 11L10 5C14 4.5 18.5 6 21.5 9L14.5 15C10 15 5.5 13.5 2.5 11Z'),
    path('M2.5 11L2.5 14.5C5.5 17 10 18.5 14.5 18.5L21.5 12.5L21.5 9'),
    path('M14.5 15L14.5 18.5'),
    path('M8.41 6.27C11.5 8 11.5 11 10.5 13.5M13 6.5C15.5 7.5 15.5 10.5 14.5 12.5'),
  ],
  'smoked-fish': () => [
    path('M12 6.5C9 8.5 8 11 8 14.5S10 21.5 12 21.5S16 18 16 14.5S15 8.5 12 6.5Z'),
    path('M12 6.5L8.5 2.5C10.5 3.5 13.5 3.5 15.5 2.5Z'),
    dot(12, 18),
    path('M8 14.5C10.5 16 13.5 16 16 14.5'),
    path('M4 19C2.5 17 5.5 16 4 13.5S4 10 4 9'),
    path('M20 19C18.5 17 21.5 16 20 13.5S20 10 20 9'),
  ],
  'caviar-tin': () => [
    path('M3 13C3 8 21 8 21 13C21 18 3 18 3 13Z'),
    path('M3 13v3c0 6 18 6 18 0v-3'),
    path('M10 13L17.5 5.5C18.5 3.5 21 3 21 3S20.5 5.5 18.5 6.5'),
    dot(7.5, 13),
    dot(10.5, 14.5),
    dot(14, 13.5),
  ],
  'roe-sushi': (p) => [
    path('M4 11C4 14.5 20 14.5 20 11L20 17C20 20.5 4 20.5 4 17Z'),
    round(8.5, 11, 2.5, p),
    round(15.5, 11, 2.5, p),
    round(12, 7, 2.5, p),
  ],
  'calamari-ring': (p) => [
    round(9, 9, 6, p),
    round(9, 9, 2.5, p),
    path('M14.85 10.33A5.5 5.5 0 1 1 10.33 14.85'),
    round(16, 16, 1.5, p),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'salmon-steak': P(6, ['pop'], pop(ALL, [12, 12.02], 0.08)),
  'fish-fillet': P(4, ['pop'], pop(ALL, [12, 11.7], 0.08)),
  'smoked-fish': P(6, ['flicker'], flicker(3, [12, 15.63]), flicker(4, [3.88, 19])),
  'caviar-tin': P(6, ['lift'], lift(2, [15.5, 8], 1)),
  'roe-sushi': P(4, ['pop'], pop([1, 2, 3], [12, 13.5], 0.15)),
  'calamari-ring': P(4, ['pop'], pop(ALL, [12.13, 12.13], 0.08)),
}
