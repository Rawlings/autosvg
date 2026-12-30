// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, on, P, type PoseSpec, pop, ramp, rattle, swing, withStates } from '../../poses/dsl.ts'
import { path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'walk-in-cooler': 'appliances',
  'blast-chiller': 'appliances',
  'gastro-fridge': 'appliances',
  'wine-fridge': 'appliances',
  'kitchen-hood': 'appliances',
  'pressure-fryer': 'appliances',
  'dough-mixer': 'appliances',
  'planetary-mixer': 'appliances',
}

export const recipes: Record<string, Recipe> = {
  'walk-in-cooler': (p) => [
    rect(2.5, 3, 19, 18, R(2, p, 9)),
    rect(12, 6.5, 6.5, 14.5, R(0.5, p, 3.25)),
    path('M15.5 12.5L15.5 14.5'),
    path('M7.5 8L7.5 15M4.5 9.8L10.5 13.2M10.5 9.8L4.5 13.2'),
  ],
  'blast-chiller': (p) => [
    rect(4, 2.5, 16, 19, R(2, p, 8)),
    path('M4 7.5L20 7.5'),
    path('M10 5L14 5'),
    path('M14 11L14 18M11 12.8L17 16.2M17 12.8L11 16.2'),
    path('M6.5 12.5L8.5 12.5'),
    path('M6.5 16.5L8.5 16.5'),
  ],
  'gastro-fridge': (p) => [
    rect(3.5, 2.5, 17, 17, R(1.5, p, 8.5)),
    path('M3.5 7L20.5 7'),
    path('M12 7L12 19.5'),
    path('M9 11L9 15'),
    path('M15 11L15 15'),
    path('M6 19.5L6 21.5M18 19.5L18 21.5'),
  ],
  'wine-fridge': (p) => [
    rect(4, 2.5, 16, 19, R(2.5, p, 8)),
    path('M10.5 6L13.5 6L13.5 9C14.7 9.8 15.3 10.8 15.3 12.5L15.3 18L8.7 18L8.7 12.5C8.7 10.8 9.3 9.8 10.5 9Z'),
    path('M17 6L17 9'),
  ],
  'kitchen-hood': (p) => [
    rect(9, 2.5, 6, 9, R(1, p, 3)),
    poly(
      [
        [9, 11.5],
        [15, 11.5],
        [21, 17.5],
        [3, 17.5],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    rect(3, 17.5, 18, 4, R(1, p, 2)),
    path('M8 19.5L10 19.5'),
  ],
  'pressure-fryer': (p) => [
    path('M5 9.5C5 6.5 8 5 12 5S19 6.5 19 9.5Z'),
    path('M12 5L12 2.5'),
    path('M8.5 2.5L15.5 2.5'),
    rect(5, 9.5, 14, 9.5, R(1.5, p, 4.75)),
    round(12, 14, 2, p),
    path('M7 19L7 21.5M17 19L17 21.5'),
  ],
  'dough-mixer': () => [
    path('M9 3L17 3C19.5 3 21 4.5 21 7L21 21.5L15 21.5L15 8L9 8Z'),
    path('M3 13L14 13C14 17 12 19.5 8.5 19.5S3 17 3 13Z'),
    path('M9 8C6.5 9 11 10.5 8.5 11.5'),
    path('M8.5 19.5L8.5 21.5'),
    path('M3 21.5L15 21.5'),
  ],
  'planetary-mixer': () => [
    path('M5 3L16 3C19 3 20 5 20 7L20 21.5L15 21.5L15 8L5 8Z'),
    path('M8.5 8L8.5 10'),
    path('M8.5 10C6.5 11 6 13.5 7 14.5L10 14.5C11 13.5 10.5 11 8.5 10Z'),
    path('M3 14.5L14 14.5C14 18 12 20 8.5 20S3 18 3 14.5Z'),
    path('M5 21.5L20 21.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'walk-in-cooler': withStates(
    P(4, ['rattle', 'open'], rattle(3, [7.5, 11.5], 1), on([1, 2], [18.5, 13.75], ramp(2, { s: -0.3 }))),
    ['open'],
  ),
  'blast-chiller': P(6, ['rattle'], rattle([4, 5], [7.5, 14.5], 1)),
  'gastro-fridge': P(6, ['rattle'], rattle(ALL, [12, 21.5], 1)),
  'wine-fridge': P(3, ['rattle'], rattle(1, [12, 18], 1)),
  'kitchen-hood': P(4, ['pulse'], pop([1, 2], [12, 11.5], 0.1)),
  'pressure-fryer': P(6, ['rattle'], rattle([1, 2], [12, 3.75], 1)),
  'dough-mixer': P(5, ['swing'], swing(2, [9, 8], 10)),
  'planetary-mixer': P(5, ['swing'], swing([1, 2], [8.5, 8], 10)),
}
