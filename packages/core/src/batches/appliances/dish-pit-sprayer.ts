// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { flicker, lift, P, type PoseSpec, rattle, swing } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'dish-pit-sprayer': 'appliances',
  'glass-washer': 'appliances',
  'kebab-grill': 'appliances',
  rotisserie: 'appliances',
  'charcoal-grill': 'appliances',
  'kettle-barbecue': 'appliances',
}

export const recipes: Record<string, Recipe> = {
  'dish-pit-sprayer': (p) => [
    path('M5.5 21.5L5.5 8C5.5 1 16.5 1 16.5 8L16.5 10'),
    poly(
      [
        [14, 10],
        [19, 10],
        [20.5, 14],
        [12.5, 14],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M3.5 11L7.5 11'),
    path('M3.5 14L7.5 14'),
    path('M14.5 17L13.5 19.5'),
    path('M18.5 17L19.5 19.5'),
  ],
  'glass-washer': (p) => [
    rect(3.5, 2.5, 17, 19, R(2.5, p, 8.5)),
    path('M3.5 7L20.5 7'),
    path('M7 4.75L9 4.75'),
    path('M8.5 10L15.5 10C15.5 13 14 14.5 12 14.5S8.5 13 8.5 10Z'),
    path('M12 14.5L12 18'),
    path('M9.5 18L14.5 18'),
  ],
  'kebab-grill': (p) => [
    path('M12 2.5L12 5'),
    poly(
      [
        [6, 5],
        [18, 5],
        [14.5, 17],
        [9.5, 17],
      ],
      [2, 2, 2, 2],
      p,
    ),
    path('M7.23 9.22L14 11'),
    path('M8.39 13.18L13 14.5'),
    path('M12 17L12 19'),
    rect(6, 19, 12, 2.5, R(1, p, 1.25)),
  ],
  rotisserie: (p) => [
    path('M6.5 8C6.5 5 9 3.5 12 3.5S17.5 5 17.5 8S15 12.5 12 12.5S6.5 11 6.5 8Z'),
    path('M9.5 7.5C10.5 10 13.5 10 14.5 7.5'),
    path('M2.5 8L6.5 8'),
    pline(
      [
        [17.5, 8],
        [21.5, 8],
        [21.5, 4],
      ],
      [0, 0.5, 0],
      p,
    ),
    path('M8 16C10 17.5 9.5 20.5 7.5 20.5S5.5 18.5 8 16Z'),
    path('M16 16C18 17.5 17.5 20.5 15.5 20.5S13.5 18.5 16 16Z'),
  ],
  'charcoal-grill': (p) => [
    poly(
      [
        [3, 9],
        [21, 9],
        [18, 15],
        [6, 15],
      ],
      [2, 2, 2, 2],
      p,
    ),
    path('M7 15L5 21.5'),
    path('M17 15L19 21.5'),
    path('M5.79 19L18.21 19'),
    path('M9 6C7.5 4.5 10.5 4 9 2.5'),
    path('M15 6C13.5 4.5 16.5 4 15 2.5'),
  ],
  'kettle-barbecue': () => [
    path('M3.5 11h17c0 4-4 6.5-8.5 6.5S3.5 15 3.5 11z'),
    path('M3.5 11c0-4 4-6.5 8.5-6.5s8.5 2.5 8.5 6.5'),
    path('M10 2.5L14 2.5'),
    path('M12 2.5L12 4.5'),
    path('M8.07 16.81L6 21.5'),
    path('M15.93 16.81L18 21.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'dish-pit-sprayer': P(6, ['rattle'], rattle([4, 5], [16.5, 18.25], 1)),
  'glass-washer': P(6, ['rattle'], rattle([3, 4, 5], [12, 18], 1)),
  'kebab-grill': P(6, ['rattle'], swing([1, 2, 3], [12, 11], 6)),
  rotisserie: P(6, ['swing'], swing([0, 1], [12, 8], 12)),
  'charcoal-grill': P(6, ['flicker'], flicker([4, 5], [12, 6])),
  'kettle-barbecue': P(6, ['lift'], lift([1, 2, 3], [12, 6.75], 1.2)),
}
