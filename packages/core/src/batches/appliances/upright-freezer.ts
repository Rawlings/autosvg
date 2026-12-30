// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, flicker, lift, P, type PoseSpec, pop, swing } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'upright-freezer': 'appliances',
  'wine-cooler': 'appliances',
  'water-cooler': 'appliances',
  cooktop: 'appliances',
  'gas-stove': 'appliances',
  'toaster-oven': 'appliances',
  'waffle-maker': 'appliances',
  'electric-griddle': 'appliances',
}

export const recipes: Record<string, Recipe> = {
  'upright-freezer': (p) => [
    rect(6, 2.5, 12, 17.5, R(2, p, 6)),
    path('M8.5 20L8.5 21.5'),
    path('M15.5 20L15.5 21.5'),
    path('M8.5 5.5L8.5 9'),
    path('M12 9.5L12 16.5M9 11.2L15 14.8M9 14.8L15 11.2'),
  ],
  'wine-cooler': (p) => [
    rect(4, 2.5, 16, 19, R(2.5, p, 8)),
    rect(6.5, 5.5, 11, 13, R(1, p, 5.5)),
    path('M8.8 16L8.8 11.5C8.8 10.8 9.3 10.5 9.3 9.7L9.3 8L10.3 8L10.3 9.7C10.3 10.5 10.8 10.8 10.8 11.5L10.8 16Z'),
    path(
      'M13.2 16L13.2 11.5C13.2 10.8 13.7 10.5 13.7 9.7L13.7 8L14.7 8L14.7 9.7C14.7 10.5 15.2 10.8 15.2 11.5L15.2 16Z',
    ),
  ],
  'water-cooler': (p) => [
    path('M8.5 9L8.5 4.5C8.5 3.5 9.3 2.5 10.5 2.5L13.5 2.5C14.7 2.5 15.5 3.5 15.5 4.5L15.5 9'),
    rect(6.5, 9, 11, 12.5, R(1.5, p, 5.5)),
    path('M9.5 12.5L9.5 14.5'),
    path('M14.5 12.5L14.5 14.5'),
    path('M8 17.5L16 17.5'),
  ],
  cooktop: (p) => [
    rect(2.5, 2.5, 19, 19, R(3, p, 9.5)),
    round(8, 8, 2.5, p),
    round(16, 8, 2.5, p),
    round(8, 16, 2.5, p),
    round(16, 16, 2.5, p),
  ],
  'gas-stove': (p) => [
    rect(3, 16, 18, 5, R(1.5, p, 2.5)),
    path(
      'M7.5 2.8C8 5.3 10.8 5.8 10.8 8.3C10.8 10.3 9.3 11.3 7.5 11.3S4.2 10.3 4.2 8.3C4.2 7.1 4.8 6.3 5.5 5.6C5.7 6.8 6.3 7.3 7 7.4C6.5 5.8 6.8 4.3 7.5 2.8ZM16.5 2.8C17 5.3 19.8 5.8 19.8 8.3C19.8 10.3 18.3 11.3 16.5 11.3S13.2 10.3 13.2 8.3C13.2 7.1 13.8 6.3 14.5 5.6C14.7 6.8 15.3 7.3 16 7.4C15.5 5.8 15.8 4.3 16.5 2.8Z',
    ),
    path('M3.5 13.5L12.5 13.5M12.5 13.5L20.5 13.5M7.5 13.5L7.5 16M16.5 13.5L16.5 16'),
    dot(8, 18.5),
    dot(12, 18.5),
    dot(16, 18.5),
  ],
  'toaster-oven': (p) => [
    rect(2.5, 4, 19, 14, R(2, p, 7)),
    path('M5.5 7.5L14.5 7.5'),
    rect(5.5, 10, 9, 5, R(1, p, 2.5)),
    round(18, 8, 1, p),
    round(18, 14, 1, p),
    path('M5.5 18L5.5 20M18.5 18L18.5 20'),
  ],
  'waffle-maker': (p) => [
    rect(4, 3, 16, 9.5, R(2, p, 4.75)),
    path('M9.5 3L9.5 12.5M14.5 3L14.5 12.5M4 7.7L20 7.7'),
    path('M3 15.5L21 15.5L21 18C21 19.5 20 20.5 18.5 20.5L5.5 20.5C4 20.5 3 19.5 3 18Z'),
    path('M10 15.5L10 12.5'),
    path('M14 15.5L14 12.5'),
  ],
  'electric-griddle': (p) => [
    poly(
      [
        [5, 11],
        [19, 11],
        [21.5, 17],
        [2.5, 17],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M6.5 14C6.5 12.4 11 12.4 11 14S6.5 15.6 6.5 14ZM13 14C13 12.4 17.5 12.4 17.5 14S13 15.6 13 14Z'),
    path('M5 17v3M19 17v3'),
    path('M8.5 7.5C7.5 6.3 9.5 5.5 8.5 4M12 7.5C11 6.3 13 5.5 12 4M15.5 7.5C14.5 6.3 16.5 5.5 15.5 4'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'upright-freezer': P(5, ['chill'], swing(4, [12, 13], 30)),
  'wine-cooler': P(4, ['chill'], pop([2, 3], [12, 12], 0.1)),
  'water-cooler': P(5, ['pour'], lift([2, 3], [12, 12.5], 1)),
  cooktop: P(5, ['heat'], pop([1, 4], [12, 12], 0.15), pop([2, 3], [12, 12], 0.15)),
  'gas-stove': P(6, ['flicker'], flicker(1, [12, 11.3])),
  'toaster-oven': P(6, ['ding'], lift(ALL, [12, 20], 1)),
  'waffle-maker': P(5, ['open'], swing([0, 1], [12, 12.5], 8)),
  'electric-griddle': P(4, ['sizzle'], lift(3, [12, 7.5], 1)),
}
