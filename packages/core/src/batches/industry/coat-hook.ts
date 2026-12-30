// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, press, swing } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'coat-hook': 'industry',
  'caster-wheel': 'industry',
  'swivel-caster': 'industry',
  'furniture-leg': 'industry',
}

export const recipes: Record<string, Recipe> = {
  'coat-hook': (p) => [
    rect(3.5, 2.5, 7, 18, R(2.5, p, 3.5)),
    path('M10.5 6.5C15.5 7.5 19 6 19.5 3.5'),
    path('M10.5 12.5C13.5 12.5 13 19.5 17 19.5C19.5 19.5 20.5 17.5 20.5 15'),
    dot(7, 6),
    dot(7, 17),
  ],
  'caster-wheel': (p) => [
    path('M4 3.5L20 3.5'),
    path('M7 3.5L10 14L14 14L17 3.5'),
    round(12, 15, 6, p),
    round(12, 15, 1.5, p),
  ],
  'swivel-caster': (p) => [
    rect(4, 2.5, 12, 3, R(1, p, 1.5)),
    rect(7, 5.5, 6, 3, R(0.5, p, 1.5)),
    path('M7.15 8.35L11.5 17L15.5 17L12.85 8.35'),
    round(14, 16, 5.5, p),
    dot(14, 16),
  ],
  'furniture-leg': (p) => [
    path('M4 3L20 3'),
    rect(7.5, 3, 9, 3.5, R(0.5, p, 1.75)),
    poly(
      [
        [9, 6.5],
        [15, 6.5],
        [13.5, 19],
        [10.5, 19],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    rect(10, 19, 4, 2.5, R(0.5, p, 1.25)),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'coat-hook': P(5, ['swing'], swing(ALL, [3.5, 11.5], 6)),
  'caster-wheel': P(4, ['roll'], swing([2, 3], [12, 15], 30)),
  'swivel-caster': P(5, ['swivel'], swing(ALL, [10, 4], 10)),
  'furniture-leg': P(4, ['press'], press(ALL, [12, 3], 1)),
}
