// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, pop, press, swing } from '../../poses/dsl.ts'
import { dot, path, poly, type Recipe, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'muster-point-sign': 'safety',
  'wet-floor-sign': 'safety',
  'absorbent-boom': 'safety',
}

export const recipes: Record<string, Recipe> = {
  'muster-point-sign': (p) => [
    path('M3 3L7 7M3.5 7L7 7L7 3.5M21 3L17 7M17 3.5L17 7L20.5 7'),
    path('M3 21L7 17M3.5 17L7 17L7 20.5M21 21L17 17M17 20.5L17 17L20.5 17'),
    round(12, 10.5, 2, p),
    path('M8.5 16.5C8.5 14.5 10 13 12 13S15.5 14.5 15.5 16.5'),
  ],
  'wet-floor-sign': (p) => [
    poly(
      [
        [9, 3],
        [15, 3],
        [20, 21],
        [4, 21],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    dot(13.5, 8),
    path('M9 11.5L12 10.5L13.5 14L16 14.5M12 12L11 15.5L8.5 18'),
    path('M14 18L15.5 18'),
  ],
  'absorbent-boom': () => [
    path('M3 11C3 17 7 20.5 12 20.5S21 17 21 11L16.5 11C16.5 14 14.5 16 12 16S7.5 14 7.5 11Z'),
    path('M7.7 15.3L5.34 17.7M16.3 15.3L18.66 17.7'),
    path('M12 3C13.5 5 15 6.8 15 8.5A3 3 0 0 1 9 8.5C9 6.8 10.5 5 12 3Z'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'muster-point-sign': P(4, ['pop'], pop([2, 3], [12, 12.5], 0.15)),
  'wet-floor-sign': P(4, ['swing'], swing(ALL, [12, 21], 4)),
  'absorbent-boom': P(3, ['press'], press(2, [12, 11.5], 1)),
}
