// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'pizza-peel': 'tools',
  'pizza-cutter': 'tools',
  'ravioli-wheel': 'tools',
  'cheese-shaver': 'tools',
  'olive-oil-cruet': 'tools',
  'parmesan-shaker': 'tools',
}

export const recipes: Record<string, Recipe> = {
  'pizza-peel': (p) => [
    path(
      'M4.5 2.5L19.5 2.5L19.5 11.5C19.5 14 16.5 15.5 13.5 15.5L13.5 20C13.5 22 10.5 22 10.5 20L10.5 15.5C7.5 15.5 4.5 14 4.5 11.5Z',
    ),
    round(12, 8.5, 4, p),
    dot(10.5, 7.5),
    dot(13.5, 9.5),
  ],
  'pizza-cutter': (p) => [
    round(9, 15, 6, p),
    dot(9, 15),
    path('M9 14.8L13.4 6.9'),
    path('M9 14.8L16.9 10.4'),
    path('M12 5.5L18.3 11.8'),
    poly(
      [
        [14.14, 7.13],
        [19.44, 1.83],
        [21.92, 4.3],
        [16.62, 9.61],
      ],
      [1.8, 1.8, 1.8, 1.8],
      p,
    ),
  ],
  'ravioli-wheel': (p) => [
    path(
      'M9.5 3.5C10.3 3.5 10.8 4.6 11.5 4.8S13.3 4.5 13.8 5.1S13.8 6.7 14.1 7.4S15.5 8.5 15.5 9.3S14.4 10.5 14.1 11.2S14.3 12.9 13.8 13.5S12.2 13.5 11.5 13.8S10.3 15 9.5 15S8.2 14 7.5 13.7S5.7 14 5.2 13.4S5.2 11.8 4.9 11.1S3.5 10 3.5 9.3S4.6 8.1 4.9 7.4S4.7 5.7 5.2 5.1S6.8 5.1 7.5 4.8S8.7 3.5 9.5 3.5Z',
    ),
    dot(9.5, 9.5),
    path('M9.15 9.15L14.73 14.43'),
    poly(
      [
        [15.47, 13.54],
        [21.12, 19.2],
        [18.65, 21.67],
        [12.99, 16.02],
      ],
      [1.75, 1.75, 1.75, 1.75],
      p,
    ),
  ],
  'cheese-shaver': (p) => [
    poly(
      [
        [1.5, 8.5],
        [8, 2],
        [15, 14.5],
        [14, 15.5],
      ],
      [2, 2, 2, 2],
      p,
    ),
    path('M5.5 9L8.5 6'),
    path('M14.5 15L15.45 16.17'),
    poly(
      [
        [16.73, 14.82],
        [22.03, 20.12],
        [19.91, 22.24],
        [14.61, 16.94],
      ],
      [1.6, 1.6, 1.6, 1.6],
      p,
    ),
    path('M7 7.5C10 4.5 14 1.5 17 3S19 8 16.5 7.5S15 4.5 17 5'),
  ],
  'olive-oil-cruet': (p) => [
    path(
      'M8.5 8.5L8.5 11.5C5.5 12.5 4 14.5 4 17L4 19.5C4 20.5 4.8 21 5.5 21L14.5 21C15.3 21 16 20.5 16 19.5L16 17C16 14.5 14.5 12.5 11.5 11.5L11.5 8.5',
    ),
    rect(7.5, 6, 5, 2.5, R(0.5, p, 1.25)),
    pline(
      [
        [10, 6],
        [10, 4],
        [13.5, 2.5],
      ],
      [0, 1, 0],
      p,
    ),
    path('M11.5 10C15.5 9.5 17.5 12.5 15.76 15.36'),
    path('M19 5.5C18 7 17.2 8 17.2 9A1.8 1.8 0 0 0 20.8 9C20.8 8 20 7 19 5.5Z'),
    path('M4 17L16 17'),
  ],
  'parmesan-shaker': (p) => [
    rect(6, 10, 12, 11, R(2, p, 5.5)),
    path('M7 10.21L7 8.5C7 5 9 3 12 3S17 5 17 8.5L17 10.21'),
    dot(9.5, 7),
    dot(12, 6),
    dot(14.5, 7),
    path('M9 15.5L15 15.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'pizza-peel': P(4, ['swing'], swing(ALL, [12, 21.5], 8)),
  'pizza-cutter': P(6, ['swing'], swing(ALL, [9, 14.8], 8)),
  'ravioli-wheel': P(4, ['swing'], swing(ALL, [9.5, 9.5], 8)),
  'cheese-shaver': P(5, ['swing'], swing(ALL, [12.1, 21.62], 8)),
  'olive-oil-cruet': P(6, ['swing'], swing(ALL, [12.4, 21], -8)),
  'parmesan-shaker': P(6, ['rattle'], rattle(ALL, [12, 21], 1)),
}
