// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, press, swing } from '../../poses/dsl.ts'
import { path, poly, type Recipe, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  oud: 'instruments',
  lute: 'instruments',
  sitar: 'instruments',
  erhu: 'instruments',
  pipa: 'instruments',
  santoor: 'instruments',
}

export const recipes: Record<string, Recipe> = {
  oud: (p) => [
    path('M12 8C14 10.5 19 11.5 19 16C19 20 16 21.5 12 21.5S5 20 5 16C5 11.5 10 10.5 12 8Z'),
    path('M12 8L12 5.5'),
    path('M12 5.5L18 2.5'),
    round(12, 14, 2, p),
    path('M9 18.5L15 18.5'),
  ],
  lute: (p) => [
    path(
      'M13.06 9.94C12.35 12.77 13.77 16.3 11.29 18.78C9.31 20.76 7.4 19.84 5.28 17.72S2.24 13.69 4.22 11.71C6.7 9.23 10.23 10.65 13.06 9.94Z',
    ),
    poly(
      [
        [16.6, 4.28],
        [18.72, 6.4],
        [13.77, 11.35],
        [11.65, 9.23],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M16.6 4.49L21.19 7.46'),
    round(9.17157287525381, 13.82842712474619, 1, p),
    path('M5.28 14.89L8.11 17.72'),
  ],
  sitar: (p) => [
    round(7.257359312880715, 15.742640687119284, 4.5, p),
    poly(
      [
        [17.86, 3.01],
        [19.99, 5.14],
        [11.5, 13.62],
        [9.38, 11.5],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M16.1 4.78L14.68 3.37M13.97 6.9L12.56 5.49M11.85 9.03L10.44 7.61'),
    round(19.6317279836453, 8.318019484660535, 2, p),
    path('M4.78 15.39L7.61 18.22'),
  ],
  erhu: (p) => [
    path('M12 2.5L12 16'),
    path('M12 5.5L8 4M12 9L8 7.5'),
    poly(
      [
        [9, 16],
        [15, 16],
        [16.5, 18.5],
        [15, 21],
        [9, 21],
        [7.5, 18.5],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M4.5 13L20.5 13'),
    path('M17 11L17 13'),
  ],
  pipa: () => [
    path('M12 6.5C13.5 10 17.5 13.5 17.5 17.5C17.5 20.5 15 21.5 12 21.5S6.5 20.5 6.5 17.5C6.5 13.5 10.5 10 12 6.5Z'),
    path('M12 6.5L12 4C12 2 15 2 15 4'),
    path('M12 4L9 4M12 6.5L9 6.5'),
    path('M10 15L14 15'),
    path('M9.5 18.5L14.5 18.5'),
  ],
  santoor: (p) => [
    poly(
      [
        [6.5, 9.5],
        [17.5, 9.5],
        [21.5, 20.5],
        [2.5, 20.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M5.26 13L18.74 13'),
    path('M4.02 16.5L19.98 16.5'),
    path('M6 4L10 7.5M18 4L14 7.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  oud: P(5, ['pluck'], swing(ALL, [12, 12], 6)),
  lute: P(5, ['pluck'], swing(ALL, [12.16, 12.18], 6)),
  sitar: P(5, ['pluck'], swing(ALL, [12.19, 11.81], 6)),
  erhu: P(5, ['bow'], lift([3, 4], [12.5, 12], 1.2)),
  pipa: P(5, ['pluck'], swing(ALL, [12, 12], 6)),
  santoor: P(4, ['strike'], press(3, [12, 4], 1)),
}
