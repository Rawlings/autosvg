// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { lift, P, type PoseSpec, swing } from '../../poses/dsl.ts'
import { path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'sauna-stove': 'health',
  'sauna-cabin': 'health',
  'steam-room': 'health',
  jacuzzi: 'health',
  'cold-plunge-tub': 'health',
  'incense-stick': 'health',
  'oil-diffuser': 'health',
  'float-tank': 'health',
}

export const recipes: Record<string, Recipe> = {
  'sauna-stove': (p) => [
    rect(5, 11, 14, 8.5, R(1.5, p, 4.25)),
    poly(
      [
        [6, 11],
        [7.5, 7],
        [10.5, 7.5],
        [12, 11],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    poly(
      [
        [12, 11],
        [13.5, 7.5],
        [16.5, 7],
        [18, 11],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M8.5 13.5L8.5 17M12 13.5L12 17M15.5 13.5L15.5 17'),
    path('M7.5 19.5L7.5 21.5M16.5 19.5L16.5 21.5'),
    path('M9.5 4.5C8.5 3.7 10.5 3 9.5 2M14.5 4.5C13.5 3.7 15.5 3 14.5 2'),
  ],
  'sauna-cabin': (p) => [
    poly(
      [
        [3, 11],
        [12, 4.5],
        [21, 11],
        [19, 11],
        [19, 20.5],
        [5, 20.5],
        [5, 11],
      ],
      [1, 1, 1, 1, 1, 1, 1],
      p,
    ),
    rect(9.5, 12.5, 5, 8, R(1, p, 2.5)),
    path('M5 16.5L9.5 16.5'),
    path('M14.5 16.5L19 16.5'),
    path('M18 7c-1-1.3 1-2.2 0-3.5'),
  ],
  'steam-room': (p) => [
    round(12, 7.5, 3, p),
    path(
      'M7 20.5C5 20.5 3.5 19 3.5 17.2S5 14 7 14.2C7.5 12.5 9.5 12 11 13C12.5 11.5 16 12 16.5 14.5C18.5 14 20.5 15.3 20.5 17.3S19 20.5 17 20.5Z',
    ),
    path('M5 10.5C3.5 9 6 7.5 5 5.5M19 10.5C17.5 9 20 7.5 19 5.5'),
  ],
  jacuzzi: (p) => [
    path('M3 13L21 13L21 16.5C21 18.5 19.5 20 17.5 20L6.5 20C4.5 20 3 18.5 3 16.5Z'),
    path('M3 16C4.5 17 6 17 7.5 16S10.5 15 12 16S15 17 16.5 16S19.5 15 21 16'),
    round(12, 8, 3, p),
    path('M5.5 10C4.5 8.5 6.5 7.5 5.5 5.5M18.5 10C17.5 8.5 19.5 7.5 18.5 5.5'),
  ],
  'cold-plunge-tub': (p) => [
    poly(
      [
        [3.5, 12],
        [20.5, 12],
        [18.5, 20.5],
        [5.5, 20.5],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M4.3 15.5C5.6 16.5 6.9 16.5 8.15 15.5S10.7 14.5 12 15.5S14.55 16.5 15.85 15.5S18.4 14.5 19.7 15.5'),
    path('M12 3L12 9'),
    path('M9.4 4.5L14.6 7.5'),
    path('M9.4 7.5L14.6 4.5'),
  ],
  'incense-stick': () => [
    path('M3.5 18L20.5 18C19.5 20 16.5 21 12 21S4.5 20 3.5 18Z'),
    path('M9 18L14.5 10'),
    path('M15 8.8C13.5 7.5 16.5 6.6 15 5.3S14.5 3.3 15 2.8'),
  ],
  'oil-diffuser': () => [
    path(
      'M9.5 10.5L14.5 10.5C15 13 19 14.5 19 17.5C19 19.5 17.5 20.5 15.5 20.5L8.5 20.5C6.5 20.5 5 19.5 5 17.5C5 14.5 9 13 9.5 10.5Z',
    ),
    path('M5.19 16.5L18.81 16.5'),
    path('M12 8C10.5 6.5 13.5 5 12 3M8.5 8C7 7.5 7.5 5.5 6 5M15.5 8C17 7.5 16.5 5.5 18 5'),
  ],
  'float-tank': (p) => [
    path('M2.5 14L21.5 14C21.5 18 19 20.5 15.5 20.5L8.5 20.5C5 20.5 2.5 18 2.5 14Z'),
    path('M21.5 14C21.5 7.5 17 3.5 11 3.5C8 3.5 5.5 4.5 4 6.5C10 6.5 17 9 21.5 14Z'),
    round(6.5, 11.5, 2.5, p),
    path('M5.5 17C6.6 16.1 7.65 16.1 8.75 17S10.9 17.9 12 17S14.15 16.1 15.25 17S17.4 17.9 18.5 17'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'sauna-stove': P(6, ['rise'], lift(5, [12, 4.5], 1)),
  'sauna-cabin': P(5, ['rise'], lift(4, [18, 7], 1)),
  'steam-room': P(3, ['rise'], lift(2, [11.88, 10.5], 1)),
  jacuzzi: P(4, ['bubble'], lift(2, [12, 11], 1)),
  'cold-plunge-tub': P(5, ['chill'], swing([2, 3, 4], [12, 6], 30)),
  'incense-stick': P(3, ['rise'], lift(2, [14.82, 8.8], 1)),
  'oil-diffuser': P(3, ['mist'], lift(2, [12, 8], 1)),
  'float-tank': P(4, ['float'], lift([2, 3], [11.25, 13.34], 1)),
}
