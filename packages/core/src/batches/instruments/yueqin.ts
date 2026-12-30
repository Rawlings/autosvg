// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, press, swing } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  yueqin: 'instruments',
  biwa: 'instruments',
  'morin-khuur': 'instruments',
  theremin: 'instruments',
  'piano-bench': 'instruments',
  'effects-pedal': 'instruments',
}

export const recipes: Record<string, Recipe> = {
  yueqin: (p) => [
    round(12, 15, 6.5, p),
    path('M12 8.5L12 5'),
    rect(10.5, 2.5, 3, 2.5, R(0.5, p, 1.25)),
    path('M10.5 3.5L8 3.5M13.5 3.5L16 3.5'),
    path('M10 13L14 13'),
    path('M9.5 17.5L14.5 17.5'),
  ],
  biwa: () => [
    path('M12 6C13.5 10.5 19 13 19 17C19 20.5 16 21.5 12 21.5S5 20.5 5 17C5 13 10.5 10.5 12 6Z'),
    path('M12 6L12 4.5L17 2.5'),
    path('M8 15.5C8.5 14 9.5 13.5 10.5 13.5M16 15.5C15.5 14 14.5 13.5 13.5 13.5'),
    path('M9 18L15 18'),
    path('M12 4.5L9 4.5'),
  ],
  'morin-khuur': (p) => [
    poly(
      [
        [7.5, 13],
        [16.5, 13],
        [18, 21.5],
        [6, 21.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M12 13L12 6.5'),
    path('M12 6.5L12 4C13.5 2 15.5 2.5 17.5 5L16 6.5C14.5 5.5 13 5.5 12 6.5Z'),
    path('M9 8.5L15 8.5M9 10.5L15 10.5'),
    path('M10.5 15.5L10.5 19M13.5 15.5L13.5 19'),
  ],
  theremin: (p) => [
    rect(7, 11.5, 13, 5.5, R(1.5, p, 2.75)),
    path('M18 11.5L18 2.5'),
    path('M7 12.5L5.5 12.5C3 12.5 3 16 5.5 16L7 16'),
    dot(11, 14),
    dot(15, 14),
    path('M10 17L9 21.5M17 17L18 21.5'),
  ],
  'piano-bench': (p) => [
    rect(2.5, 5.5, 19, 4.5, R(2, p, 2.25)),
    rect(4.5, 10, 15, 3, R(0.5, p, 1.5)),
    path('M6 13L5 19'),
    path('M18 13L19 19'),
    dot(8, 8),
    dot(16, 8),
  ],
  'effects-pedal': (p) => [
    rect(5, 2.5, 14, 19, R(2.5, p, 7)),
    round(9, 7, 2, p),
    round(15, 7, 2, p),
    path('M5 12L19 12'),
    round(12, 16.5, 2.5, p),
  ],
}

export const poses: Record<string, PoseSpec> = {
  yueqin: P(6, ['pluck'], swing(ALL, [12, 12], 6)),
  biwa: P(5, ['strum'], swing(ALL, [12, 12], 6)),
  'morin-khuur': P(5, ['bow'], swing(ALL, [12, 21.5], 4)),
  theremin: P(6, ['wave'], swing(1, [18, 11.5], 8)),
  'piano-bench': P(6, ['sit'], press([0, 4, 5], [12, 7.75], 0.8)),
  'effects-pedal': P(5, ['stomp'], press(4, [12, 16.5], 1)),
}
