// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, on, P, type PoseSpec, pulse, swing, wave } from '../../poses/dsl.ts'
import { dot, path, pline, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'table-leg': 'tools',
  'wood-dowel': 'tools',
  'furniture-glide': 'tools',
  'cabinet-hinge': 'tools',
  'cam-lock-fitting': 'tools',
}

export const recipes: Record<string, Recipe> = {
  'table-leg': (p) => [
    rect(8, 2.5, 8, 5, R(1, p, 2.5)),
    path('M10 7.5C10 9 11 9 10 10.5C8.5 13 10 14.5 10.5 18.5L13.5 18.5C14 14.5 15.5 13 14 10.5C13 9 14 9 14 7.5'),
    rect(9.5, 18.5, 5, 3, R(1.5, p, 1.5)),
  ],
  'wood-dowel': (p) => [
    pline(
      [
        [14.69, 4.79],
        [12, 5.64],
        [3.87, 13.77],
        [3.87, 17.3],
        [6.7, 20.13],
        [10.23, 20.13],
        [18.36, 12],
        [19.21, 9.31],
      ],
      [0, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0],
      p,
    ),
    path(
      'M14.69 4.79C15.61 3.87 17.3 4.15 18.58 5.42S20.13 8.39 19.21 9.31S16.6 9.95 15.32 8.68S13.77 5.71 14.69 4.79Z',
    ),
    path('M6.34 15.54L12.35 9.53M8.46 17.66L14.47 11.65'),
  ],
  'furniture-glide': (p) => [
    path('M2.5 11C2.5 7 6.5 4.5 12 4.5S21.5 7 21.5 11Z'),
    rect(2.5, 11, 19, 3, R(1.5, p, 1.5)),
    path('M11 14L11 17.5L12 19.5L13 17.5L13 14'),
  ],
  'cabinet-hinge': (p) => [
    path(
      'M10 5.5L4.5 5.5C3.5 5.5 3 6 3 7L3 17C3 18 3.5 18.5 4.5 18.5L10 18.5M14 5.5L19.5 5.5C20.5 5.5 21 6 21 7L21 17C21 18 20.5 18.5 19.5 18.5L14 18.5',
    ),
    rect(10, 3, 4, 18, R(1.5, p, 2)),
    path('M10 9L14 9'),
    path('M10 15L14 15'),
    dot(6.5, 12),
    dot(17.5, 12),
  ],
  'cam-lock-fitting': (p) => [
    path(
      'M15.1 15C14.1 17.4 11.7 19 9 19C5.3 19 2.5 16 2.5 12.2S5.3 5.5 9 5.5C10.2 5.5 11.3 5.8 12.2 6.3C10.5 8.5 11.5 11 15 10.8C16 11.6 16 13.8 15.1 15Z',
    ),
    path('M8.5 10L8.5 15M6 12.5L11 12.5'),
    round(19.5, 6, 2, p),
    path('M19.5 8L19.5 20'),
    path('M17.8 14.5L21.2 14.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'table-leg': P(3, ['nudge'], lift(ALL, [12, 21.5], 1)),
  'wood-dowel': P(3, ['insert'], lift(ALL, [11.81, 20.13], 1)),
  'furniture-glide': P(3, ['press'], lift(ALL, [12, 19.5], 1)),
  'cabinet-hinge': P(
    6,
    ['swing'],
    on([0, 4], [10, 12], pulse(1, { t: 0, w: 0.8, h: -0.15 }), wave(1, { n: 2, h: 0.04 })),
  ),
  'cam-lock-fitting': P(5, ['lock'], swing([0, 1], [8.5, 12.5], 30)),
}
