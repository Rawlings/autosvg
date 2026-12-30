// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, press, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  stove: 'food',
  'range-hood': 'food',
  'coffee-maker': 'food',
  'espresso-cup': 'food',
  teapot: 'food',
  'french-press': 'food',
  mixer: 'food',
  'food-processor': 'food',
  'air-fryer': 'food',
}

export const recipes: Record<string, Recipe> = {
  stove: (p) => [
    rect(3.5, 6, 17, 15.5, R(2, p, 7.75)),
    path('M5.5 3.5L10 3.5'),
    path('M14 3.5L18.5 3.5'),
    path('M3.5 10.5L20.5 10.5'),
    dot(7.5, 8.5),
    dot(12, 8.5),
    dot(16.5, 8.5),
    rect(6.5, 13.5, 11, 5, R(1, p, 2.5)),
  ],
  'range-hood': (p) => [
    poly(
      [
        [9, 3],
        [15, 3],
        [15, 9],
        [21, 14],
        [21, 16],
        [3, 16],
        [3, 14],
        [9, 9],
      ],
      [1, 1, 1, 1, 1, 1, 1, 1],
      p,
    ),
    path('M8 21C7 19.8 9 19 8 18'),
    path('M12 21C11 19.8 13 19 12 18'),
    path('M16 21C15 19.8 17 19 16 18'),
  ],
  'coffee-maker': (p) => [
    rect(3.5, 2.5, 16, 5.5, R(1.5, p, 2.75)),
    path('M6 8L6 19'),
    rect(3.5, 19, 17, 2.5, R(1, p, 1.25)),
    path('M10 11.5h7c1.2 2.2 1.2 5 0 7.5h-7c-1.2-2.5-1.2-5.3 0-7.5z'),
    path('M17.6 13C21 12.8 21 17.3 17.6 17'),
    path('M13.5 8L13.5 11.5'),
  ],
  'espresso-cup': () => [
    path('M6.5 10L16.5 10L16.5 12.5C16.5 15.5 14.5 17.5 11.5 17.5S6.5 15.5 6.5 12.5Z'),
    path('M16.5 11.5C20.5 11 20.5 15.5 15.7 15.5'),
    path('M4.5 20.5L18.5 20.5'),
    path('M9.5 7C8.5 5.8 10.5 5 9.5 3.5'),
    path('M13.5 7C12.5 5.8 14.5 5 13.5 3.5'),
  ],
  teapot: () => [
    path('M6.5 10L16.5 10C18.5 13 18 20 15 20L8 20C5 20 4.5 13 6.5 10Z'),
    path('M9 7.5L14 7.5'),
    path('M11.5 7.5L11.5 4.5'),
    path('M17.16 11.37C21.8 11 21.8 17.5 16 17.5'),
    path('M5.45 12.91C4 12 4 9 2.5 8'),
  ],
  'french-press': (p) => [
    rect(6, 8, 11, 13, R(2, p, 5.5)),
    path('M17 11L18.5 11A1.5 1.5 0 0 1 20 12.5L20 16.5A1.5 1.5 0 0 1 18.5 18L17 18'),
    path('M5 8L18 8'),
    path('M11.5 8L11.5 3'),
    path('M9 3L14 3'),
    path('M6 15L17 15'),
  ],
  mixer: (p) => [
    path(
      'M3.5 7.5C3.5 5 6.5 3.5 10.5 3.5L15 3.5C18.5 3.5 20.5 5 20.5 7.5S18.5 11 16 11L6.5 11C4.5 11 3.5 9.5 3.5 7.5Z',
    ),
    path('M8.5 11L8.5 13.5'),
    path('M4 13.5L13 13.5C13 16.5 11.2 19 8.5 19S4 16.5 4 13.5Z'),
    path('M16.5 11L15.5 19'),
    path('M20.38 8.47L19.5 19'),
    rect(3, 19, 18, 2.5, R(1.25, p, 1.25)),
  ],
  'food-processor': (p) => [
    poly(
      [
        [5, 15.5],
        [18, 15.5],
        [19, 21.5],
        [4, 21.5],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    poly(
      [
        [5, 8],
        [17, 8],
        [16, 15.5],
        [6, 15.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
    pline(
      [
        [7.5, 8],
        [7.5, 3],
        [12.5, 3],
        [12.5, 8],
      ],
      [0, 1, 1, 0],
      p,
    ),
    path('M6.5 3L13.5 3'),
    path('M16.8 9.47C22 8.7 22 14.5 16.14 14.48'),
    path('M11 10.5L11 15.5M11 11.8C12.6 11.5 13.9 12 14.5 13M11 13.8C9.4 14.1 8.1 13.6 7.5 12.6'),
    dot(11.5, 18.5),
  ],
  'air-fryer': (p) => [
    path('M3.5 19.5V11C3.5 6.3 7 3 12 3s8.5 3.3 8.5 8v8.5c0 1.1-.9 2-2 2h-13c-1.1 0-2-.9-2-2z'),
    path('M3.5 12L20.5 12'),
    rect(10, 12, 4, 6, R(1.5, p, 2)),
    round(12, 7.5, 2, p),
  ],
}

export const poses: Record<string, PoseSpec> = {
  stove: P(8, ['pop'], pop([1, 2], [12, 3.5], 0.15)),
  'range-hood': P(4, ['lift'], lift([1, 2, 3], [12, 19.5], 1)),
  'coffee-maker': P(6, ['press'], press([3, 4], [14.63, 19], 0.8)),
  'espresso-cup': P(5, ['lift'], lift([3, 4], [11.5, 5.25], 1)),
  teapot: P(5, ['swing'], swing(ALL, [11.5, 20], 8)),
  'french-press': P(6, ['press'], press([3, 4], [11.5, 5.5], 1.2)),
  mixer: P(6, ['rattle'], rattle(ALL, [12, 21.5], 0.8)),
  'food-processor': P(7, ['rattle'], rattle(ALL, [12.45, 21.5], 1)),
  'air-fryer': P(4, ['rattle'], rattle(ALL, [12, 21.5], 0.8)),
}
