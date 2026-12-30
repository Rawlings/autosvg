// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, on, P, type PoseSpec, press, pulse, swing, wave } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'disposable-plate': 'tools',
  'paper-cup': 'tools',
  'wooden-fork': 'tools',
  'food-picks': 'tools',
  'cling-film-roll': 'tools',
  'serving-spoon': 'tools',
  'salad-tongs': 'tools',
  'ladle-rest': 'tools',
  'chef-jacket': 'tools',
  'disposable-glove': 'tools',
}

export const recipes: Record<string, Recipe> = {
  'disposable-plate': (p) => [
    path(
      'M20.3 12C22 12.7 21 16.4 19.2 16.2C20.3 17.6 17.6 20.3 16.2 19.2C16.4 21 12.7 22 12 20.3C11.3 22 7.6 21 7.8 19.2C6.4 20.3 3.7 17.6 4.8 16.2C3 16.4 2 12.7 3.7 12C2 11.3 3 7.6 4.8 7.8C3.7 6.4 6.4 3.7 7.8 4.8C7.6 3 11.3 2 12 3.7C12.7 2 16.4 3 16.2 4.8C17.6 3.7 20.3 6.4 19.2 7.8C21 7.6 22 11.3 20.3 12z',
    ),
    round(12, 12, 5, p),
  ],
  'paper-cup': (p) => [
    rect(5, 3.5, 14, 3, R(1, p, 1.5)),
    path('M6.5 6.5L8 20C8 20.6 8.5 21 9 21L15 21C15.5 21 16 20.6 16 20L17.5 6.5'),
    path('M7 11L17 11'),
    path('M7.7 16.5L16.3 16.5'),
  ],
  'wooden-fork': () => [
    path('M8 3L8 10C8 11.5 9.5 12.5 10.5 13L10 19.5C10 21.5 14 21.5 14 19.5L13.5 13C14.5 12.5 16 11.5 16 10L16 3'),
    path('M10.7 3L10.7 8M13.3 3L13.3 8'),
  ],
  'food-picks': (p) => [
    path('M4.78 3.26L8.5 21'),
    poly(
      [
        [4.5, 3],
        [11.5, 4],
        [5.9, 9.2],
      ],
      [0.5, 0.5, 0.5],
      p,
    ),
    round(16, 6.5, 3, p),
    path('M15.4 9.5L13 21'),
  ],
  'cling-film-roll': () => [
    path('M17.5 3.5L6 3.5C2.5 3.5 2.5 11.5 6 11.5L17.5 11.5'),
    path('M17.5 3.5C14 3.5 14 11.5 17.5 11.5S21 3.5 17.5 3.5Z'),
    dot(17.5, 7.5),
    path('M5 11.3L5 21L7 19.8L9 21L11 19.8L13 21L15 19.8L16.5 21L16.5 11.5'),
  ],
  'serving-spoon': (p) => [
    path('M13 12C11 10 12 6.5 14.5 4.5S19.5 3 20.5 4S21 8 19 10.5S14.5 14 13 12Z'),
    path('M13 12L5.94 18.83'),
    round(5, 20, 1.5, p),
    path('M15.5 9.5L17.5 7'),
  ],
  'salad-tongs': () => [
    path('M10 5.5C10 2 14 2 14 5.5'),
    path('M10 5.5L7 14C4 14 2.5 17 3 19.5C3.5 21.5 6.5 21.5 7.5 19.5S8.5 15.5 7 14'),
    path('M14 5.5L17 14C19.5 14 20.5 15.5 20.5 18L20.5 21M17 14C14.5 14 13.5 15.5 13.5 18L13.5 21M17 17.5L17 21'),
  ],
  'ladle-rest': () => [
    path('M5 11L16 11C16 14.5 13.5 17 10.5 17S5 14.5 5 11Z'),
    path('M16 11L20.5 3'),
    path('M2.5 17L19.5 17C19 19.5 17 21 14.5 21L7.5 21C5 21 3 19.5 2.5 17Z'),
  ],
  'chef-jacket': () => [
    path('M8 3L3.5 6.5L3.5 13.5L7 12.5L7 21L17 21L17 12.5L20.5 13.5L20.5 6.5L16 3L12 6Z'),
    dot(10, 10),
    dot(14, 10),
    dot(10, 14),
    dot(14, 14),
    dot(10, 18),
    dot(14, 18),
  ],
  'disposable-glove': (p) => [
    path(
      'M8.5 18L8.5 13.5L5 10.5C4 9.5 5.5 7.5 7 8.5L8.5 10L8.5 5C8.5 3 11 3 11 5L11 9.5L11 4C11 2 13.8 2 13.8 4L13.8 9.5L13.8 5C13.8 3 16.5 3 16.5 5L16.5 10.5L16.5 7.5C16.5 5.5 19 5.5 19 7.5L19 14.5C19 16 18.2 17 17.5 18Z',
    ),
    rect(8.5, 18, 9, 3.5, R(1, p, 1.75)),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'disposable-plate': P(
    2,
    ['wobble'],
    on(0, [12, 12], wave(1, { n: 2, r: 8 })),
    on(1, [12, 12], pulse(1, { t: 0.2, w: 0.6, s: 0.08 })),
  ),
  'paper-cup': P(4, ['bounce'], lift(ALL, [12, 21], 1)),
  'wooden-fork': P(2, ['stab'], press(ALL, [12, 3], 1)),
  'food-picks': P(4, ['serve'], lift([0, 1], [7.77, 21], 1), lift([2, 3], [16, 21], 1.5)),
  'cling-film-roll': P(4, ['pull'], press(3, [10.75, 11.3], 1)),
  'serving-spoon': P(4, ['scoop'], swing(ALL, [12.25, 12.31], 7)),
  'salad-tongs': P(3, ['pinch'], swing(1, [12, 5.5], -5), swing(2, [12, 5.5], 5)),
  'ladle-rest': P(3, ['rest'], swing([0, 1], [10.5, 17], 5)),
  'chef-jacket': P(7, ['swing'], swing(ALL, [12, 3], 4)),
  'disposable-glove': P(2, ['wave'], swing(ALL, [11.84, 21.5], 8)),
}
