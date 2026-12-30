// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, press, swing } from '../../poses/dsl.ts'
import { path, poly, type Recipe, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'terracotta-warrior': 'design',
  'screen-print-frame': 'design',
  'papercraft-fan': 'design',
}

export const recipes: Record<string, Recipe> = {
  'terracotta-warrior': (p) => [
    path('M8.5 9L8.5 8.5C8.5 6.5 10 5 12 5S15.5 6.5 15.5 8.5L15.5 9C15.5 10.8 14 12.2 12 12.2S8.5 10.8 8.5 9Z'),
    round(14.5, 4.5, 1.5, p),
    path('M10.5 9.5L13.5 9.5'),
    poly(
      [
        [3.5, 15],
        [8, 14],
        [16, 14],
        [20.5, 15],
        [19, 21.5],
        [5, 21.5],
      ],
      [2, 2, 2, 2, 2, 2],
      p,
    ),
    path('M8 14L8 21.5'),
    path('M16 14L16 21.5'),
    path('M8 17.5L16 17.5'),
  ],
  'screen-print-frame': (p) => [
    poly(
      [
        [5, 11.5],
        [19, 11.5],
        [21.5, 21],
        [2.5, 21],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    poly(
      [
        [8, 14.5],
        [16, 14.5],
        [17, 18],
        [7, 18],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M10.5 2.5L13.5 2.5L13.5 6L17 6L17 9L7 9L7 6L10.5 6Z'),
  ],
  'papercraft-fan': (p) => [
    path('M12 19L2.5 10L5.5 9L6.5 5.5L9.5 6L12 3L14.5 6L17.5 5.5L18.5 9L21.5 10Z'),
    path('M12 19L6.24 6.42'),
    path('M12 19L12 3'),
    path('M12 19L17.76 6.42'),
    round(12, 20, 1.5, p),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'terracotta-warrior': P(7, ['press'], press(ALL, [12, 12.25], 0.5)),
  'screen-print-frame': P(3, ['press'], press(2, [12, 5.75], 1.5)),
  'papercraft-fan': P(5, ['swing'], swing(ALL, [12, 21.5], 6)),
}
