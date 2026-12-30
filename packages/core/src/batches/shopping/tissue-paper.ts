// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { on, P, type PoseSpec, pulse, swing } from '../../poses/dsl.ts'
import { path, poly, type Recipe } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'tissue-paper': 'shopping',
  'shredded-filler': 'shopping',
}

export const recipes: Record<string, Recipe> = {
  'tissue-paper': (p) => [
    poly(
      [
        [5, 10],
        [19, 10],
        [20, 21],
        [4, 21],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M7 10L5 4L10 7L12 2.5L14.5 7L19 4L17 10'),
    path('M9 13.5C9 17.5 15 17.5 15 13.5'),
  ],
  'shredded-filler': (p) => [
    poly(
      [
        [3, 13],
        [21, 13],
        [19, 21],
        [5, 21],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M4.5 13L6.5 8L9 11.5L12 7L14.5 11.5L17.5 8L19.5 13'),
    path('M5 6L7.5 3.5L10 5.5L13 3L16 5.5L19 3.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'tissue-paper': P(3, ['rustle'], swing(1, [12, 10], 5), on(2, [12, 15], pulse(1, { t: 0.3, w: 0.6, y: 0.8 }))),
  'shredded-filler': P(
    3,
    ['rustle'],
    on(1, [12, 13], pulse(1, { t: 0, w: 0.6, y: -1 })),
    on(2, [12, 4.5], pulse(1, { t: 0.3, w: 0.6, y: -0.8 })),
  ),
}
