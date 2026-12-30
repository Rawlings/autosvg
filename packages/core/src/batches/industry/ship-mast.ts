// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, type Recipe, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'ship-mast': 'industry',
  'crows-nest': 'industry',
  rudder: 'industry',
  'ship-propeller': 'industry',
  'ship-bell': 'industry',
  'ship-horn': 'industry',
  'ship-funnel': 'industry',
}

export const recipes: Record<string, Recipe> = {
  'ship-mast': () => [
    path('M11 3L11 21.5'),
    path('M4.5 10L17.5 10C16.5 12.5 16.5 15.5 17.5 18L4.5 18C5.5 15.5 5.5 12.5 4.5 10Z'),
    path('M11 3L19 3L17 4.75L19 6.5L11 6.5'),
    path('M6 21.5L16 21.5'),
  ],
  'crows-nest': (p) => [
    poly(
      [
        [6.5, 9],
        [17.5, 9],
        [15.5, 15],
        [8.5, 15],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M12 15L12 21.5'),
    path('M7 18.5L17 18.5'),
    path('M12 9L12 3'),
    path('M12 3L18 3L16.5 4.75L18 6.5L12 6.5'),
  ],
  rudder: (p) => [
    path('M2.5 7L21.5 7L18.5 12.5L5.5 12.5Z'),
    path('M14.5 12.5L14.5 21L20 21C20 17.5 19 14.5 17.5 12.5'),
    pline(
      [
        [16, 7],
        [16, 3],
        [9, 3],
      ],
      [0, 0.8, 0],
      p,
    ),
    path('M2.5 17C4 15.8 5.5 15.8 7 17S10 18.2 11.5 17'),
  ],
  'ship-propeller': (p) => [
    round(11.5, 13, 2, p),
    path('M10.59 11.22C7 9 6 4.5 10 3.8S16.5 7 12.86 11.54'),
    path('M13.5 13.1C17.21 11.1 21.61 12.49 20.22 16.3S14.2 20.33 12.08 14.91'),
    path('M10.41 14.68C10.29 18.9 6.89 22.01 4.28 18.9S3.8 11.67 9.55 12.55'),
  ],
  'ship-bell': () => [
    path('M4 3L20 3'),
    path('M12 3L12 6'),
    path(
      'M7.5 14.5L7.5 11A4.5 5 0 0 1 16.5 11L16.5 14.5C16.5 16 17.5 16.5 18.5 17.5L5.5 17.5C6.5 16.5 7.5 16 7.5 14.5Z',
    ),
    path('M12 17.5L12 20.5'),
    dot(12, 21),
  ],
  'ship-horn': (p) => [
    poly(
      [
        [3, 7],
        [13, 7],
        [20, 3],
        [20, 13],
        [13, 9.5],
        [3, 9.5],
      ],
      [0.6, 0.6, 0.6, 0.6, 0.6, 0.6],
      p,
    ),
    poly(
      [
        [6, 14.5],
        [13, 14.5],
        [18, 12],
        [18, 19.5],
        [13, 17],
        [6, 17],
      ],
      [0.6, 0.6, 0.6, 0.6, 0.6, 0.6],
      p,
    ),
    path('M8 9.5L8 14.5M8 17L8 21.5'),
    path('M3 21.5L17 21.5'),
  ],
  'ship-funnel': () => [
    path('M5 21.5L7 8.5L15 8.5L17 21.5Z'),
    path('M6.31 13L15.69 13'),
    path('M5.77 16.5L16.23 16.5'),
    path('M10 5.5C10 3 13 2 14.5 3S18 3.5 19 2.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'ship-mast': P(4, ['sway'], swing(ALL, [11.75, 21.5], 4)),
  'crows-nest': P(5, ['sway'], swing(ALL, [12.44, 21.5], 4)),
  rudder: P(4, ['steer'], swing([1, 2], [16, 12], 10)),
  'ship-propeller': P(4, ['spin'], swing(ALL, [11.83, 11.94], 30)),
  'ship-bell': P(5, ['ring'], swing([1, 2, 3, 4], [12, 3], 10)),
  'ship-horn': P(4, ['blast'], pop([0, 1], [3, 11.28], 0.08)),
  'ship-funnel': P(4, ['steam'], lift(3, [14.5, 4], 1)),
}
