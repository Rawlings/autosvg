// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, flicker, lift, P, type PoseSpec, pop, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, poly, type Recipe, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'lunar-eclipse': 'space',
  'earth-globe': 'space',
  'mars-planet': 'space',
  'jupiter-planet': 'space',
  'saturn-planet': 'space',
  asteroid: 'space',
  meteor: 'space',
  meteorite: 'space',
  'comet-nucleus': 'space',
  'shooting-star': 'space',
}

export const recipes: Record<string, Recipe> = {
  'lunar-eclipse': (p) => [
    round(12, 12, 9.5, p),
    path('M15.5 3.2C10.5 7.5 10.5 16.5 15.5 20.8'),
    path('M14.2 10L19.8 6.58M14 14.5L20 10.7M15.5 17.5L18 16'),
    round(7.5, 9.5, 1.5, p),
    dot(8, 15.5),
  ],
  'earth-globe': (p) => [
    round(12, 12, 9.5, p),
    path('M8 3.4C7.5 5.5 9.5 6 10.5 7.5C10 9.5 7.5 8.5 6.5 10S4 11.5 2.7 10'),
    path(
      'M11 11.5C13 11 14.5 12 15.5 13.5C15.5 15 13.5 15.5 13 17S12 18.5 11 18C10.5 16.5 11.5 16 10.5 15S9 12 11 11.5Z',
    ),
    path('M15.16 3.04C14.5 5.5 15.5 7.5 17.5 7.5S19 10.5 21.4 10.2'),
  ],
  'mars-planet': (p) => [
    round(12, 12, 9.5, p),
    path('M7.5 3.6C9 7 15 7 16.5 3.6'),
    path('M5.5 12.5C7.5 10.5 9 12.5 11.5 12S15.5 9.5 16 11.5S13.5 13.5 13 15.5S10 16.5 9.5 15S6 14.5 5.5 12.5Z'),
    dot(16, 17),
  ],
  'jupiter-planet': (p) => [
    round(12, 12, 9.5, p),
    path('M3.6 7.5L20.4 7.5'),
    path('M2.5 12L21.5 12'),
    round(15, 16.5, 2, p),
    path('M3.6 16.5L9 16.5'),
  ],
  'saturn-planet': (p) => [
    round(12, 12, 6, p),
    path('M6.6 9.5C4 10.5 2.2 12.2 2.8 13.8C3.8 16.2 9 16 14 14.2S22.2 9.8 21.2 7.8C20.6 6.5 18.5 6.3 15.86 7.41'),
  ],
  asteroid: (p) => [
    path(
      'M9 3.5C12 2.5 15 4.5 17.5 5.5C20.5 7 21.5 10 20.5 13C21 16.5 18 20 14.5 20C12 21.5 8 20.5 6 18.5C3 17 2.5 13 4 10.5C4.5 7 6 4.5 9 3.5Z',
    ),
    round(9.5, 10, 2.5, p),
    round(14.5, 15, 2, p),
    dot(16, 9),
  ],
  meteor: (p) => [
    path('M5 11C6.5 9.5 10 9.5 12 11C14 13 14.5 15.5 13 18C11 21 7 21.5 4.5 19.5C2.5 17 3 13 5 11Z'),
    path('M5.5 10.5C9.5 6 14.5 3.5 21 3C19 5 18.5 6.5 19 8C17.5 8.5 16.5 9.5 17 11.5C15.5 12 14.5 13 13.83 14.46'),
    round(7.5, 14.5, 1.5, p),
    dot(10, 17.5),
  ],
  meteorite: (p) => [
    poly(
      [
        [8, 17.5],
        [6.5, 13.5],
        [9.5, 10],
        [14, 10.5],
        [17, 13.5],
        [15.5, 17.5],
      ],
      [1, 1, 1, 1, 1, 1],
      p,
    ),
    path('M2.5 17L5 17C7 21.5 17 21.5 19 17L21.5 17'),
    path('M12.5 7L15 3.5'),
    path('M17 9L20.5 5.5'),
    path('M9.55 10.12L11 13.5L13.5 14.5'),
  ],
  'comet-nucleus': (p) => [
    path(
      'M3.5 14C3.5 11 6.5 9.5 9 11C9.5 8.5 12 7.5 14.5 8C17.5 9 17.5 12.5 15.5 13.5C18 15.5 17 20.5 12.5 20.5C8.5 21 3.5 18 3.5 14Z',
    ),
    path('M9.5 6.5L8.5 3.5'),
    path('M16 6L17.5 3'),
    path('M18.5 10.5L21 9.5'),
    round(7.5, 15, 1.5, p),
    dot(13, 17),
  ],
  'shooting-star': (p) => [
    poly(
      [
        [15, 8],
        [16.8, 12.6],
        [21.7, 12.8],
        [17.9, 15.9],
        [19.1, 20.7],
        [15, 18],
        [10.9, 20.7],
        [12.1, 15.9],
        [8.3, 12.8],
        [13.2, 12.6],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M3.5 3.5L8.5 8.5'),
    path('M9.5 3.5L11.5 5.5'),
    path('M3.5 9.5L5.5 11.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'lunar-eclipse': P(5, ['pass'], lift([1, 2], [15.88, 12], 1)),
  'earth-globe': P(4, ['turn'], swing([1, 2, 3], [12.05, 10.67], 14)),
  'mars-planet': P(4, ['turn'], swing([1, 2, 3], [11, 10.55], 14)),
  'jupiter-planet': P(5, ['turn'], lift(3, [15, 16.5], 1.2)),
  'saturn-planet': P(2, ['tilt'], swing(ALL, [12, 12], 8)),
  asteroid: P(4, ['tumble'], swing(ALL, [12.03, 11.97], 12)),
  meteor: P(4, ['flicker'], flicker(1, [13, 9])),
  meteorite: P(5, ['impact'], rattle([0, 4], [11.74, 17.5], 0.8)),
  'comet-nucleus': P(6, ['vent'], pop([1, 2, 3], [10.5, 14], 0.1)),
  'shooting-star': P(4, ['shoot'], lift(ALL, [12.18, 11.79], 1)),
}
