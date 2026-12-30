// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, press, swing } from '../../poses/dsl.ts'
import { path, poly, type Recipe } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'planting-bar': 'tools',
  'fish-trap': 'tools',
}

export const recipes: Record<string, Recipe> = {
  'planting-bar': (p) => [
    path('M6 3L12 3'),
    path('M9 3L9 13'),
    poly(
      [
        [7, 13],
        [11, 13],
        [9, 21.5],
      ],
      [0.5, 0.5, 0.5],
      p,
    ),
    path('M3 13L7.5 13'),
    path('M14 21L21 21'),
    path('M17.5 21L17.5 14.5'),
    path('M17.5 17C17.5 15 19 13.5 21.5 13.5C21.5 16 20 17 17.5 17Z'),
    path('M17.5 14.5C17.5 12.5 16 11 13.5 11C13.5 13.5 15 14.5 17.5 14.5Z'),
  ],
  'fish-trap': () => [
    path('M7 5.5L17 5.5C23 5.5 23 18.5 17 18.5L7 18.5C1 18.5 1 5.5 7 5.5Z'),
    path('M3.3 8.14C6 9 9 10.5 10 12C9 13.5 6 15 3.3 15.86'),
    path('M12.5 12C14.5 9 17 9.5 18.5 12C17 14.5 14.5 15 12.5 12ZM18.5 12L20 10.5L20 13.5Z'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'planting-bar': P(8, ['press'], press([0, 1, 2, 3], [7.5, 19.83], 1)),
  'fish-trap': P(3, ['swing'], swing(ALL, [12, 5.5], 5)),
}
