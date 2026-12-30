// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { on, P, type PoseSpec, press, ramp, withStates } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'ring-box': 'shopping',
}

export const recipes: Record<string, Recipe> = {
  'ring-box': (p) => [
    rect(3.5, 14.5, 17, 7, R(2, p, 3.5)),
    path('M5 14.5V5C5 3.8 5.8 3 7 3H17C18.2 3 19 3.8 19 5V14.5'),
    round(12, 12, 2.5, p),
    poly(
      [
        [10.2, 7.5],
        [11, 6],
        [13, 6],
        [13.8, 7.5],
        [12, 9.5],
      ],
      [0.3, 0.3, 0.3, 0.3, 0.3],
      p,
    ),
    dot(12, 18),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'ring-box': withStates(P(5, ['press', 'closed'], press([2, 3], [12, 10.25], 1), on([1, 2, 3], ramp(2, { a: -1 }))), [
    'closed',
  ]),
}
