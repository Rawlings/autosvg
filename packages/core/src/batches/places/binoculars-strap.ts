// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, press, stagger, swing } from '../../poses/dsl.ts'
import { path, pline, poly, type Recipe, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'binoculars-strap': 'places',
  'compass-rose': 'places',
  'beach-umbrella': 'places',
  'palm-tree': 'places',
  island: 'places',
  volcano: 'places',
  bridge: 'places',
}

export const recipes: Record<string, Recipe> = {
  'binoculars-strap': (p) => [
    round(7.5, 18, 3.5, p),
    round(16.5, 18, 3.5, p),
    pline(
      [
        [4, 18],
        [6, 11.5],
        [9.5, 11.5],
        [11, 18],
      ],
      [0, 1, 1, 0],
      p,
    ),
    pline(
      [
        [13, 18],
        [14.5, 11.5],
        [18, 11.5],
        [20, 18],
      ],
      [0, 1, 1, 0],
      p,
    ),
    path('M10.21 14.5L13.79 14.5'),
    path('M5 14.5C1.5 9 4 2.5 12 2.5S22.5 9 19 14.5'),
  ],
  'compass-rose': (p) => [
    round(12, 12, 6, p),
    poly(
      [
        [12, 2.5],
        [14, 10],
        [21.5, 12],
        [14, 14],
        [12, 21.5],
        [10, 14],
        [2.5, 12],
        [10, 10],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
  ],
  'beach-umbrella': () => [
    path('M3.5 9.5C5 4.5 9 2.5 13.5 3.5S21 8.5 20.5 13.5Z'),
    path('M13.5 3.5C10.5 5 9 7.5 9.05 10.8'),
    path('M13.5 3.5C15 5.5 15.5 8.5 14.5 12'),
    path('M12 11.5L9 21'),
    path('M3.5 21L20.5 21'),
  ],
  'palm-tree': () => [
    path('M11 8C12.5 11.5 12.5 16 11 21'),
    path('M11 8C9 5 5.5 4.5 3 7.5'),
    path('M11 8C11 4.5 8.5 2.5 6 3'),
    path('M11 8C12 4 16 2.5 19 4.5'),
    path('M11 8C14.5 6.5 18.5 8 20 11.5'),
    path('M5 21L19 21'),
  ],
  island: () => [
    path('M5 18C6.5 15 9 14 12 14S17.5 15 19 18'),
    path('M12 14C12 11 12.5 9 13.5 7'),
    path('M13.5 7C11.5 5 8.5 5 6.5 7M13.5 7C14.5 4.5 17.5 3.5 19.5 5M13.5 7C16 6.5 18 8 18.5 10.5'),
    path('M2.5 19.5C4 21 5.7 21 7.3 19.5C8.8 21 10.5 21 12 19.5C13.5 21 15.2 21 16.7 19.5C18.2 21 20 21 21.5 19.5'),
  ],
  volcano: (p) => [
    pline(
      [
        [8.5, 9],
        [2.5, 21],
        [21.5, 21],
        [15.5, 9],
      ],
      [0, 1, 1, 0],
      p,
    ),
    path('M8.5 9C9.5 10.5 10.5 9 12 10.5S14.5 10 15.5 9'),
    path('M12 6L12 2.5'),
    path('M8.5 6.5L6.5 4'),
    path('M15.5 6.5L17.5 4'),
  ],
  bridge: () => [
    path('M2.5 5.5L21.5 5.5'),
    path('M2.5 9.5L21.5 9.5'),
    path('M5 18.5C5 6.5 19 6.5 19 18.5'),
    path('M2.5 9.5L2.5 18.5'),
    path('M21.5 9.5L21.5 18.5'),
    path('M7 5.5L7 9.5'),
    path('M17 5.5L17 9.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'binoculars-strap': P(6, ['swing'], swing(ALL, [12, 2.5], 6)),
  'compass-rose': P(2, ['swing'], swing(1, [12, 12], 25)),
  'beach-umbrella': P(5, ['swing'], swing([0, 1, 2, 3], [9, 21], 6)),
  'palm-tree': P(6, ['swing'], swing([1, 2, 3, 4], [11, 8], 6)),
  island: P(4, ['swing'], swing(2, [13.5, 7], 6)),
  volcano: P(5, ['flicker'], ...stagger([2, 3, 4], { x: 0, y: -1 })),
  bridge: P(7, ['press'], press(ALL, [12, 18.5], 1)),
}
