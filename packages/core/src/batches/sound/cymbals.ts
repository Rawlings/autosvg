// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, press, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  cymbals: 'sound',
  bongos: 'sound',
  'triangle-instrument': 'sound',
  gong: 'sound',
  'french-horn': 'sound',
  tuba: 'sound',
  'organ-pipes': 'sound',
  'music-stand': 'sound',
}

export const recipes: Record<string, Recipe> = {
  cymbals: (p) => [
    path('M3 9C6 5.5 18 5.5 21 9Z'),
    path('M3 12C6 15.5 18 15.5 21 12Z'),
    path('M12 3L12 6.4'),
    path('M12 14.6L12 18.13'),
    pline(
      [
        [8, 21],
        [12, 18],
        [16, 21],
      ],
      [0, 0.5, 0],
      p,
    ),
  ],
  bongos: () => [
    path('M2.5 7.5C2.5 5.3 11.5 5.3 11.5 7.5L10.5 17.5C10.2 19.3 3.8 19.3 3.5 17.5Z'),
    path('M2.5 7.5C2.5 9.7 11.5 9.7 11.5 7.5'),
    path('M13.5 9.5C13.5 7.7 21.5 7.7 21.5 9.5L20.5 17.5C20.2 19.1 14.8 19.1 14.5 17.5Z'),
    path('M13.5 9.5C13.5 11.3 21.5 11.3 21.5 9.5'),
    path('M11 13L14 13'),
  ],
  'triangle-instrument': (p) => [
    pline(
      [
        [8, 20.5],
        [20.5, 20.5],
        [12, 6.5],
        [4.5, 19],
      ],
      [0, 1.5, 1.5, 0],
      p,
    ),
    path('M12 6.5L12 3.5'),
    path('M10 17L13.5 14'),
  ],
  gong: (p) => [
    pline(
      [
        [3, 21],
        [3, 3],
        [21, 3],
        [21, 21],
      ],
      [0, 2, 2, 0],
      p,
    ),
    round(12, 13.5, 6, p),
    round(12, 13.5, 2, p),
    path('M9.5 3L9.5 8'),
    path('M14.5 3L14.5 8'),
  ],
  'french-horn': (p) => [
    round(10, 13, 7.5, p),
    round(10, 13, 3.5, p),
    path('M13.5 13C13.5 17 16.5 18.5 21.5 18.5L21.5 7.5C18.5 7.5 16.5 9.5 17.41 11.86'),
    path('M10 9.5L4 4'),
    path('M2.5 5.5L5.5 2.5'),
  ],
  tuba: () => [
    path(
      'M9 4.75C9 1.85 21.5 1.85 21.5 4.75S9 7.65 9 4.75C11.5 6.75 12.5 8.75 12.5 11.5L12.5 15.5C12.5 18.2 8.5 18.2 8.5 15.5L8.5 14L3 14L3 15.5C3 23.4 15 23.4 15 15.5L15 11.5C15 8.75 17.5 6.75 21.5 4.75',
    ),
    path('M4 14L4 10.5'),
    path('M7 14L7 10.5'),
    path('M10 14L10 10.5'),
    dot(4, 10),
    dot(7, 10),
    dot(10, 10),
  ],
  'organ-pipes': (p) => [
    path('M3 18L3 8.5A2.25 2.25 0 0 1 7.5 8.5L7.5 18Z'),
    path('M9.75 18L9.75 5A2.25 2.25 0 0 1 14.25 5L14.25 18Z'),
    path('M16.5 18L16.5 8.5A2.25 2.25 0 0 1 21 8.5L21 18Z'),
    rect(2.5, 18, 19, 3.5, R(1, p, 1.75)),
    path('M3 14L7.5 14'),
    path('M9.75 14L14.25 14'),
    path('M16.5 14L21 14'),
  ],
  'music-stand': (p) => [
    poly(
      [
        [4.5, 3],
        [19.5, 3],
        [21, 13],
        [3, 13],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M8 7L16 7'),
    path('M7.5 10L16.5 10'),
    path('M12 13L12 18.13'),
    pline(
      [
        [7.5, 21.5],
        [12, 18],
        [16.5, 21.5],
      ],
      [0, 0.5, 0],
      p,
    ),
  ],
}

export const poses: Record<string, PoseSpec> = {
  cymbals: P(5, ['clash'], press(1, [12, 13.31], 1.2)),
  bongos: P(5, ['play'], press([0, 1], [7, 18.85], 1)),
  'triangle-instrument': P(3, ['ring'], swing(ALL, [12, 3.5], 8)),
  gong: P(5, ['ring'], swing([1, 2], [12, 3], 6)),
  'french-horn': P(5, ['blow'], swing(ALL, [12, 11.5], 5)),
  tuba: P(7, ['blow'], lift(ALL, [12.25, 21.42], 0.8)),
  'organ-pipes': P(7, ['play'], press([1, 5], [12, 10.38], 1)),
  'music-stand': P(5, ['sway'], swing(ALL, [12, 21.5], 5)),
}
