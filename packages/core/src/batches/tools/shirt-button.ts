// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, pop, swing } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'shirt-button': 'tools',
  'drawstring-cord': 'tools',
}

export const recipes: Record<string, Recipe> = {
  'shirt-button': (p) => [
    round(12, 12, 9, p),
    round(12, 12, 6, p),
    dot(10.5, 10.5),
    dot(13.5, 10.5),
    dot(10.5, 13.5),
    dot(13.5, 13.5),
  ],
  'drawstring-cord': (p) => [
    rect(3, 3, 18, 6, R(2, p, 3)),
    path('M9 6.5C9 10 6.5 11.5 7 15.5'),
    path('M15 6.5C15 10 17.5 11.5 17 15.5'),
    poly(
      [
        [5.7, 15.5],
        [8.3, 15.5],
        [8.7, 21],
        [5.3, 21],
      ],
      [1, 1, 1, 1],
      p,
    ),
    poly(
      [
        [15.7, 15.5],
        [18.3, 15.5],
        [18.7, 21],
        [15.3, 21],
      ],
      [1, 1, 1, 1],
      p,
    ),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'shirt-button': P(6, ['pop'], pop(ALL, [12, 12], 0.1)),
  'drawstring-cord': P(5, ['swing'], swing([1, 3], [9, 6], 6), swing([2, 4], [15, 6], -6)),
}
