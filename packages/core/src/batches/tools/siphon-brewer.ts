// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, press, rattle, swing } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'siphon-brewer': 'tools',
  aeropress: 'tools',
  'gooseneck-kettle': 'tools',
  'cold-drip-tower': 'tools',
  'coffee-scoop': 'tools',
  'steam-wand': 'tools',
  'cup-sleeve': 'tools',
  'cup-carrier': 'tools',
  'cup-dispenser': 'tools',
  'syrup-pump': 'tools',
}

export const recipes: Record<string, Recipe> = {
  'siphon-brewer': (p) => [
    path('M8.5 2.5L15.5 2.5L15.5 6.5C15.5 8.5 13.5 9 13 11L11 11C10.5 9 8.5 8.5 8.5 6.5Z'),
    round(12, 15.5, 4.5, p),
    path('M12 11L12 17'),
    path('M8.8 18.7L6.5 21.5'),
    path('M15.2 18.7L17.5 21.5'),
  ],
  aeropress: (p) => [
    rect(6.5, 2.5, 11, 2.5, R(1, p, 1.25)),
    path('M10 5L10 7.5'),
    path('M14 5L14 7.5'),
    rect(8, 7.5, 8, 8, R(1, p, 4)),
    path('M5 15.5L19 15.5'),
    path('M7.5 18L15 18L14.7 20C14.6 21 14 21.5 13 21.5L9.5 21.5C8.5 21.5 7.9 21 7.8 20Z'),
    path('M13 11L16 11'),
  ],
  'gooseneck-kettle': () => [
    path('M9.5 8.5L18.5 8.5L20.5 19.5C20.7 20.5 20 21 19 21L9 21C8 21 7.3 20.5 7.5 19.5Z'),
    path('M8.1 16.5C4 15.5 6.5 8.5 3 7'),
    path('M10.5 8.5C10.5 5 17.5 5 17.5 8.5'),
    path('M14 3L14 5.88'),
  ],
  'cold-drip-tower': (p) => [
    path('M4 2.5L4 21.5'),
    path('M20 2.5L20 21.5'),
    round(12, 6, 3.5, p),
    path('M12 9.5L12 12C9 12.5 15 13.5 12 14C9 14.5 15 15.5 12 16'),
    poly(
      [
        [9.5, 16],
        [14.5, 16],
        [16, 21.5],
        [8, 21.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M2.5 21.5L21.5 21.5'),
    path('M4 2.5L20 2.5'),
  ],
  'coffee-scoop': (p) => [
    path('M2.5 10.5L14 10.5C14 15 11.5 18 8.25 18C5 18 2.5 15 2.5 10.5Z'),
    path('M4.5 10.5C4.5 4 12 4 12 10.5'),
    rect(14, 9.5, 7.5, 3, R(1.5, p, 1.5)),
    path('M9.5 7C9.5 8.5 7 7.5 7 9'),
  ],
  'steam-wand': (p) => [
    rect(3.5, 2.5, 8, 5, R(1.5, p, 2.5)),
    path('M11.5 5L14 5C15.5 5 16 6 16 7.5L14.5 16'),
    path('M6.5 10.5L18 11L17 20C16.8 21 16 21.5 15 21.5L11 21.5C10 21.5 9.2 21 9 20L8.5 12.5Z'),
    path('M17.8 13C22 13 22 18.5 17.17 18.49'),
    path('M5 14L3.5 13.5'),
    path('M6 17.5L4.5 18.5'),
  ],
  'cup-sleeve': (p) => [
    poly(
      [
        [5, 5],
        [19, 5],
        [16.5, 21.5],
        [7.5, 21.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
    rect(4, 2.5, 16, 2.5, R(1, p, 1.25)),
    poly(
      [
        [5.5, 10],
        [18.5, 10],
        [17.5, 17],
        [6.5, 17],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M9 11.5L9.5 15.5'),
    path('M12 11.5L12 15.5'),
    path('M15 11.5L14.5 15.5'),
  ],
  'cup-carrier': (p) => [
    poly(
      [
        [2.5, 14.5],
        [21.5, 14.5],
        [19.5, 21.5],
        [4.5, 21.5],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M4 14.5L3.5 9L9 9L8.5 14.5Z'),
    path('M15.5 14.5L15 9L20.5 9L20 14.5Z'),
    rect(2.5, 6.5, 7.5, 2.5, R(1, p, 1.25)),
    rect(14, 6.5, 7.5, 2.5, R(1, p, 1.25)),
    path('M12 6L12 14.5'),
    round(12, 4.5, 1.5, p),
  ],
  'cup-dispenser': (p) => [
    rect(7, 2.5, 10, 14, R(2, p, 5)),
    pline(
      [
        [7, 6.5],
        [12, 9],
        [17, 6.5],
      ],
      [0, 1, 0],
      p,
    ),
    pline(
      [
        [7, 11],
        [12, 13.5],
        [17, 11],
      ],
      [0, 1, 0],
      p,
    ),
    poly(
      [
        [8, 16.5],
        [16, 16.5],
        [14.8, 21.5],
        [9.2, 21.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
  ],
  'syrup-pump': (p) => [
    path('M11 9L15 9C15 10.5 18 11 18 13.5L18 19C18 20.3 17 21 16 21L10 21C9 21 8 20.3 8 19L8 13.5C8 11 11 10.5 11 9Z'),
    rect(10, 6.5, 6, 2.5, R(0.8, p, 1.25)),
    path('M13 6.5L13 3.5'),
    path('M16.5 3.5L9 3.5C7.5 3.5 6.5 4 6.5 5.5'),
    path('M8 15L18 15'),
    path('M8 18L18 18'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'siphon-brewer': P(5, ['lift'], lift(0, [12, 11], 1)),
  aeropress: P(7, ['press'], press([0, 1, 2], [12, 2.5], 1.5)),
  'gooseneck-kettle': P(4, ['swing'], swing(ALL, [3, 21], -10)),
  'cold-drip-tower': P(7, ['lift'], lift(2, [12, 9.5], 1)),
  'coffee-scoop': P(4, ['rattle'], rattle([1, 3], [8.25, 10.5], 0.8)),
  'steam-wand': P(6, ['rattle'], rattle([4, 5], [4.75, 16], 0.8)),
  'cup-sleeve': P(6, ['lift'], lift([2, 3, 4, 5], [12, 13.5], 1)),
  'cup-carrier': P(7, ['swing'], swing(ALL, [12, 3], 5)),
  'cup-dispenser': P(4, ['press'], press(3, [12, 16.5], 1.2)),
  'syrup-pump': P(6, ['press'], press([2, 3], [11.5, 6.5], 1)),
}
