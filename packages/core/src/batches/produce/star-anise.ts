// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, on, P, type PoseSpec, pulse, swing, wave } from '../../poses/dsl.ts'
import { dot, path, pline, type Recipe, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'star-anise': 'produce',
  lychee: 'produce',
  'water-chestnut': 'produce',
  'snow-pea': 'produce',
  'goji-berry': 'produce',
  kumquat: 'produce',
  longan: 'produce',
  'winter-melon': 'produce',
}

export const recipes: Record<string, Recipe> = {
  'star-anise': (p) => [
    path(
      'M12 2.5Q15 6 13.7 9.5Q16.5 7.2 20.2 7.2Q19 11 15.5 12Q19 13 20.2 16.8Q16.5 16.8 13.7 14.5Q15 18 12 21.5Q9 18 10.3 14.5Q7.5 16.8 3.8 16.8Q5 13 8.5 12Q5 11 3.8 7.2Q7.5 7.2 10.3 9.5Q9 6 12 2.5Z',
    ),
    round(12, 12, 1, p),
  ],
  lychee: () => [
    path(
      'M12 7.5Q14 6 15.5 7.5Q18 7.5 18.3 9.8Q20.3 11 19.3 13.3Q20.1 15.8 17.8 16.9Q17.5 19.4 15 19.6Q13.8 21.6 12 21.3Q10.2 21.6 9 19.6Q6.5 19.4 6.2 16.9Q3.9 15.8 4.7 13.3Q3.7 11 5.7 9.8Q6 7.5 8.5 7.5Q10 6 12 7.5Z',
    ),
    path('M12 7.5C12 5.5 12.8 3.7 14.5 2.5'),
    path('M13 5c2-2 5-2 7-.5c-2 2-5 2-7 .5z'),
    path('M8.5 12L10 13L11.5 12'),
    path('M13 15.5L14.5 16.5L16 15.5'),
    path('M8.5 16L10 17L11.5 16'),
    path('M13 11.5L14.5 12.5L16 11.5'),
  ],
  'water-chestnut': (p) => [
    path('M2.5 15.5C2.5 11 6.5 8.5 12 8.5S21.5 11 21.5 15.5C21.5 19.5 17.5 21.5 12 21.5S2.5 19.5 2.5 15.5Z'),
    pline(
      [
        [10.01, 8.62],
        [7, 4],
        [11, 6],
        [12, 2.5],
        [13, 6],
        [17, 4],
        [13.99, 8.62],
      ],
      [0, 0.3, 0.3, 0.3, 0.3, 0.3, 0],
      p,
    ),
    path('M2.7 13.5C7.7 15.7 16.3 15.7 21.3 13.5'),
    path('M2.91 17.5C8 19.3 16 19.3 21.09 17.5'),
  ],
  'snow-pea': (p) => [
    path('M3 17C9 17 16 12.5 19.5 4.5C21.5 8.5 19.5 15.5 14.5 19C10.5 21.5 5.5 20.5 3 17Z'),
    round(9, 17.5, 1, p),
    dot(13, 15.5),
    dot(16, 12),
    path('M19.5 4.5L21 2.8'),
  ],
  'goji-berry': () => [
    path('M2.52 4.94C10.02 2.44 18.02 5.44 21.52 13.44'),
    path('M13.02 4.64C14.02 2.64 16.52 2.14 19.02 2.94C18.02 4.94 15.52 5.64 13.02 4.64z'),
    path(
      'M6 4.17C6.02 6.34 5.72 7.14 5.02 8.44M12.52 4.64C12.52 7.14 12.22 8.64 11.52 9.94M18.12 8.44C17.92 10.24 17.52 11.44 16.82 12.44',
    ),
    path('M5.02 8.44C7.22 9.94 7.52 13.94 4.02 17.44C1.52 13.94 2.22 9.94 5.02 8.44z'),
    path('M11.52 9.94C14.02 11.94 14.02 16.44 10.52 19.94C7.72 15.94 8.52 11.44 11.52 9.94z'),
    path('M16.82 12.44C19.32 13.94 19.82 18.44 16.82 21.44C13.82 17.94 14.02 13.94 16.82 12.44z'),
  ],
  kumquat: () => [
    path('M7 10C9.8 10 11 12.5 11 15.7S9.7 21.5 7 21.5S3 19 3 15.7S4.2 10 7 10Z'),
    path('M17 9C19.7 9 21 11 21 14S19.5 19.5 17 19.5S13 17 13 14S14.3 9 17 9Z'),
    path('M7 10C7.5 6.5 9.5 5 12.5 5C15 5 17 6.5 17 9'),
    path('M12.5 5C11 2.5 8 2 5.5 3.5C7 6 10 6.5 12.5 5Z'),
    dot(7, 14),
    dot(17, 12),
  ],
  longan: (p) => [
    round(6, 14, 3.5, p),
    round(18, 14, 3.5, p),
    round(12, 18, 3.5, p),
    path('M12 2.5L12 14.5'),
    path('M12 5.5C8.5 6 6.5 7.5 6 10.5'),
    path('M12 5.5C15.5 6 17.5 7.5 18 10.5'),
  ],
  'winter-melon': (p) => [
    path('M14.1 12.1C13.4 7.5 11.3 4.5 8.5 4.5C5 4.5 2.5 8.5 2.5 13.5S5 21.5 8.5 21.5C10.7 21.5 12.5 20.3 13.6 18.5'),
    round(17, 15.5, 4.5, p),
    path('M17 13C18.5 13 19.5 14.5 19 16S16.5 18 15.5 17S15.5 13 17 13Z'),
    path('M8.5 4.5C8.5 3.3 9.3 2.5 11.5 2.5'),
    path('M6.5 9.5C5.5 12 5.5 15 6.5 17.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'star-anise': P(
    2,
    ['spin'],
    on(0, [12, 12], wave(1, { n: 2, r: 10 })),
    on(1, [12, 12], pulse(1, { t: 0.2, w: 0.6, s: 0.2 })),
  ),
  lychee: P(7, ['bounce'], lift(ALL, [12.18, 21.34], 1)),
  'water-chestnut': P(4, ['bounce'], lift(ALL, [12, 21.5], 1)),
  'snow-pea': P(5, ['wobble'], swing(ALL, [3, 20.39], 8)),
  'goji-berry': P(6, ['sway'], swing(ALL, [12, 2.58], 7)),
  kumquat: P(6, ['sway'], swing(ALL, [12, 2.66], 7)),
  longan: P(6, ['sway'], swing(ALL, [12, 2.5], 7)),
  'winter-melon': P(5, ['bounce'], lift(ALL, [12, 21.5], 1)),
}
