// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, pop, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'spice-jar': 'food',
  'cooking-oil-jug': 'food',
  'mayonnaise-jar': 'food',
  'hot-sauce-bottle': 'food',
  'syrup-jug': 'food',
  'cracker-box': 'food',
  'cookie-packet': 'food',
  'chip-bag': 'food',
  'pretzel-bag': 'food',
}

export const recipes: Record<string, Recipe> = {
  'spice-jar': (p) => [
    rect(7.5, 3, 9, 4, R(1.5, p, 2)),
    rect(6, 7, 12, 14, R(3, p, 6)),
    path('M9 17c0-3.8 2.2-6 6-6 0 3.8-2.2 6-6 6z'),
    path('M9 17L12 14'),
  ],
  'cooking-oil-jug': (p) => [
    rect(6, 2.5, 4.5, 3, R(1, p, 1.5)),
    path(
      'M7 5.5C5.8 6 5 7.2 5 8.5L5 19C5 20.2 5.8 21 7 21L17 21C18.2 21 19 20.2 19 19L19 8C19 6.6 17.9 5.5 16.5 5.5L7 5.5Z',
    ),
    rect(11.5, 8, 5, 2.5, R(1.25, p, 1.25)),
    path('M12 12.5C13.5 14.2 14.3 15.5 14.3 16.6A2.3 2.3 0 0 1 9.7 16.6C9.7 15.5 10.5 14.2 12 12.5Z'),
  ],
  'mayonnaise-jar': (p) => [
    rect(6.5, 3, 11, 4, R(1.5, p, 2)),
    path(
      'M7.5 7C6 8 5.5 9 5.5 10.5L5.5 18C5.5 19.8 6.7 21 8.5 21L15.5 21C17.3 21 18.5 19.8 18.5 18L18.5 10.5C18.5 9 18 8 16.5 7',
    ),
    path('M12 10.5C13.8 10.5 15.2 13.3 15.2 15.2A3.2 3.2 0 0 1 8.8 15.2C8.8 13.3 10.2 10.5 12 10.5Z'),
  ],
  'hot-sauce-bottle': (p) => [
    rect(10, 2.5, 4, 3.5, R(1, p, 1.75)),
    path(
      'M10 5.71L10 8.5C8.5 9.5 7.5 10.5 7.5 12.5L7.5 19C7.5 20.2 8.3 21 9.5 21L14.5 21C15.7 21 16.5 20.2 16.5 19L16.5 12.5C16.5 10.5 15.5 9.5 14 8.5L14 5.71',
    ),
    path('M13.8 13C14.1 16 12.5 18.2 9.5 18.5C10.9 17.3 11.5 15.3 11.8 13C12.3 12.1 13.3 12.1 13.8 13Z'),
    path('M12.8 12.3L13.8 11'),
  ],
  'syrup-jug': (p) => [
    rect(7.5, 2.5, 6, 3, R(1, p, 1.5)),
    path(
      'M8.5 5.5L8.5 7C6 8 4.5 9.5 4.5 12L4.5 19C4.5 20.2 5.3 21 6.5 21L16.5 21C17.7 21 18.5 20.2 18.5 19L18.5 12C18.5 9.5 17 8 14.5 7L14.5 5.39',
    ),
    path('M12.5 6.8C15 4 19.5 4.5 19.5 8C19.5 9.5 18.9 10.5 18.43 11.1'),
    path('M11.5 10.5L12.5 12.7L14.5 12L13.9 14.5L15.5 15.3L12.8 17L10.2 17L7.5 15.3L9.1 14.5L8.5 12L10.5 12.7Z'),
    path('M11.5 17L11.5 18.5'),
  ],
  'cracker-box': (p) => [
    rect(3, 6.5, 13, 15, R(1, p, 6.5)),
    path('M3.3 6.8L8 2.5h13v15l-5.3 3.7M15.7 6.8L21 2.5'),
    path(
      'M5 9.5q1.5-.9 3 0q1.5-.9 3 0q1.5-.9 3 0q.9 1.5 0 3q.9 1.5 0 3q.9 1.5 0 3q-1.5.9-3 0q-1.5.9-3 0q-1.5.9-3 0q-.9-1.5 0-3q-.9-1.5 0-3q-.9-1.5 0-3z',
    ),
    dot(8, 12.5),
    dot(11, 12.5),
    dot(8, 15.5),
    dot(11, 15.5),
  ],
  'cookie-packet': () => [
    path('M4.5 12v8.5c0 .6.4 1 1 1h13c.6 0 1-.4 1-1V12L17 14l-2.5-2-2.5 2-2.5-2L7 14z'),
    path('M6.5 13.5C3.5 9 5.5 3.5 10.5 3.5C13.5 3.5 16 6 16 9.5C16 11 15.7 12 15.29 12.63'),
    path('M14.34 5.15C17.5 4 20.5 6.2 20.5 9.2C20.5 10.4 20.1 11.4 19.5 12'),
    dot(8.5, 7.5),
    dot(12, 9),
    dot(18, 8.5),
    path('M8 18L16 18'),
  ],
  'chip-bag': () => [
    path(
      'M6 3L7.5 4L9 3L10.5 4L12 3L13.5 4L15 3L16.5 4L18 3C17.7 5 17.5 6.5 18 8.5C18.7 11 18.7 13 18 15.5C17.5 17.5 17.7 19 18 21L16.5 20L15 21L13.5 20L12 21L10.5 20L9 21L7.5 20L6 21C6.3 19 6.5 17.5 6 15.5C5.3 13 5.3 11 6 8.5C6.5 6.5 6.3 5 6 3Z',
    ),
    path(
      'M8.8 13.5C8.8 11 10.8 9.2 13 9.5C14.7 9.8 15.7 11.3 15.2 13C14.6 15 12 16 10.2 15.5C9.3 15.2 8.8 14.5 8.8 13.5Z',
    ),
    path('M10.5 13C11 12 12 11.4 13.3 11.5'),
  ],
  'pretzel-bag': (p) => [
    poly(
      [
        [3.5, 2.5],
        [20.5, 2.5],
        [20.5, 21.5],
        [3.5, 21.5],
      ],
      [2, 2, 2, 2],
      p,
    ),
    path('M3.5 6L20.5 6'),
    path(
      'M12 19C8 19 6 16.5 6 13.5C6 10.8 7.5 9 9.3 9C11 9 12 10.2 12 12C12 10.2 13 9 14.7 9C16.5 9 18 10.8 18 13.5C18 16.5 16 19 12 19z',
    ),
    path('M8.19 17.95C10 14.5 14.5 14.5 14.5 11.5'),
    path('M15.81 17.95C14 14.5 9.5 14.5 9.5 11.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'spice-jar': P(4, ['rattle'], rattle(ALL, [12, 21], 1)),
  'cooking-oil-jug': P(4, ['tip'], swing(ALL, [19, 21], 7)),
  'mayonnaise-jar': P(3, ['pop'], pop(ALL, [12, 12], 0.1)),
  'hot-sauce-bottle': P(4, ['shake'], rattle(ALL, [12, 21], 1)),
  'syrup-jug': P(5, ['pour'], swing(ALL, [12, 21], -8)),
  'cracker-box': P(7, ['rattle'], rattle(ALL, [12, 21.5], 1)),
  'cookie-packet': P(7, ['rattle'], rattle(ALL, [12.5, 21.5], 1)),
  'chip-bag': P(3, ['crinkle'], pop(ALL, [12, 12], 0.1)),
  'pretzel-bag': P(5, ['rattle'], rattle(ALL, [12, 21.5], 1)),
}
