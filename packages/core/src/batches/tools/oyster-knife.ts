// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, press, swing } from '../../poses/dsl.ts'
import { path, poly, type Recipe } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'oyster-knife': 'tools',
  'fish-scaler': 'tools',
  'fish-tweezers': 'tools',
}

export const recipes: Record<string, Recipe> = {
  'oyster-knife': (p) => [
    poly(
      [
        [2.45, 18.01],
        [9.88, 10.59],
        [13.41, 14.12],
        [5.99, 21.55],
      ],
      [2.5, 2.5, 2.5, 2.5],
      p,
    ),
    path('M8.46 9.17L14.83 15.54'),
    path('M10.09 10.8L14.33 6.56C16.1 4.79 18.22 4.08 19.78 4.22C19.92 5.78 19.21 7.9 17.44 9.67L13.2 13.91'),
  ],
  'fish-scaler': (p) => [
    path(
      'M15.6 3.45L20.55 8.4L20.55 11.23L17.72 11.23L17.72 14.06L14.89 14.06L14.89 16.89L12.06 16.89L7.11 11.94L7.11 9.11L9.94 9.11L9.94 6.28L12.77 6.28L12.77 3.45Z',
    ),
    poly(
      [
        [8.53, 13.35],
        [10.65, 15.47],
        [4.64, 21.49],
        [2.51, 19.36],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M13.83 7.34L16.66 10.17'),
    path('M11 10.17L13.83 13'),
  ],
  'fish-tweezers': () => [
    path('M3.51 17.66L10.94 6.7C13.41 3.51 16.6 2.45 19.07 4.93S20.49 10.59 17.3 13.06L6.34 20.49'),
    path('M3.51 17.66L5.07 19.21'),
    path('M4.79 18.93L6.34 20.49'),
    path('M9.75 8.45L11.65 9.53'),
    path('M15.55 14.25L14.47 12.35'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'oyster-knife': P(3, ['pry'], swing(ALL, [11.64, 12.36], 10)),
  'fish-scaler': P(4, ['scrape'], lift(ALL, [11.84, 12.16], 1)),
  'fish-tweezers': P(5, ['pinch'], press(ALL, [11.97, 12.02], 1)),
}
