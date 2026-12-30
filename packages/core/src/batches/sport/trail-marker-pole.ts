// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, rattle, stagger, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'trail-marker-pole': 'sport',
  'ski-rack': 'sport',
  'hand-warmer': 'sport',
  'neck-gaiter': 'sport',
  'snow-gaiter': 'sport',
  'snow-shovel': 'sport',
  'ice-screw': 'sport',
  'ski-wax-iron': 'sport',
}

export const recipes: Record<string, Recipe> = {
  'trail-marker-pole': (p) => [
    pline(
      [
        [10, 19],
        [10, 5],
        [12, 2.5],
        [14, 5],
        [14, 19],
      ],
      [0, 1, 1, 1, 0],
      p,
    ),
    path('M12 6L14 8.5L12 11L10 8.5Z'),
    path('M10 13.5L14 13.5'),
    path('M2.5 21C4.5 19 7 18.5 10 19L14 19C17 18.5 19.5 19 21.5 21'),
  ],
  'ski-rack': (p) => [
    path('M6 21.5L6 5.5C6 4 5 3 3.5 2.5'),
    path('M9.5 21.5L9.5 5.5C9.5 4 8.5 3 7 2.5'),
    path('M14.5 21.5L14.5 5.5C14.5 4 15.5 3 17 2.5'),
    path('M18 21.5L18 5.5C18 4 19 3 20.5 2.5'),
    rect(2.5, 13, 19, 3.5, R(1, p, 1.75)),
  ],
  'hand-warmer': (p) => [
    rect(4.5, 10, 15, 11.5, R(4, p, 5.75)),
    path('M8 7.5C6.5 6 9.5 4.5 8 3'),
    path('M12 7.5C10.5 6 13.5 4.5 12 3'),
    path('M16 7.5C14.5 6 17.5 4.5 16 3'),
    path('M9 15.8L15 15.8'),
  ],
  'neck-gaiter': () => [
    path('M6.77 11.6C6.5 5.5 8.5 2.5 12 2.5S17.5 5.5 17.23 11.6'),
    path('M5.5 11C9 13 15 13 18.5 11L19.5 20C15.5 22 8.5 22 4.5 20Z'),
    path('M5.2 14C9.2 16 14.8 16 18.8 14'),
    path('M4.84 17C9 19 15 19 19.16 17'),
  ],
  'snow-gaiter': (p) => [
    poly(
      [
        [5.5, 2.5],
        [15.5, 2.5],
        [14.5, 13.5],
        [17.5, 18],
        [3.5, 18],
        [6.5, 13.5],
      ],
      [1, 1, 1, 1, 1, 1],
      p,
    ),
    path('M5.82 6L15.18 6'),
    path('M8.5 9L12.5 13'),
    path('M12.5 9L8.5 13'),
    path('M6.5 18L6.5 21.5L19.5 21.5C19.5 19.5 17.5 18.5 15 18'),
  ],
  'snow-shovel': (p) => [
    path('M5 12.5L19 12.5L18 20C17.8 21 17 21.5 16 21.5L8 21.5C7 21.5 6.2 21 6 20Z'),
    path('M12 17L12 6'),
    rect(8.5, 2.5, 7, 3.5, R(1.5, p, 1.75)),
  ],
  'ice-screw': (p) => [
    round(12, 5.5, 3, p),
    rect(7.5, 9, 9, 2.5, R(1, p, 1.25)),
    pline(
      [
        [10, 11.5],
        [10, 21.5],
        [12, 19.5],
        [14, 21.5],
        [14, 11.5],
      ],
      [0, 0.3, 0.3, 0.3, 0],
      p,
    ),
    path('M10 15L14 13.5'),
    path('M10 18L14 16.5'),
  ],
  'ski-wax-iron': () => [
    path('M3.5 14C3.5 10 7.5 7.5 12.5 7.5L18 7.5C19 7.5 19.5 8 19.5 9L19.5 14Z'),
    path('M8.5 8C8.5 3 16.5 3 16.5 7.5'),
    path('M19.5 11.5C22 11.5 21 6.5 21 4.5'),
    dot(7.5, 17),
    path('M2.5 19.5L18.5 19.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'trail-marker-pole': P(4, ['swing'], swing([0, 1, 2], [12, 19], 6)),
  'ski-rack': P(5, ['rattle'], rattle([0, 1, 2, 3], [12, 21.5], 0.8)),
  'hand-warmer': P(5, ['stagger'], ...stagger([1, 2, 3], { x: 0, y: -1 })),
  'neck-gaiter': P(4, ['rattle'], rattle(ALL, [12, 21.5], 0.8)),
  'snow-gaiter': P(5, ['rattle'], rattle(ALL, [11.94, 21.5], 0.8)),
  'snow-shovel': P(3, ['swing'], swing(ALL, [12, 12], 10)),
  'ice-screw': P(5, ['swing'], swing(ALL, [12, 11.79], 10)),
  'ski-wax-iron': P(5, ['rattle'], rattle([0, 1, 2], [12.35, 9.09], 0.8)),
}
