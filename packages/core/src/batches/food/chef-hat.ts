// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, pop, press, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'chef-hat': 'food',
  'frying-pan': 'food',
  saucepan: 'food',
  wok: 'food',
  whisk: 'food',
  ladle: 'food',
  spatula: 'food',
  colander: 'food',
  grater: 'food',
  peeler: 'food',
}

export const recipes: Record<string, Recipe> = {
  'chef-hat': () => [
    path(
      'M7 14.5C4.8 14.2 3.5 12.6 3.5 10.5C3.5 8 5.8 6.5 8 7C8.6 5 10.2 4 12 4S15.4 5 16 7C18.2 6.5 20.5 8 20.5 10.5C20.5 12.6 19.2 14.2 17 14.5L17 20L7 20Z',
    ),
    path('M7 17L17 17'),
  ],
  'frying-pan': (p) => [
    round(10, 14, 7.5, p),
    poly(
      [
        [14.24, 7.64],
        [19.9, 1.98],
        [21.67, 3.75],
        [16.01, 9.4],
      ],
      [1.3, 1.3, 1.3, 1.3],
      p,
    ),
    path(
      'M7.5 11C9 10 10.5 11 11.5 11.8C12.7 12.6 13.7 13.8 12.9 15.4C12 17.2 10.1 16.6 8.7 17.4C7.2 18.1 5.7 17 5.9 15.2C6.1 14 6.3 11.8 7.5 11Z',
    ),
    round(9.5, 14.5, 1.5, p),
  ],
  saucepan: (p) => [
    path('M3.5 12L14.5 12L14.5 16.5C14.5 18.5 13.2 19.7 11.3 19.7L6.7 19.7C4.8 19.7 3.5 18.5 3.5 16.5Z'),
    path('M2.5 12C3 9 5.5 7.8 9 7.8S15 9 15.5 12Z'),
    path('M7.5 7.8C7.5 4.3 10.5 4.3 10.5 7.8'),
    rect(14.5, 13, 7, 3, R(1.4, p, 1.5)),
  ],
  wok: () => [
    path('M2.5 11.5L17.5 11.5C17 16 14 19 10 19S3 16 2.5 11.5Z'),
    path('M17.35 12.47L21.5 11'),
    path('M7.5 8.5C6.5 7.3 8.5 6.5 7.5 5'),
    path('M12 8.5C11 7.3 13 6.5 12 5'),
  ],
  whisk: (p) => [
    path(
      'M8.78 13.84C8.67 10.38 9.38 6.84 11.29 4.93C13.62 2.6 16.8 2.95 18.92 5.08S21.4 10.38 19.07 12.71C17.16 14.62 13.62 15.33 10.46 15.25',
    ),
    path(
      'M9.18 13.92C10.44 10.73 11.85 8.61 13.41 7.06C14.82 5.64 16.38 5.5 17.44 6.56S18.36 9.18 16.94 10.59C15.39 12.15 13.27 13.56 10.23 14.76',
    ),
    poly(
      [
        [8.67, 13.21],
        [11.15, 15.68],
        [5.49, 21.34],
        [3.01, 18.86],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
  ],
  ladle: () => [
    path('M3.5 14.5C3.5 17.2 5.5 19 8 19S12.5 17.2 12.5 14.5Z'),
    path('M12.5 14.5L17 6C17.8 4.2 20.5 4.5 20.5 7L20.5 8.5'),
  ],
  spatula: (p) => [
    rect(8, 3, 8, 10, R(2, p, 4)),
    path('M10.5 6L10.5 10'),
    path('M13.5 6L13.5 10'),
    path('M12 13L12 21'),
  ],
  colander: () => [
    path('M2.5 6.5L21.5 6.5'),
    path('M4.5 6.5A7.5 8 0 0 0 19.5 6.5'),
    path('M9.24 13.94L8 17.5L16 17.5L14.76 13.94'),
    dot(9, 9.5),
    dot(12, 9.5),
    dot(15, 9.5),
  ],
  grater: (p) => [
    poly(
      [
        [8, 7.5],
        [16, 7.5],
        [19, 21],
        [5, 21],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M9 7.5L9 4.5C9 2 15 2 15 4.5L15 7.5'),
    path(
      'M8.5 12.5C8.8 10.9 10.7 10.9 11 12.5M13 12.5C13.3 10.9 15.2 10.9 15.5 12.5M8 17C8.3 15.4 10.2 15.4 10.5 17M13.5 17C13.8 15.4 15.7 15.4 16 17',
    ),
  ],
  peeler: (p) => [
    rect(4, 3, 16, 4, R(1.5, p, 2)),
    path('M8.5 5L15.5 5'),
    path('M5.5 7C5.5 11 9.5 10.5 10.66 14.01M18.5 7C18.5 11 14.5 10.5 13.34 14.01'),
    rect(10, 13.5, 4, 8, R(2, p, 2)),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'chef-hat': P(2, ['pop'], pop(ALL, [12, 20], 0.1)),
  'frying-pan': P(4, ['rattle'], rattle(ALL, [11.82, 12], 1)),
  saucepan: P(4, ['rattle'], rattle(ALL, [12, 19.7], 0.8)),
  wok: P(4, ['swing'], swing([0, 1], [10, 18.5], 8)),
  whisk: P(3, ['swing'], swing(ALL, [3.63, 20.72], 10)),
  ladle: P(2, ['swing'], swing(ALL, [17, 5.5], 8)),
  spatula: P(4, ['swing'], swing(ALL, [12, 21], 10)),
  colander: P(6, ['rattle'], rattle(ALL, [12, 12], 1)),
  grater: P(3, ['rattle'], rattle(ALL, [12, 21], 1)),
  peeler: P(4, ['press'], press(ALL, [12, 12.25], 1)),
}
