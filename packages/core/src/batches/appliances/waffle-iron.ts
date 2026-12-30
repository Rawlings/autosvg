// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { P, type PoseSpec, press, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, pline, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'waffle-iron': 'appliances',
  'soft-serve-machine': 'appliances',
  'hotdog-roller': 'appliances',
  'popcorn-machine': 'appliances',
  'cotton-candy-machine': 'appliances',
  'slush-machine': 'appliances',
}

export const recipes: Record<string, Recipe> = {
  'waffle-iron': (p) => [
    rect(5, 4.5, 14, 9, R(2.5, p, 4.5)),
    path('M9.7 4.5L9.7 13.5'),
    path('M14.3 4.5L14.3 13.5'),
    path('M5 9L19 9'),
    path(
      'M7 13.5L7 16L4.5 16A1 1 0 0 0 3.5 17L3.5 19A2 2 0 0 0 5.5 21L18.5 21A2 2 0 0 0 20.5 19L20.5 17A1 1 0 0 0 19.5 16L17 16L17 13.5',
    ),
    path('M9 18.5L15 18.5'),
    pline(
      [
        [9.5, 4.5],
        [9.5, 2.5],
        [14.5, 2.5],
        [14.5, 4.5],
      ],
      [0, 1, 1, 0],
      p,
    ),
  ],
  'soft-serve-machine': (p) => [
    rect(4, 2.5, 16, 19, R(2.5, p, 8)),
    path('M4 9L20 9'),
    dot(8.5, 6),
    dot(12, 6),
    path('M10 9v3h4V9'),
    path('M9.5 18C8.5 16 10.5 15.5 11.5 15.5C11 14 13 14 13 13C15 14 14.5 15.5 13.5 15.8C15 16 15.5 17 14.5 18Z'),
    path('M10 18l2 3 2-3'),
  ],
  'hotdog-roller': (p) => [
    path('M5 5C9 4 15 4 19 5A1.8 1.8 0 0 1 19 8.5C15 9.5 9 9.5 5 8.5A1.8 1.8 0 0 1 5 5Z'),
    round(5, 12, 1.5, p),
    round(9.5, 12, 1.5, p),
    round(14.5, 12, 1.5, p),
    round(19, 12, 1.5, p),
    rect(2.5, 15.5, 19, 4.5, R(1.5, p, 2.25)),
    path('M7 17.8L9 17.8'),
  ],
  'popcorn-machine': (p) => [
    path('M3.5 8C3.5 4.5 7.5 2.5 12 2.5S20.5 4.5 20.5 8Z'),
    rect(5, 8, 14, 10, R(1, p, 5)),
    path('M7 15.5C6 13.5 8 12 9.5 13.5C9.5 11 13.5 11 14 13.5C15.5 12.5 17.5 13.5 17 15.5Z'),
    path('M4 18L20 18L20 20.5L4 20.5Z'),
    dot(7, 21),
    dot(17, 21),
  ],
  'cotton-candy-machine': () => [
    path('M2.5 14.5L21.5 14.5L19.5 19.5A2 2 0 0 1 17.6 21L6.4 21A2 2 0 0 1 4.5 19.5Z'),
    path(
      'M11 10C9 9.5 8.5 6.5 10.7 5.7C10.5 3 14 2 15.5 3.5C17.5 2.5 20.5 4.3 19.5 6.7C21.3 8.2 20 11 17.7 10.5C17.2 12.5 13.7 13 12.7 11.3C11.9 11.8 11.2 11 11 10Z',
    ),
    path('M12.5 11.5L8 17'),
  ],
  'slush-machine': (p) => [
    rect(3.5, 4, 7.5, 10, R(1.5, p, 3.75)),
    rect(13, 4, 7.5, 10, R(1.5, p, 3.75)),
    rect(2.5, 14, 19, 7, R(2, p, 3.5)),
    path('M3.5 9C5.5 7.5 8.5 10.5 11 9'),
    path('M13 9C15.5 10.5 18.5 7.5 20.5 9'),
    path('M7.25 17L7.25 19'),
    path('M16.75 17L16.75 19'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'waffle-iron': P(7, ['press'], press([0, 1, 2, 3, 6], [12, 13.5], 1)),
  'soft-serve-machine': P(7, ['press'], press([5, 6], [12.12, 21], 1)),
  'hotdog-roller': P(7, ['turn'], rattle(0, [12, 6.75], 0.8)),
  'popcorn-machine': P(6, ['boil'], rattle(2, [11.9, 15.5], 1)),
  'cotton-candy-machine': P(3, ['turn'], swing([1, 2], [8, 17], 8)),
  'slush-machine': P(7, ['boil'], rattle([3, 4], [12, 9], 0.8)),
}
