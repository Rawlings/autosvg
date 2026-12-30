// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, flicker, lift, P, type PoseSpec, stagger, swing } from '../../poses/dsl.ts'
import { path, pline, type Recipe } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'camping-stove': 'places',
  'deck-chair': 'places',
  waterfall: 'places',
  cottage: 'places',
}

export const recipes: Record<string, Recipe> = {
  'camping-stove': (p) => [
    path('M7 16.5C7 14.5 9 13.5 12 13.5S17 14.5 17 16.5L17 19.5A1.5 1.5 0 0 1 15.5 21L8.5 21A1.5 1.5 0 0 1 7 19.5Z'),
    path('M12 13.5L12 10.5'),
    pline(
      [
        [6, 8],
        [8.5, 10.5],
        [15.5, 10.5],
        [18, 8],
      ],
      [0, 1, 1, 0],
      p,
    ),
    path('M12 2.5C13.5 4 14.5 5.1 14.5 6.3A2.5 2.2 0 0 1 9.5 6.3C9.5 5.1 10.5 4 12 2.5Z'),
  ],
  'deck-chair': () => [
    path('M4.5 4.5L7 3.5C8 9.5 12.5 13 20 12.5L20 15C12 16.5 5.5 12.5 4.5 4.5Z'),
    path('M8.15 12.14L5 21'),
    path('M10.88 14.03L18 21'),
    path('M15.5 15.3L9 21'),
  ],
  waterfall: () => [
    path('M2.5 4.5C6.5 4.5 8 6 8 9.5L8 16'),
    path('M21.5 4.5C17.5 4.5 16 6 16 9.5L16 16'),
    path('M11 5L11 13'),
    path('M13 9L13 16'),
    path('M5 20C5 18 8.5 17.5 9.5 19.5C10 17 14 17 14.5 19.5C15.5 17.5 19 18 19 20'),
  ],
  cottage: (p) => [
    path('M2.5 12.5C5.5 11 6.5 4.5 12 4.5S18.5 11 21.5 12.5Z'),
    pline(
      [
        [5, 12.5],
        [5, 20.5],
        [19, 20.5],
        [19, 12.5],
      ],
      [0, 1, 1, 0],
      p,
    ),
    path('M9.5 20.5L9.5 17A2.5 2.5 0 0 1 14.5 17L14.5 20.5'),
    pline(
      [
        [16, 6.15],
        [16, 3],
        [18.5, 3],
        [18.5, 9],
      ],
      [0, 1, 1, 0],
      p,
    ),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'camping-stove': P(4, ['flicker'], flicker(3, [12, 8.5])),
  'deck-chair': P(4, ['rock'], swing(ALL, [11, 20], 4)),
  waterfall: P(5, ['flicker'], ...stagger([2, 3], { x: 0, y: 1 })),
  cottage: P(4, ['bounce'], lift(ALL, [12, 20.5], 1)),
}
