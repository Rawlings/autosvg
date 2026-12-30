// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, pop, press, swing } from '../../poses/dsl.ts'
import { dot, path, type Recipe, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  't-bone-steak': 'food',
  'pork-chop': 'food',
  'lamb-chop': 'food',
  'ribeye-roll': 'food',
  'tomahawk-steak': 'food',
  'beef-shank': 'food',
  'chicken-leg': 'food',
}

export const recipes: Record<string, Recipe> = {
  't-bone-steak': () => [
    path(
      'M4 8C5.5 3.5 12 2.5 17 4.5C22 6.5 22 12 19.5 15C17 18 15 17 12.5 19.5C9.5 22.5 3.5 20 3 15.5C2.7 12.5 3 10.5 4 8Z',
    ),
    path('M8 7.5h8M12 7.5v10'),
  ],
  'pork-chop': (p) => [
    path(
      'M6 4.5C9 2.5 15 3 18 6C21.5 9.5 20.5 15 17 16.5C14 17.5 13 16 11.5 18C10 20.5 7 22 5 20.5C3 19 3.5 16 5 14.5C3 12 3 6.5 6 4.5Z',
    ),
    round(9, 16, 0.5, p),
    path('M8 7.5C11 6 15 7 16.5 10C17.5 12.5 15 13.5 12.5 12.5C9 11 8 10 8 7.5Z'),
  ],
  'lamb-chop': (p) => [
    path('M11.5 9.5C14 7 19 8 20.5 11.5C22 15.5 19 21 14.5 21C10 21 7.5 17 9 13.5Z'),
    path('M9 13.5L4.5 6.5'),
    path('M11.5 9.5L7 4.5'),
    path('M4.5 6.5C2.5 6 2.5 3 4.5 3.5C5 1.5 8 2.5 7 4.5'),
    round(15, 15, 3, p),
  ],
  'ribeye-roll': (p) => [
    path('M6.5 6L17 6C22 6 22 18 17 18L6.5 18'),
    path('M6.5 6C1.5 6 1.5 18 6.5 18S11.5 6 6.5 6Z'),
    round(6.5, 12, 1.5, p),
    path('M12 6C13.5 9.5 13.5 14.5 12 18'),
    path('M16 6C17.5 9.5 17.5 14.5 16 18'),
  ],
  'tomahawk-steak': () => [
    path('M13.5 9.5C17.5 7.5 21.5 11 21 15.5S17.5 21.5 13.5 21S7.5 17.5 8.5 14.5C9 13 10.5 13.5 11 12Z'),
    path('M11 12L5.5 6.5C4 7.5 2.5 5.5 4 4.5C3.5 3 6 2.5 6.5 4L13.5 9.5'),
    path('M12.5 17.5C11.5 14 16 11.5 17.5 14.5'),
  ],
  'beef-shank': (p) => [
    path('M3.5 11C4 6 8 3 13 3.5S21 8 20.5 13S16.5 21 11 20.5S3 16 3.5 11Z'),
    round(10.5, 11, 3.5, p),
    dot(10.5, 11),
    path('M13 8.5C14.5 7 15.5 7 16.5 7.5'),
    path('M13.19 13.24C15.5 14 16 16 16.5 16.5'),
    path('M8.56 13.91C7.5 15.5 8 16.5 7.5 17'),
  ],
  'chicken-leg': () => [
    path(
      'M12.5 3.5C17 2 21.5 6 20 11C19 14.5 15.5 16 12.5 15L8.5 17.5C9.5 20 7 21.5 6 19.5C3.5 20 3 16.5 5.5 16.5L8.5 11C7 8 8.5 4.5 12.5 3.5Z',
    ),
    path('M13.5 6.5C15.5 6 17 7.5 17 9.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  't-bone-steak': P(2, ['pop'], pop(ALL, [12.02, 12.16], 0.08)),
  'pork-chop': P(3, ['pop'], pop(ALL, [11.89, 12.2], 0.08)),
  'lamb-chop': P(5, ['swing'], swing(ALL, [11.95, 11.7], 8)),
  'ribeye-roll': P(5, ['press'], press(ALL, [11.75, 18], 0.9)),
  'tomahawk-steak': P(3, ['swing'], swing(ALL, [12.21, 12.09], 8)),
  'beef-shank': P(6, ['pop'], pop([1, 2], [10.5, 11], 0.15)),
  'chicken-leg': P(2, ['swing'], swing(ALL, [12.08, 11.8], 10)),
}
