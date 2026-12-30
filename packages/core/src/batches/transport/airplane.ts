// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, press, rattle, swing } from '../../poses/dsl.ts'
import { path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  airplane: 'transport',
  'airplane-takeoff': 'transport',
  'airplane-landing': 'transport',
  helicopter: 'transport',
  glider: 'transport',
  'hot-air-balloon': 'transport',
  blimp: 'transport',
  'jet-engine': 'transport',
  propeller: 'transport',
  'cockpit-yoke': 'transport',
}

export const recipes: Record<string, Recipe> = {
  airplane: () => [
    path(
      'M12 2.5C12.9 2.5 13.5 3.4 13.5 4.7L13.5 9.5L21 14L21 16L13.5 13.7L13.5 18L15.8 19.8L15.8 21.5L12 20.5L8.2 21.5L8.2 19.8L10.5 18L10.5 13.7L3 16L3 14L10.5 9.5L10.5 4.7C10.5 3.4 11.1 2.5 12 2.5Z',
    ),
  ],
  'airplane-takeoff': (p) => [
    poly(
      [
        [2.51, 9.93],
        [4.42, 9.31],
        [7.57, 10.92],
        [11.37, 9.68],
        [7.29, 5.22],
        [9.67, 4.45],
        [15.65, 8.29],
        [20.41, 6.74],
        [21.49, 10.07],
        [6.75, 14.86],
      ],
      [1.5, 1.5, 1.5, 1.5, 1.5, 1.5, 1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M3 19.5L21 19.5'),
  ],
  'airplane-landing': (p) => [
    poly(
      [
        [3.6, 5.64],
        [5.53, 6.16],
        [7.17, 9.71],
        [11.52, 10.87],
        [10.56, 2.85],
        [12.98, 3.5],
        [16.35, 12.16],
        [19.24, 12.94],
        [20.72, 15.15],
        [18.34, 16.32],
        [4.33, 12.57],
      ],
      [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
      p,
    ),
    path('M3 20.5L21 20.5'),
  ],
  helicopter: () => [
    path(
      'M3.5 13.5C3.5 10.5 6 8.5 9 8.5S14 10 15 12L21 12L21 14L14.5 15C13.5 16 12.3 16.5 11 16.5L7.5 16.5C5 16.5 3.5 15.5 3.5 13.5Z',
    ),
    path('M3 4.5L17 4.5'),
    path('M9.5 4.5L9.5 8.5'),
    path('M21 9.5L21 14'),
    path('M5 20L16 20'),
    path('M8 16.5L8 20'),
    path('M12 16.4L12 20'),
  ],
  glider: () => [
    path(
      'M12 3C12.8 3 13.2 4 13.2 5.5L13.2 9L21.5 10.5L21.5 12L13.2 12.5L12.7 18.5L15.5 19.8L15.5 21L8.5 21L8.5 19.8L11.3 18.5L10.8 12.5L2.5 12L2.5 10.5L10.8 9L10.8 5.5C10.8 4 11.2 3 12 3Z',
    ),
  ],
  'hot-air-balloon': (p) => [
    path('M12 2.5C8 2.5 5 5.3 5 9C5 12.2 8 14.5 10 16L14 16C16 14.5 19 12.2 19 9C19 5.3 16 2.5 12 2.5Z'),
    path('M12 2.5C10 4 9 6.5 9 9C9 11.8 10 14 10.8 16M12 2.5C14 4 15 6.5 15 9C15 11.8 14 14 13.2 16'),
    rect(9.5, 18.5, 5, 3, R(1, p, 1.5)),
    path('M10 16L10 18.61'),
    path('M14 16L14 18.61'),
  ],
  blimp: (p) => [
    path('M2.5 11C2.5 8 6 5.5 11 5.5S20 8.5 21.5 11C20 13.5 16 16.5 11 16.5S2.5 14 2.5 11Z'),
    path('M16.8 6.9L19 4.5L21.5 4.5L21.5 11'),
    path('M16.8 15.1L19 17.5L21.5 17.5L21.5 11'),
    path('M13.5 11L21.5 11'),
    rect(7.5, 16.5, 6, 3, R(1, p, 1.5)),
  ],
  'jet-engine': () => [
    path('M5 7.5C9.5 7 13.5 8.5 17 10L17 17.5C13.5 19 9.5 20.5 5 20'),
    path('M5 7.5C6.5 7.5 7.5 10.2 7.5 13.7S6.5 20 5 20S2.5 17.5 2.5 13.7S3.5 7.5 5 7.5Z'),
    path('M17 11L21.5 13.7L17 16.5'),
    path('M9.48 7.62L12.5 4L18.5 4L14.94 9.15'),
  ],
  propeller: (p) => [
    round(12, 14, 2, p),
    path('M11 12.2C9.5 9 9.8 4.5 12 4.5S14.5 9 13 12.2'),
    path('M14.06 14.03C17.58 14.33 21.33 16.84 20.23 18.75S15.08 18.67 13.06 15.77'),
    path('M10.94 15.77C8.92 18.67 4.87 20.66 3.77 18.75S6.42 14.33 9.94 14.03'),
  ],
  'cockpit-yoke': (p) => [
    path(
      'M2.5 5.5C2.5 2.5 7 2.5 7 5.5L7 7.5C7 9 8 9.5 9.5 9.5L14.5 9.5C16 9.5 17 9 17 7.5L17 5.5C17 2.5 21.5 2.5 21.5 5.5L21.5 11C21.5 13 20.5 14 19 14.3C17 14.7 17 16 15 16L9 16C7 16 7 14.7 5 14.3C3.5 14 2.5 13 2.5 11Z',
    ),
    round(12, 12.5, 1, p),
    path('M10.5 16L10.5 21.5M13.5 16L13.5 21.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  airplane: P(1, ['lift'], lift(ALL, [12, 21.5], 1)),
  'airplane-takeoff': P(2, ['lift'], lift(0, [12.05, 9.61], 1)),
  'airplane-landing': P(2, ['press'], press(0, [11.97, 9.7], 1)),
  helicopter: P(7, ['lift'], lift(ALL, [12, 20], 1)),
  glider: P(1, ['swing'], swing(ALL, [12, 12], 6)),
  'hot-air-balloon': P(5, ['lift'], lift(ALL, [12, 21.5], 1)),
  blimp: P(5, ['lift'], lift(ALL, [12, 12], 1)),
  'jet-engine': P(4, ['thrust'], rattle(ALL, [12, 12.05], 0.8)),
  propeller: P(4, ['swing'], swing(ALL, [12, 14], 25)),
  'cockpit-yoke': P(3, ['swing'], swing([0, 1], [12, 13], 12)),
}
