// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, swing } from '../../poses/dsl.ts'
import { path, poly, type Recipe, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'gem-tweezers': 'tools',
  'watch-hand': 'tools',
  'spring-bar-tool': 'tools',
}

export const recipes: Record<string, Recipe> = {
  'gem-tweezers': (p) => [
    poly(
      [
        [7, 5.5],
        [9, 3],
        [15, 3],
        [17, 5.5],
        [12, 11],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M7.16 5.5L16.84 5.5'),
    path('M8.5 7.2L10.5 19.5c.3 2 2.7 2 3 0L15.5 7.2'),
  ],
  'watch-hand': (p) => [round(12, 17, 2.5, p), path('M10.8 14.8L12 2.5L13.2 14.8Z'), path('M12 19.5L12 21.5')],
  'spring-bar-tool': (p) => [
    path('M17.51 3.66L16.45 4.72A2 2 45 0 0 19.28 7.55L20.34 6.49'),
    path('M16.45 7.55L13.97 10.03'),
    poly(
      [
        [12.21, 8.26],
        [15.74, 11.79],
        [8.32, 19.22],
        [4.78, 15.68],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M6.55 17.45L4.08 19.92'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'gem-tweezers': P(3, ['lift'], lift(ALL, [12, 21], 1)),
  'watch-hand': P(3, ['swing'], swing(ALL, [12, 17], 30)),
  'spring-bar-tool': P(4, ['press'], lift(ALL, [12.21, 11.79], 1)),
}
