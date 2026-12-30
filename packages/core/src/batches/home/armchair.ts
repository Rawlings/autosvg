// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, press, swing } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  armchair: 'home',
  recliner: 'home',
  'dining-table': 'home',
  'coffee-table': 'home',
  desk: 'home',
  'office-chair': 'home',
  'bar-stool': 'home',
  wardrobe: 'home',
  dresser: 'home',
  nightstand: 'home',
}

export const recipes: Record<string, Recipe> = {
  armchair: (p) => [
    pline(
      [
        [5, 9.63],
        [5, 4],
        [19, 4],
        [19, 9.63],
      ],
      [0, 3, 3, 0],
      p,
    ),
    path('M3 11.5C3 9 7 9 7 11.5V13.5H17V11.5C17 9 21 9 21 11.5V17C21 17.6 20.6 18 20 18H4C3.4 18 3 17.6 3 17Z'),
    path('M5.5 18L5.5 20.5'),
    path('M18.5 18L18.5 20.5'),
  ],
  recliner: (p) => [
    path('M3 4.5C2.6 2.9 5.8 2.3 6.2 4L8.5 11H9.8C9.8 9 16.5 9 16.5 11.5V18H6.5z'),
    path('M9.5 13.5L16.5 13.5'),
    poly(
      [
        [18.2, 15.5],
        [19.8, 11],
        [21.5, 11.7],
        [19.8, 16.5],
      ],
      [0.8, 0.8, 0.8, 0.8],
      p,
    ),
    path('M16.5 16L18.86 16'),
    path('M8 18L8 21'),
    path('M15 18L15 21'),
  ],
  'dining-table': (p) => [
    path('M3 4L3 20'),
    pline(
      [
        [3, 13],
        [7, 13],
        [7, 20],
      ],
      [0, 1, 0],
      p,
    ),
    path('M21 4L21 20'),
    pline(
      [
        [21, 13],
        [17, 13],
        [17, 20],
      ],
      [0, 1, 0],
      p,
    ),
    path('M8 9L16 9'),
    path('M12 9L12 20'),
  ],
  'coffee-table': (p) => [
    rect(3, 9.5, 18, 3, R(1, p, 1.5)),
    path('M5.5 12.5L4.5 18.5'),
    path('M18.5 12.5L19.5 18.5'),
    path('M7 6L11 6L11 7.5C11 8.5 10.2 9.5 9 9.5S7 8.5 7 7.5Z'),
    path('M14 9.5L18 9.5'),
  ],
  desk: (p) => [
    path('M2.5 6L21.5 6'),
    path('M4.5 6L4.5 18'),
    rect(13, 6, 7, 9, R(1.5, p, 3.5)),
    path('M19 15L19 18'),
    path('M15.5 10.5L17.5 10.5'),
  ],
  'office-chair': (p) => [
    rect(8, 3, 8, 7.5, R(2.5, p, 3.75)),
    rect(7, 13, 10, 2.5, R(1.25, p, 1.25)),
    pline(
      [
        [4, 9.5],
        [4, 14],
        [7, 14],
      ],
      [0, 1, 0],
      p,
    ),
    pline(
      [
        [20, 9.5],
        [20, 14],
        [17, 14],
      ],
      [0, 1, 0],
      p,
    ),
    path('M12 15.5L12 18.5'),
    path('M7 21L12 18.5L17 21'),
  ],
  'bar-stool': (p) => [
    rect(7, 3.5, 10, 3, R(1.5, p, 1.5)),
    path('M9 6.5L6.5 20.5'),
    path('M15 6.5L17.5 20.5'),
    path('M7.7 14L16.3 14'),
  ],
  wardrobe: (p) => [
    rect(5, 3, 14, 16, R(2, p, 7)),
    path('M12 3L12 19'),
    path('M9.5 10L9.5 12'),
    path('M14.5 10L14.5 12'),
    path('M7 19L7 21'),
    path('M17 19L17 21'),
  ],
  dresser: (p) => [
    rect(3.5, 4.5, 17, 13, R(2, p, 6.5)),
    path('M3.5 11L20.5 11'),
    path('M10 7.7L14 7.7'),
    path('M10 14.3L14 14.3'),
    path('M6 17.5L6 20'),
    path('M18 17.5L18 20'),
  ],
  nightstand: (p) => [
    poly(
      [
        [10, 3],
        [14, 3],
        [15.5, 7.5],
        [8.5, 7.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M12 7.5L12 11'),
    rect(6, 11, 12, 8, R(1.5, p, 4)),
    path('M10.5 15L13.5 15'),
    path('M8 19L8 21'),
    path('M16 19L16 21'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  armchair: P(4, ['press'], press(ALL, [12, 20.5], 0.8)),
  recliner: P(6, ['recline'], swing([2, 3], [16.5, 16], 18)),
  'dining-table': P(6, ['press'], press([4, 5], [12, 20], 0.8)),
  'coffee-table': P(5, ['lift'], lift(3, [9, 9.5], 1)),
  desk: P(5, ['press'], press(ALL, [12, 18], 0.8)),
  'office-chair': P(6, ['swing'], swing(0, [12, 11], 8)),
  'bar-stool': P(4, ['rattle'], swing(ALL, [12, 20.5], 4)),
  wardrobe: P(6, ['press'], press(ALL, [12, 21], 0.8)),
  dresser: P(6, ['press'], press(ALL, [12, 20], 0.8)),
  nightstand: P(6, ['pop'], pop(0, [12, 7], 0.12)),
}
