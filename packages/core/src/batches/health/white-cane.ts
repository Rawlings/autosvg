// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, swing } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'white-cane': 'health',
  'braille-cell': 'health',
  'sleep-study-cap': 'health',
}

export const recipes: Record<string, Recipe> = {
  'white-cane': (p) => [
    poly(
      [
        [6.01, 2.14],
        [10.61, 6.74],
        [8.49, 8.86],
        [3.89, 4.26],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M9.5 7.8L17.17 17.75'),
    round(18, 19, 1.5, p),
    path('M12 13.5L14.5 11.5'),
    path('M8.5 20C10.5 21.5 13 21.5 15 20.5'),
  ],
  'braille-cell': (p) => [
    rect(4.5, 2.5, 15, 19, R(3, p, 7.5)),
    round(9.5, 7, 1.5, p),
    round(14.5, 12, 1.5, p),
    round(9.5, 17, 1.5, p),
    round(9.5, 12, 1.5, p),
    dot(14.5, 7),
    dot(14.5, 17),
  ],
  'sleep-study-cap': (p) => [
    round(11, 13.5, 8, p),
    path('M3.6 10.5C8.2 9 13.7 9 18.4 10.5'),
    round(11, 5.5, 1.5, p),
    path('M6.5 14.5C7.3 15.3 8.5 15.3 9.3 14.5M12.7 14.5C13.5 15.3 14.7 15.3 15.5 14.5'),
    path('M17 2.5L21.5 2.5L17 7L21.5 7'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'white-cane': P(5, ['swing'], swing(ALL, [7, 6], 6)),
  'braille-cell': P(7, ['press'], pop([1, 2, 3, 4], [12, 12], 0.2)),
  'sleep-study-cap': P(5, ['drift'], lift(4, [19.25, 4.75], 1.5)),
}
