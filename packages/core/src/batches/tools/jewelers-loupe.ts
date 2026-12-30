// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { lift, P, type PoseSpec, pop, swing } from '../../poses/dsl.ts'
import { path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'jewelers-loupe': 'tools',
  'ring-mandrel': 'tools',
  'ring-sizer': 'tools',
}

export const recipes: Record<string, Recipe> = {
  'jewelers-loupe': (p) => [
    round(9.5, 14.5, 7, p),
    round(9.5, 14.5, 3.5, p),
    path('M14.5 9.5C14 5.5 16 2.5 18.5 2.5C20 2.5 21.5 4 21.5 5.5C21.5 8 18.5 10 14.5 9.5Z'),
  ],
  'ring-mandrel': (p) => [
    poly(
      [
        [10.5, 2.5],
        [13.5, 2.5],
        [15.5, 16],
        [8.5, 16],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    rect(10, 16, 4, 5.5, R(1.5, p, 2)),
    rect(6.5, 8.5, 11, 3, R(1.5, p, 1.5)),
  ],
  'ring-sizer': (p) => [
    round(12, 9.5, 7, p),
    round(12, 9.5, 4.5, p),
    path('M5 20L19 20'),
    path('M5 18.5L5 21.5'),
    path('M19 18.5L19 21.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'jewelers-loupe': P(3, ['swing'], swing(2, [14.5, 9.5], 15)),
  'ring-mandrel': P(3, ['bounce'], lift(2, [12, 10], 1.2)),
  'ring-sizer': P(5, ['pop'], pop([0, 1], [12, 9.5], 0.1)),
}
