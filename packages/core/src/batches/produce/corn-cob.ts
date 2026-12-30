// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, pop, rattle, swing } from '../../poses/dsl.ts'
import { path, poly, type Recipe } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'corn-cob': 'produce',
  'squash-blossom': 'produce',
  'microgreen-tray': 'produce',
  'wheat-grass': 'produce',
}

export const recipes: Record<string, Recipe> = {
  'corn-cob': () => [
    path(
      'M5.49 17.46C3.56 15.17 3.75 13.05 5.6 12.15C4.89 10.53 6.8 8.92 8.02 9.59C7.57 8.28 9.49 6.67 10.7 7.34C10.25 6.03 12.29 4.57 13.64 5.4C15.17 4.11 17.99 4.36 19.28 5.89C20.56 7.43 20.32 10.24 18.78 11.53C19.37 13 17.58 14.76 16.36 14.09C16.81 15.4 14.9 17.01 13.68 16.33C14.13 17.65 12.22 19.26 10.74 18.28C9.53 19.95 7.42 19.76 5.49 17.46Z',
    ),
    path('M5.49 17.46L19.28 5.89'),
    path('M5.6 12.15L10.74 18.28'),
    path('M8.02 9.59L13.68 16.33'),
    path('M10.7 7.34L16.36 14.09'),
    path('M13.64 5.4L18.78 11.53'),
  ],
  'squash-blossom': () => [
    path(
      'M12 14C9 13 7.5 9 3.5 6C7 6 8 7 9 8.5C9.5 6 10.5 4 12 2.5C13.5 4 14.5 6 15 8.5C16 7 17 6 20.5 6C16.5 9 15 13 12 14Z',
    ),
    path('M12 14C14.5 15 15 17.5 14.5 20C14 22 10 22 9.5 20C9 17.5 9.5 15 12 14Z'),
    path('M12 8.5L12 11'),
  ],
  'microgreen-tray': (p) => [
    poly(
      [
        [2.5, 15.5],
        [21.5, 15.5],
        [19.5, 20.5],
        [4.5, 20.5],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M7 15.5L7 9'),
    path('M12 15.5L12 7'),
    path('M17 15.5L17 9'),
    path('M7 9C5 9.5 3.5 8 3.5 6C5.5 5.5 7 7 7 9C7 7 8.5 5.5 10.7 5.62'),
    path('M12 7C10.5 6 10 4.5 10.5 3C12 3 12.5 5 12 7C12 5 13 3.5 14.5 3.5C14.5 5 13.5 6.5 12 7Z'),
    path('M17 9C15.5 9 14.5 7.5 14.5 6C16 6 17 7.5 17 9C17 7 18.5 5.5 20.5 6C20.5 8 19 9.5 17 9Z'),
  ],
  'wheat-grass': (p) => [
    poly(
      [
        [5.5, 14.5],
        [18.5, 14.5],
        [17, 21],
        [7, 21],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M8 14.5L6 5'),
    path('M10.8 14.5L10 2.5'),
    path('M13.5 14.5L14.5 5.5'),
    path('M16 14.5L18.5 8'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'corn-cob': P(6, ['rattle'], rattle(ALL, [12.12, 11.98], 0.8)),
  'squash-blossom': P(3, ['pop'], pop(0, [12, 14], 0.1)),
  'microgreen-tray': P(7, ['swing'], swing([1, 2, 3, 4, 5, 6], [12, 15.5], 5)),
  'wheat-grass': P(5, ['swing'], swing([1, 2, 3, 4], [12, 14.5], 5)),
}
