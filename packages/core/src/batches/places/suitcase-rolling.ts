// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, flicker, lift, P, type PoseSpec, pop, press, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'suitcase-rolling': 'places',
  'travel-bag': 'places',
  'backpack-hiking': 'places',
  'tent-dome': 'places',
  campfire: 'places',
  'sleeping-bag': 'places',
  'hiking-boot': 'places',
  'trail-sign': 'places',
  'mountain-flag': 'places',
}

export const recipes: Record<string, Recipe> = {
  'suitcase-rolling': (p) => [
    rect(6, 6, 12, 12, R(2.5, p, 6)),
    pline(
      [
        [9, 6],
        [9, 2.5],
        [15, 2.5],
        [15, 6],
      ],
      [0, 1.5, 1.5, 0],
      p,
    ),
    path('M9.5 9.5L9.5 14.5'),
    path('M14.5 9.5L14.5 14.5'),
    dot(8.5, 21),
    dot(15.5, 21),
  ],
  'travel-bag': (p) => [
    rect(3, 9, 18, 11, R(3, p, 5.5)),
    path('M8.5 9V7.5a2.5 2.5 0 0 1 2.5-2.5h2a2.5 2.5 0 0 1 2.5 2.5V9'),
    path('M7.5 9L7.5 20'),
    path('M16.5 9L16.5 20'),
  ],
  'backpack-hiking': (p) => [
    path('M7 10.5c0-3.5 2-5 5-5s5 1.5 5 5V19c0 1.1-.9 2-2 2H9c-1.1 0-2-.9-2-2z'),
    rect(7.5, 2.5, 9, 3, R(1.5, p, 1.5)),
    pline(
      [
        [9, 21],
        [9, 14.5],
        [15, 14.5],
        [15, 21],
      ],
      [0, 1.5, 1.5, 0],
      p,
    ),
    pline(
      [
        [7, 12],
        [4.5, 13],
        [4.5, 18],
        [7, 19],
      ],
      [0, 1.5, 1.5, 0],
      p,
    ),
    pline(
      [
        [17, 12],
        [19.5, 13],
        [19.5, 18],
        [17, 19],
      ],
      [0, 1.5, 1.5, 0],
      p,
    ),
  ],
  'tent-dome': () => [
    path('M2.5 19C2.5 11 6.5 6 12 6s9.5 5 9.5 13z'),
    path('M8 19c0-5 1.5-9 4-9s4 4 4 9'),
    path('M12 6L12 4'),
  ],
  campfire: (p) => [
    path(
      'M12 3C13 5.5 16.8 6.8 16.8 9.8C16.8 11.9 14.6 13 12 13S7.2 11.9 7.2 9.8C7.2 8.5 8 7.3 9.1 6.5C9.1 7.8 9.8 8.5 10.8 8.6C10.2 6.5 10.8 4.8 12 3Z',
    ),
    poly(
      [
        [4, 12.81],
        [21.12, 18.37],
        [20.19, 21.22],
        [3.07, 15.66],
      ],
      [1.6, 1.6, 1.6, 1.6],
      p,
    ),
    path('M12 15.5L18 13.5C21 12.5 22 16 19.5 16.5L17.14 17.08'),
    path('M7.17 17L4.5 18C2 18.94 3 22 5.5 21L12.13 18.6'),
  ],
  'sleeping-bag': () => [
    path(
      'M12 2.5C16 2.5 18.5 5 18.5 9C18.5 12 17.2 16 16.5 19.5C16.2 21 14.5 21.5 12 21.5S7.8 21 7.5 19.5C6.8 16 5.5 12 5.5 9C5.5 5 8 2.5 12 2.5Z',
    ),
    path('M12 5.5C14.2 5.5 15.5 6.8 15.5 8.8S14.2 12 12 12S8.5 10.8 8.5 8.8S9.8 5.5 12 5.5Z'),
    path('M12 12L12 21.5'),
    path('M10.5 15L13.5 15M10.5 18L13.5 18'),
  ],
  'hiking-boot': (p) => [
    pline(
      [
        [4, 17.5],
        [4, 4],
        [13, 4],
        [13, 10],
        [20.5, 13],
        [20.5, 17.5],
      ],
      [0, 2, 2, 2, 2, 0],
      p,
    ),
    path('M4 17.5L20.5 17.5'),
    path('M4 17.5L4 20.5L7 20.5L8.5 19L10 20.5L13.5 20.5L15 19L16.5 20.5L20.5 20.5L20.5 17.5'),
    path('M10 8L13 8'),
    path('M10 11.5L13 11.5'),
  ],
  'trail-sign': (p) => [
    path('M12 2.5L12 21.5'),
    poly(
      [
        [5, 5],
        [17, 5],
        [19.5, 7.5],
        [17, 10],
        [5, 10],
      ],
      [1, 1, 1, 1, 1],
      p,
    ),
    poly(
      [
        [19, 13],
        [7, 13],
        [4.5, 15.5],
        [7, 18],
        [19, 18],
      ],
      [1, 1, 1, 1, 1],
      p,
    ),
  ],
  'mountain-flag': (p) => [
    poly(
      [
        [2.5, 21],
        [10, 9],
        [13.5, 14],
        [15.5, 11.5],
        [21.5, 21],
      ],
      [1, 1, 1, 1, 1],
      p,
    ),
    path('M10 9.81L10 3'),
    path('M10 3h6l-1.5 2 1.5 2h-6'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'suitcase-rolling': P(6, ['rattle'], swing(ALL, [12, 21.5], 5)),
  'travel-bag': P(4, ['lift'], lift(ALL, [12, 20], 1)),
  'backpack-hiking': P(5, ['bounce'], lift(ALL, [12, 21], 1)),
  'tent-dome': P(3, ['pop'], pop(ALL, [12, 19], 0.08)),
  campfire: P(4, ['flicker'], flicker(0, [12, 11])),
  'sleeping-bag': P(4, ['pop'], pop(ALL, [12, 12], 0.08)),
  'hiking-boot': P(5, ['press'], press(ALL, [12.25, 20.5], 1)),
  'trail-sign': P(3, ['swing'], swing(1, [12, 7.5], 6)),
  'mountain-flag': P(3, ['flicker'], flicker(2, [10, 5])),
}
