// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, press, stagger, swing } from '../../poses/dsl.ts'
import { path, poly, type Recipe } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  pho: 'food',
  'banh-mi': 'food',
  satay: 'food',
  'pad-thai': 'food',
}

export const recipes: Record<string, Recipe> = {
  pho: () => [
    path('M2.5 11.5L21.5 11.5C21.5 16.5 17.5 20.5 12 20.5S2.5 16.5 2.5 11.5Z'),
    path('M11 11.5L19 3'),
    path('M14.5 11.5L21 5.5'),
    path('M6 9.5C5 8 7 6.5 6 4.5'),
    path('M10 9.5C9 8 11 6.5 10 4.5'),
    path('M5 14.5Q7 16 8.5 14.5T12 14.5'),
  ],
  'banh-mi': () => [
    path('M3 17.5C1 14.5 6 10.5 11 8S20 4 21 6S19 12 14 15.5S4.5 20 3 17.5Z'),
    path('M3.07 14.26Q5.5 15 6 13Q8 13.5 9 11.5Q11 12 12 10Q14 10.5 15 8.5Q17 9 18 7Q20 7.5 20.79 5.68'),
    path('M9 15L10.73 17.47'),
    path('M13.5 12.5L15.13 14.67'),
  ],
  satay: (p) => [
    path('M3 15.5L15.5 3'),
    path('M8.5 21L21 8.5'),
    poly(
      [
        [4.3, 11.02],
        [11.37, 3.95],
        [14.91, 7.48],
        [7.84, 14.55],
      ],
      [2, 2, 2, 2],
      p,
    ),
    poly(
      [
        [9.8, 16.52],
        [16.87, 9.45],
        [20.41, 12.98],
        [13.34, 20.05],
      ],
      [2, 2, 2, 2],
      p,
    ),
    path('M7.66 7.66L11.2 11.2'),
    path('M13.16 13.16L16.7 16.7'),
  ],
  'pad-thai': () => [
    path('M2.5 16.5L21.5 16.5C20.5 19 18.5 20.5 15.5 20.5L8.5 20.5C5.5 20.5 3.5 19 2.5 16.5Z'),
    path('M4 16.5C4 12 8 9.5 12 9.5S20 12 20 16.5'),
    path('M7 14.5Q9 11.5 11 14.5T15 14.5Q16 13 17.5 13.5'),
    path('M14.5 6.5C17 3.5 20 3.5 21 4.5C20.5 7.5 18 9 14.5 6.5Z'),
    path('M9 8C9 6.5 10 5 11.5 5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  pho: P(6, ['boil'], ...stagger([3, 4], { x: 0, y: -1.2 })),
  'banh-mi': P(4, ['press'], press(ALL, [11.87, 11.98], 0.8)),
  satay: P(6, ['rattle'], swing(ALL, [3, 21], 8)),
  'pad-thai': P(5, ['toss'], lift([2, 3, 4], [14, 9.95], 1)),
}
