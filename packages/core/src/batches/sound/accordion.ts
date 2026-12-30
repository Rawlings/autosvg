// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, on, P, type PoseSpec, press, pulse, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  accordion: 'sound',
  trumpet: 'sound',
  trombone: 'sound',
  saxophone: 'sound',
  clarinet: 'sound',
  flute: 'sound',
  xylophone: 'sound',
  maracas: 'sound',
}

export const recipes: Record<string, Recipe> = {
  accordion: (p) => [
    rect(3, 5, 5, 14, R(1.5, p, 2.5)),
    rect(16, 5, 5, 14, R(1.5, p, 2.5)),
    path('M8 7L10 5.5L12 7L14 5.5L16 7'),
    path('M8 17L10 18.5L12 17L14 18.5L16 17'),
    path('M10 5.5L10 18.5'),
    path('M14 5.5L14 18.5'),
    dot(5.5, 10),
    dot(5.5, 14),
  ],
  trumpet: () => [
    path('M3 10L14 10C17 10 19 8.5 21 6L21 17C19 14.5 17 13 14 13L7.5 13C5.5 13 5.5 10 7.5 10'),
    path('M8.5 13L8.5 14C8.5 15.2 9.3 16 10.5 16L13.5 16C14.7 16 15.5 15.2 15.5 14L15.5 13.13'),
    path('M3 8.5L3 11.5'),
    path('M9 10L9 7'),
    path('M12 10L12 7'),
    path('M15 10L15 7'),
  ],
  trombone: () => [
    path('M3.5 18L18.5 18C20 18 21 17 21 15.5S20 13 18.5 13L6 13C4.5 13 3.5 11.8 3.5 10S4.5 7 6 7L14 7'),
    path('M14 7C17 7 19.5 5.5 21 3L21 11C19.5 8.5 17 7 14 7Z'),
    path('M3.5 16L3.5 20'),
    path('M9 13L9 18'),
  ],
  saxophone: () => [
    path(
      'M4.5 3.5L7 3.5C8.7 3.5 9.5 4.5 9.5 6L9.5 13.5C9.5 14.7 10.3 15.5 11.3 15.5S13 14.7 13 13.5L13 12L11.5 9.5L19.5 9.5L18 12L18 14.5C18 18 15 20.5 11.5 20.5S5 18 5 14.5L5 6L4.5 6Z',
    ),
    dot(7.5, 8.5),
    dot(7.5, 11.5),
    dot(7.5, 14.5),
  ],
  clarinet: (p) => [
    poly(
      [
        [18.5, 3.5],
        [20.5, 5.5],
        [9.5, 16.5],
        [8, 21],
        [3, 16],
        [7.5, 14.5],
      ],
      [1, 1, 1, 1, 1, 1],
      p,
    ),
    path('M16.5 5.5L18.5 7.5'),
    path('M7.5 14.5L9.5 16.5'),
    dot(15, 9),
    dot(13, 11),
    dot(11, 13),
  ],
  flute: (p) => [
    poly(
      [
        [17, 3],
        [21, 7],
        [7, 21],
        [3, 17],
      ],
      [2.5, 2.5, 2.5, 2.5],
      p,
    ),
    round(16.5, 7.5, 0.5, p),
    dot(13, 11),
    dot(10.5, 13.5),
    dot(8, 16),
  ],
  xylophone: (p) => [
    poly(
      [
        [4, 8.5],
        [7, 9],
        [7, 20],
        [4, 20.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
    poly(
      [
        [10.5, 9.5],
        [13.5, 10],
        [13.5, 19],
        [10.5, 19.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
    poly(
      [
        [17, 10.5],
        [20, 11],
        [20, 18],
        [17, 18.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M7 11.5L10.5 12M13.5 12.5L17 13'),
    path('M7 17.5L10.5 17M13.5 16.5L17 16'),
    path('M11.89 6.05L18 3.5'),
    round(11, 6.5, 1, p),
  ],
  maracas: () => [
    path('M4.08 4.7C5.8 3.49 8.43 4.28 9.95 6.45S11.31 11.36 9.59 12.56S5.25 12.98 3.73 10.81S2.36 5.9 4.08 4.7Z'),
    path('M8.13 13.09L12.78 19.73C13.93 21.37 16.38 19.64 15.24 18.01L10.59 11.37'),
    path('M4.03 11.21C6.41 11.12 9.33 9.08 10.22 6.87'),
    path(
      'M19.92 4.7C21.64 5.9 21.79 8.64 20.27 10.81S16.13 13.76 14.41 12.56S12.53 8.62 14.05 6.45S18.2 3.49 19.92 4.7Z',
    ),
    path('M13.41 11.37L12 13.39M15.87 13.09L13.83 16M10.17 16L8.76 18.01C7.62 19.64 10.07 21.37 11.22 19.73L12 18.61'),
    path('M13.78 6.87C14.67 9.08 17.59 11.12 19.97 11.21'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  accordion: P(
    8,
    ['squeeze'],
    on(1, [16, 12], pulse(1, { t: 0, w: 0.6, x: 1.2, y: 0 })),
    on([6, 7], [5.5, 12], pulse(1, { t: 0.3, w: 0.6, y: 1 })),
  ),
  trumpet: P(6, ['blow'], press([3, 4, 5], [12, 7], 1)),
  trombone: P(4, ['slide'], lift([0, 2, 3], [12.25, 13.5], 1)),
  saxophone: P(4, ['blow'], swing(ALL, [12, 12], 5)),
  clarinet: P(6, ['blow'], swing(ALL, [11.97, 12.03], 5)),
  flute: P(5, ['blow'], lift(ALL, [12, 12], 1)),
  xylophone: P(7, ['play'], press([5, 6], [14, 5.5], 1)),
  maracas: P(6, ['shake'], rattle(ALL, [12, 12.26], 1.2)),
}
