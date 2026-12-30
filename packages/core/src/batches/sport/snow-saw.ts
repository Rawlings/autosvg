// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, rattle, swing } from '../../poses/dsl.ts'
import { path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'snow-saw': 'sport',
  'pull-buoy': 'sport',
  'dive-weight-belt': 'sport',
  skimboard: 'sport',
  wakeboard: 'sport',
  'bicycle-bell': 'sport',
  'repair-stand': 'sport',
}

export const recipes: Record<string, Recipe> = {
  'snow-saw': (p) => [
    rect(3, 7, 6, 10, R(2.5, p, 3)),
    path('M9 9.5L21 11L21 14L19.5 17L18 14L16.5 17L15 14L13.5 17L12 14L10.5 17L9 14Z'),
    path('M5.5 10L5.5 14'),
  ],
  'pull-buoy': () => [
    path(
      'M7 6C9.5 6 10 9.5 12 9.5S14.5 6 17 6C20 6 21.5 8.7 21.5 12S20 18 17 18C14.5 18 14 14.5 12 14.5S9.5 18 7 18C4 18 2.5 15.3 2.5 12S4 6 7 6Z',
    ),
    path('M7 9v6'),
    path('M17 9v6'),
  ],
  'dive-weight-belt': (p) => [
    path('M5 14C3.5 13.2 2.5 12 2.5 10.5C2.5 8 6.8 6 12 6S21.5 8 21.5 10.5C21.5 12 20.5 13.2 19 14'),
    rect(5, 12, 4.5, 7, R(1.5, p, 2.25)),
    rect(14.5, 12, 4.5, 7, R(1.5, p, 2.25)),
    path('M9.5 15.5L14.5 15.5'),
  ],
  skimboard: () => [
    path(
      'M18.36 3.64C19.42 7.53 17.66 11.41 14.47 14.6C11.29 17.78 8.11 18.13 5.99 16.01S4.22 10.71 7.4 7.53C10.59 4.34 14.47 2.58 18.36 3.64Z',
    ),
    path('M6.7 11.06C7.4 13.18 8.82 14.6 10.94 15.3'),
    path('M3 20C5 18.5 7 21.5 9 20S13 21.5 15 20S19 21.5 21 20'),
  ],
  wakeboard: (p) => [
    poly(
      [
        [16.24, 2.1],
        [21.9, 7.76],
        [7.76, 21.9],
        [2.1, 16.24],
      ],
      [4, 4, 4, 4],
      p,
    ),
    poly(
      [
        [14.12, 6.34],
        [17.66, 9.88],
        [15.18, 12.35],
        [11.65, 8.82],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    poly(
      [
        [8.82, 11.65],
        [12.35, 15.18],
        [9.88, 17.66],
        [6.34, 14.12],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
  ],
  'bicycle-bell': () => [
    path('M5 14C5 9.5 8 7 12 7S19 9.5 19 14Z'),
    path('M12 7L12 4.5'),
    path('M3 19.5L21 19.5'),
    path('M12 14L12 19.5'),
    path('M16.85 8.67L20.5 5.5'),
  ],
  'repair-stand': (p) => [
    round(6, 9, 3.5, p),
    round(18, 9, 3.5, p),
    path('M6 9L9.5 4.5L16 4.5L18 9L12 10Z'),
    path('M12 10L12 20.5'),
    path('M7.5 20.5L16.5 20.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'snow-saw': P(3, ['rattle'], rattle(ALL, [12, 12], 1)),
  'pull-buoy': P(3, ['bounce'], lift(ALL, [12, 18], 1)),
  'dive-weight-belt': P(4, ['swing'], swing(ALL, [12, 6], 6)),
  skimboard: P(3, ['swing'], swing([0, 1], [11.66, 10.34], 8)),
  wakeboard: P(3, ['swing'], swing(ALL, [12, 12], 8)),
  'bicycle-bell': P(5, ['rattle'], rattle([0, 1], [12, 14], 1)),
  'repair-stand': P(5, ['swing'], swing(ALL, [12, 20.5], 4)),
}
