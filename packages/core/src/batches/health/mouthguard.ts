// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, press, rattle, swing } from '../../poses/dsl.ts'
import { path, poly, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  mouthguard: 'health',
  'night-guard': 'health',
  'water-flosser': 'health',
  'floss-pick': 'health',
  'interdental-brush': 'health',
  'tongue-scraper': 'health',
  'mouthwash-bottle': 'health',
  'toothbrush-holder': 'health',
  'denture-box': 'health',
}

export const recipes: Record<string, Recipe> = {
  mouthguard: () => [
    path('M3 6C3 15.5 6.5 20.5 12 20.5S21 15.5 21 6C21 3 16 3 16 6C16 12 14.5 15.5 12 15.5S8 12 8 6C8 3 3 3 3 6Z'),
    path('M5.5 8C5.7 14.5 8 18 12 18S18.3 14.5 18.5 8'),
  ],
  'night-guard': () => [
    path(
      'M3 11C3 17.5 6.5 21.5 12 21.5S21 17.5 21 11C21 8 16.5 8 16.5 11C16.5 15 15 17 12 17S7.5 15 7.5 11C7.5 8 3 8 3 11Z',
    ),
    path('M10.8 2.5A4 4 0 1 0 15.8 8C12.8 8.5 10.3 6 10.8 2.5Z'),
  ],
  'water-flosser': (p) => [
    path('M3 21.5L3 12C3 11 3.8 10.5 5 10.5L5 7L11 7L11 10.5C12.2 10.5 13 11 13 12L13 21.5Z'),
    path('M3 15L13 15'),
    path('M13 19.5C16 19.5 18 19.5 18 16.5'),
    rect(16, 9, 4, 7.5, R(2, p, 2)),
    path('M18 9L18 6L14.5 3'),
    path('M12 3L10.2 3.8'),
  ],
  'floss-pick': () => [
    path(
      'M21.61 10.67L17.72 6.78C15.6 4.66 13.12 5.01 11.35 6.78L9.23 8.9C8.17 9.96 7.61 11.52 6.76 12.79L2.51 19.16L8.88 15.62C10.29 14.91 11.35 15.27 12.41 16.33L14.18 18.1L15.95 16.33L12.77 13.15C11.71 12.09 11.71 11.38 12.77 10.32L13.47 9.61C14.54 8.55 15.6 8.2 16.66 9.26L19.84 12.44Z',
    ),
    path('M18.42 11.03L14.54 14.91'),
  ],
  'interdental-brush': (p) => [
    poly(
      [
        [9.53, 10.94],
        [13.06, 14.47],
        [6.7, 20.84],
        [3.16, 17.3],
      ],
      [2.5, 2.5, 2.5, 2.5],
      p,
    ),
    path('M11.29 12.71L19.07 4.93'),
    path('M16.24 4.22L19.78 7.76'),
    path('M14.12 6.34L17.66 9.88'),
    path('M12 8.46L15.54 12'),
  ],
  'tongue-scraper': () => [
    path('M3 3.5L21 3.5'),
    path('M6.5 3.5L6.5 13C6.5 18 9 21 12 21S17.5 18 17.5 13L17.5 3.5'),
    path('M3 9C7 13.5 17 13.5 21 9'),
    path('M12 15.5L12 18'),
  ],
  'mouthwash-bottle': (p) => [
    rect(9, 2.5, 6, 4, R(1, p, 2)),
    path(
      'M9.55 6.39C9.5 8.5 6 8.5 6 11.5L6 19A2.5 2.5 0 0 0 8.5 21.5L15.5 21.5A2.5 2.5 0 0 0 18 19L18 11.5C18 8.5 14.5 8.5 14.45 6.39',
    ),
    path('M6 14.5C8 13.2 10 13.2 12 14.5S16 15.8 18 14.5'),
  ],
  'toothbrush-holder': (p) => [
    path('M5 14L19 14L17.8 20C17.6 21 17 21.5 16 21.5L8 21.5C7 21.5 6.4 21 6.2 20Z'),
    poly(
      [
        [5.26, 2.95],
        [8.68, 2.22],
        [10.24, 9.55],
        [6.82, 10.28],
      ],
      [1.75, 1.75, 1.75, 1.75],
      p,
    ),
    path('M9.5 14L8.58 9.9M5.7 4.7L3.3 5.2M6.1 6.7L3.7 7.2M6.5 8.73L4.1 9.2'),
    poly(
      [
        [15.32, 2.22],
        [18.74, 2.95],
        [17.18, 10.28],
        [13.76, 9.55],
      ],
      [1.75, 1.75, 1.75, 1.75],
      p,
    ),
    path('M14.5 14L15.42 9.9M18.3 4.7L20.7 5.2M17.9 6.7L20.3 7.2M17.5 8.73L19.9 9.2'),
  ],
  'denture-box': (p) => [
    rect(3, 3.5, 18, 5, R(1.5, p, 2.5)),
    path('M4.5 8.5L4.5 18C4.5 20 6 21.5 8 21.5L16 21.5C18 21.5 19.5 20 19.5 18L19.5 8.5'),
    path(
      'M9 12.5C10.2 11.5 11 12.7 12 12.7S13.8 11.5 15 12.5C16 13.5 15.2 15.3 15 16.3C14.8 17.5 14.5 18.5 13.8 18.5S13 16.5 12 16.5S10.9 18.5 10.2 18.5S9.2 17.5 9 16.3C8.8 15.3 8 13.5 9 12.5Z',
    ),
  ],
}

export const poses: Record<string, PoseSpec> = {
  mouthguard: P(2, ['press'], press(ALL, [12, 12.13], 0.9)),
  'night-guard': P(2, ['lift'], lift(1, [12, 6.37], 1)),
  'water-flosser': P(6, ['rattle'], rattle([3, 4, 5], [15.1, 9.75], 0.8)),
  'floss-pick': P(2, ['swing'], swing(ALL, [12.06, 12.24], 8)),
  'interdental-brush': P(5, ['lift'], lift(ALL, [11.99, 19.8], 1)),
  'tongue-scraper': P(4, ['press'], press(2, [12, 10.69], 1)),
  'mouthwash-bottle': P(3, ['swing'], swing(ALL, [12, 21.5], 6)),
  'toothbrush-holder': P(5, ['rattle'], rattle([1, 2, 3, 4], [12, 14], 0.8)),
  'denture-box': P(3, ['lift'], lift(0, [12, 6], 1)),
}
