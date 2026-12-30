// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { lift, P, type PoseSpec, pop, press, stagger, swing } from '../../poses/dsl.ts'
import { dot, path, poly, type Recipe, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'water-cannon': 'agriculture',
  'weather-vane': 'agriculture',
  'soil-probe': 'agriculture',
  'rain-gauge': 'agriculture',
  'field-rows': 'agriculture',
  'terraced-field': 'agriculture',
  orchard: 'agriculture',
  'vineyard-trellis': 'agriculture',
}

export const recipes: Record<string, Recipe> = {
  'water-cannon': (p) => [
    round(7, 15.5, 3, p),
    poly(
      [
        [5, 9.5],
        [14, 5],
        [15.5, 8],
        [6.5, 12.5],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M2.5 19L12 19'),
    path('M14.8 6.6C18 4 20.5 5.5 21.5 9.5'),
    dot(18.5, 10),
    dot(21, 13.5),
  ],
  'weather-vane': (p) => [
    path('M12 6.5L12 20.5'),
    path('M5 6.5L20.14 6.5'),
    poly(
      [
        [17, 4],
        [20.5, 6.5],
        [17, 9],
      ],
      [0.5, 0.5, 0.5],
      p,
    ),
    poly(
      [
        [3.5, 4],
        [7, 4],
        [8.5, 6.5],
        [7, 9],
        [3.5, 9],
        [5, 6.5],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M7 13.5L17 13.5'),
    path('M9 20.5L15 20.5'),
  ],
  'soil-probe': (p) => [
    path('M8 3L16 3'),
    path('M12 3L12 9.5'),
    poly(
      [
        [9.5, 9.5],
        [14.5, 9.5],
        [14.5, 17],
        [12, 21],
        [9.5, 17],
      ],
      [1, 1, 1, 1, 1],
      p,
    ),
    path('M12 12L12 15'),
    path('M2.5 15L6.5 15'),
    path('M17.5 15L21.5 15'),
  ],
  'rain-gauge': () => [
    path('M6 8L18 8'),
    path('M8 8L8 18C8 19.7 9.3 21 11 21L13 21C14.7 21 16 19.7 16 18L16 8'),
    path('M8 15C9.5 14 10.5 14 12 15S14.5 16 16 15'),
    path('M8 11.5L11 11.5'),
    path('M8 2.5L8 4.5M12 3.5L12 5.5M16 2.5L16 4.5'),
  ],
  'field-rows': (p) => [
    path('M2.5 9L21.5 9'),
    round(16.5, 5, 2, p),
    path('M7 12L2.5 16M10 12L6.5 21M14 12L17.5 21M17 12L21.5 16'),
    path('M12 12L12 21'),
  ],
  'terraced-field': (p) => [
    path('M2.5 7C5.5 5.5 8.5 5.5 10.5 7L10.5 11.5C13.5 10 16 10 17.5 11.5L17.5 16C19 15 20.5 15 21.5 16'),
    path('M2.5 11.5C5.5 10 8.5 10 10.5 11.5'),
    path('M2.5 16C7.5 14 13.5 14 17.5 16'),
    path('M2.5 20.5C8.5 18.5 15.5 18.5 21.5 20.5L21.5 16'),
    round(17.5, 6, 2.5, p),
  ],
  orchard: (p) => [
    round(7, 9, 4.5, p),
    round(17, 9, 4.5, p),
    path('M7 13.5L7 20'),
    path('M17 13.5L17 20'),
    path('M2.5 20L21.5 20'),
    path('M5.5 8L5.51 8ZM8.5 10.5L8.51 10.5ZM15.5 8L15.51 8ZM18.5 10.5L18.51 10.5Z'),
  ],
  'vineyard-trellis': (p) => [
    path('M4 21V3M20 3v18M4 6h16'),
    path('M12 6L12 11.5'),
    round(10, 11.5, 2, p),
    round(14, 11.5, 2, p),
    round(12, 15, 2, p),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'water-cannon': P(6, ['press'], press(1, [5.17, 12.33], 1)),
  'weather-vane': P(6, ['swing'], swing([1, 2, 3], [12, 6.5], 10)),
  'soil-probe': P(6, ['press'], press([0, 1, 2, 3], [12, 20.11], 1.5)),
  'rain-gauge': P(5, ['stagger'], ...stagger([4], { x: 0, y: 1.5 }), lift(2, [12, 15.75], 1)),
  'field-rows': P(4, ['pulse'], pop(1, [16.5, 5], 0.15)),
  'terraced-field': P(5, ['pulse'], pop(4, [17.5, 6], 0.15)),
  orchard: P(6, ['swing'], swing([0, 1, 5], [12, 20], 4)),
  'vineyard-trellis': P(5, ['swing'], swing([1, 2, 3, 4], [12, 6], 8)),
}
