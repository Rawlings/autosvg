// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { on, P, type PoseSpec, pulse } from '../../poses/dsl.ts'
import { path, poly, type Recipe } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'ice-luge': 'holidays',
}

export const recipes: Record<string, Recipe> = {
  'ice-luge': (p) => [
    poly(
      [
        [3, 2.5],
        [15, 9.5],
        [15, 14.5],
        [3, 14.5],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M6 14.5L6 20.5'),
    path('M12 14.5L12 20.5'),
    path('M5.5 7.5C8.5 7.5 8.5 11.5 12 11.5S15 10.5 17.5 12'),
    poly(
      [
        [17, 15],
        [21.5, 15],
        [20.5, 20.5],
        [18, 20.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'ice-luge': P(
    5,
    ['pour'],
    on(3, [11.5, 9.75], pulse(1, { y: 1 })),
    on(4, [19.25, 20.5], pulse(1, { t: 0.3, w: 0.6, s: 0.12 })),
  ),
}
