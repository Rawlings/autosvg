// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, swing } from '../../poses/dsl.ts'
import { dot, path, type Recipe, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'swiss-roll': 'food',
  'bundt-cake': 'food',
  'pound-cake': 'food',
  'cake-pop': 'food',
  'gingerbread-man': 'food',
  'sugar-cookie': 'food',
  'pie-slice': 'food',
  'hot-cross-bun': 'food',
}

export const recipes: Record<string, Recipe> = {
  'swiss-roll': (p) => [
    round(9, 12, 6, p),
    path('M9.5 12C9.5 10.8 11.3 10.8 11.3 12.3S9.9 14.4 8.7 14S7 12.5 7.3 11.3S8.8 9.2 10.3 9.5'),
    path('M9 6L17 6C19.5 6 21.5 8.7 21.5 12S19.5 18 17 18L9 18'),
  ],
  'bundt-cake': () => [
    path(
      'M3 18.5C3 13.5 3.5 9.5 5.5 7.5C6.3 6 8 5.5 9 6.5C10 4.7 14 4.7 15 6.5C16 5.5 17.7 6 18.5 7.5C20.5 9.5 21 13.5 21 18.5Z',
    ),
    path('M9 6.5C9 10 15 10 15 6.5'),
    path('M5.5 7.5C7.2 9.5 7.5 14 7 18.5'),
    path('M18.5 7.5C16.8 9.5 16.5 14 17 18.5'),
    path('M12 9.13L12 18.5'),
  ],
  'pound-cake': () => [
    path('M4 19.5L4 11.5C3 11 2.5 10.3 2.5 9C2.5 6.5 5.5 5 12 5S21.5 6.5 21.5 9C21.5 10.3 21 11 20 11.5L20 19.5Z'),
    path(
      'M4 11.5C5.5 11.5 5.5 14 7 14S8.5 11.5 10 11.5S11.5 15 13 15S14.5 11.5 16 11.5S17.5 14 18.5 14S19.5 11.5 20 11.5',
    ),
  ],
  'cake-pop': (p) => [
    round(12, 8.5, 6, p),
    path('M6 8.5C7.2 8.5 8 10.5 9.5 10.5S11 7.5 12.5 7.5S14 10.5 15.5 10.5S17 8.5 18 8.5'),
    path('M12 14.5L12 21.5'),
    path('M12 18.5C10.5 16.5 8 17 8.5 18.5S11 19.5 12 18.5C13 19.5 15 20 15.5 18.5S13.5 16.5 12 18.5Z'),
  ],
  'gingerbread-man': () => [
    path(
      'M12 2.5C14.2 2.5 15.8 4.1 15.8 6.2C15.8 7.4 15.3 8.4 14.5 9L19.5 9C22 9 22 13 19.5 13L16 13L18.5 18.5C19.5 20.8 16 22.5 14.7 20.3L12 16L9.3 20.3C8 22.5 4.5 20.8 5.5 18.5L8 13L4.5 13C2 13 2 9 4.5 9L9.5 9C8.7 8.4 8.2 7.4 8.2 6.2C8.2 4.1 9.8 2.5 12 2.5Z',
    ),
    dot(11, 5.5),
    dot(13, 5.5),
    dot(12, 11),
    dot(12, 13.5),
  ],
  'sugar-cookie': () => [
    path(
      'M20.2 12C22.4 12.9 20 18.7 17.8 17.8C18.7 20 12.9 22.4 12 20.2C11.1 22.4 5.3 20 6.2 17.8C4 18.7 1.6 12.9 3.8 12C1.6 11.1 4 5.3 6.2 6.2C5.3 4 11.1 1.6 12 3.8C12.9 1.6 18.7 4 17.8 6.2C20 5.3 22.4 11.1 20.2 12Z',
    ),
    path('M8 9.5L9.5 8.5'),
    path('M14 7.8L15 9.5'),
    path('M11 12.8L12.8 12.3'),
    path('M8 15L9 16.5'),
    path('M15 15.5L16.5 14.5'),
  ],
  'pie-slice': () => [
    path('M2.5 13L16 6.5C16.5 4.5 19.5 4 20.5 6C22 7 21.7 9.5 20.5 10.5L20.5 19.5L2.5 19.5Z'),
    path('M2.5 13L20.5 10.5'),
    path('M2.5 16.5C4 15 5.5 15 7 16.5S10 18 11.5 16.5S14.5 15 16 16.5S19 18 20.5 16.5'),
  ],
  'hot-cross-bun': () => [
    path('M3 15C3 9.5 7 5.5 12 5.5S21 9.5 21 15C21 17.2 19.5 18.5 17.5 18.5L6.5 18.5C4.5 18.5 3 17.2 3 15Z'),
    path('M9.5 5.86C10 10.5 10 14.5 9.5 18.5'),
    path('M14.5 5.86C14 10.5 14 14.5 14.5 18.5'),
    path('M3.3 12.5C8.5 10.5 15.5 10.5 20.7 12.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'swiss-roll': P(3, ['roll'], swing(1, [9, 12], 30)),
  'bundt-cake': P(5, ['rise'], pop(ALL, [12, 18.5], 0.1)),
  'pound-cake': P(2, ['slice'], pop(ALL, [12, 19.5], 0.1)),
  'cake-pop': P(4, ['twirl'], swing(ALL, [12, 21.5], 8)),
  'gingerbread-man': P(5, ['dance'], swing(ALL, [12, 11.91], 10)),
  'sugar-cookie': P(6, ['sparkle'], pop(ALL, [12, 12], 0.1)),
  'pie-slice': P(3, ['serve'], lift(ALL, [12.01, 12.11], 1)),
  'hot-cross-bun': P(4, ['rise'], pop(ALL, [12, 18.5], 0.1)),
}
