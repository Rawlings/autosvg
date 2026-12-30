// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, pop, rattle, swing } from '../../poses/dsl.ts'
import { path, poly, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'oil-cruet': 'tools',
  'toothpick-holder': 'tools',
  'pepper-grinder': 'tools',
  'wine-list': 'tools',
}

export const recipes: Record<string, Recipe> = {
  'oil-cruet': () => [
    path('M10 9L10 4.5L14 4.5L14 9C17 10.2 19 12.5 19 15.5C19 19 16 21 12 21S5 19 5 15.5C5 12.5 7 10.2 10 9Z'),
    path('M5.2 14L18.8 14'),
    path('M10 6L5.5 3.5'),
    path('M14 5.5C17.5 5.5 18.5 7 17.29 11.19'),
  ],
  'toothpick-holder': (p) => [
    poly(
      [
        [6.5, 12],
        [17.5, 12],
        [16, 20.5],
        [8, 20.5],
      ],
      [2, 2, 2, 2],
      p,
    ),
    path('M9 12L6.5 3.5'),
    path('M12 12L12 3'),
    path('M15 12L17.5 3.5'),
  ],
  'pepper-grinder': () => [
    path('M8.5 9C8.5 6 10 4.5 12 4.5S15.5 6 15.5 9Z'),
    path('M8.5 9L15.5 9L14.5 12.5C14 15 16 17 16 21L8 21C8 17 10 15 9.5 12.5Z'),
    path('M12 2.5L12 4.5'),
  ],
  'wine-list': (p) => [
    rect(4.5, 2.5, 15, 19, R(2, p, 7.5)),
    path('M8 2.5L8 21.5'),
    path('M11 7L16.5 7C16.5 10 15.5 11.5 13.75 11.5S11 10 11 7Z'),
    path('M13.75 11.5L13.75 16.5'),
    path('M11.5 16.5L16 16.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'oil-cruet': P(4, ['swing'], swing(ALL, [12, 21], 8)),
  'toothpick-holder': P(4, ['rattle'], rattle([1, 2, 3], [12, 12], 0.8)),
  'pepper-grinder': P(3, ['swing'], swing([0, 2], [12, 5.75], 12)),
  'wine-list': P(5, ['pop'], pop([2, 3, 4], [13.75, 11.75], 0.1)),
}
