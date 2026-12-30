// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, on, P, type PoseSpec, ramp, swing, withStates } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'lockout-hasp': 'safety',
  'danger-tag': 'safety',
}

export const recipes: Record<string, Recipe> = {
  'lockout-hasp': (p) => [
    path('M10.5 3C7.5 3.5 6 5.5 6 7.5S8 12 10.5 12L13.5 12C16 12 18 9.5 18 7.5S16.5 3.5 13.5 3'),
    path('M10.5 3L10.5 6.5'),
    path('M13.5 3L13.5 6.5'),
    rect(4.5, 12, 15, 9, R(2.5, p, 4.5)),
    round(9, 16.5, 1.5, p),
    round(15, 16.5, 1.5, p),
  ],
  'danger-tag': (p) => [
    poly(
      [
        [8.5, 2.5],
        [15.5, 2.5],
        [19, 6.5],
        [19, 21.5],
        [5, 21.5],
        [5, 6.5],
      ],
      [1.5, 1.5, 1.5, 1.5, 1.5, 1.5],
      p,
    ),
    round(12, 6.5, 1.5, p),
    path('M12 11L12 15'),
    dot(12, 18),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'lockout-hasp': withStates(
    P(6, ['swing', 'open'], swing([0, 1, 2], [12, 12], 10), on([0, 1], [10, 12], ramp(2, { r: -25 }))),
    ['open'],
  ),
  'danger-tag': P(4, ['swing'], swing(ALL, [12, 6.5], 10)),
}
