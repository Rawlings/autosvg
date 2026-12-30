// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, press, rattle } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'canned-food': 'food',
  'jam-jar': 'food',
  'peanut-butter-jar': 'food',
  'pasta-packet': 'food',
  'rice-bag': 'food',
  'flour-sack': 'food',
  'sugar-bag': 'food',
  'salt-box': 'food',
}

export const recipes: Record<string, Recipe> = {
  'canned-food': (p) => [
    path('M5 5C5 3.5 8 2.5 12 2.5S19 3.5 19 5S16 7.5 12 7.5S5 6.5 5 5Z'),
    path('M5 5L5 19C5 20.5 8 21.5 12 21.5S19 20.5 19 19L19 5'),
    path('M5 10.5C8 12.5 16 12.5 19 10.5'),
    path('M5 17c3 2 11 2 14 0'),
    round(12, 15, 1.5, p),
  ],
  'jam-jar': (p) => [
    path('M7 8L17 8C18.5 9 19 10 19 11.5L19 19A2 2 0 0 1 17 21L7 21A2 2 0 0 1 5 19L5 11.5C5 10 5.5 9 7 8Z'),
    rect(6, 3, 12, 5, R(1, p, 2.5)),
    rect(8, 12.5, 8, 5, R(1.5, p, 2.5)),
    path('M9.5 3L9.5 8'),
    path('M14.5 3L14.5 8'),
  ],
  'peanut-butter-jar': (p) => [
    rect(5, 7, 14, 14, R(2.5, p, 7)),
    rect(6.5, 3, 11, 4, R(1, p, 2)),
    path('M12 10.5C14 10.5 14.5 12 13.5 13.5C14.5 15 14 17.5 12 17.5S9.5 15 10.5 13.5C9.5 12 10 10.5 12 10.5Z'),
    path('M12 12.5L12 15.5'),
  ],
  'pasta-packet': (p) => [
    path(
      'M5.5 3L7.5 4.5L9.5 3L12 4.5L14.5 3L16.5 4.5L18.5 3L18.5 20A1.5 1.5 0 0 1 17 21.5L7 21.5A1.5 1.5 0 0 1 5.5 20Z',
    ),
    rect(8.5, 9, 7, 9, R(1.5, p, 3.5)),
    path('M10.8 9L10.8 18'),
    path('M13.2 9L13.2 18'),
  ],
  'rice-bag': () => [
    path('M7 7.5C5 10.5 4 13.5 4 17C4 20 6 21.5 12 21.5S20 20 20 17C20 13.5 19 10.5 17 7.5Z'),
    path('M7 7.5L5.5 3C7.5 4 9.5 2 12 3S16.5 4 18.5 3L17 7.5'),
    path('M12 11C14 13.5 14 15.5 12 18C10 15.5 10 13.5 12 11Z'),
  ],
  'flour-sack': () => [
    path('M6 6C4.5 11 4 16 4.5 19.5A2 2 0 0 0 6.5 21.5L17.5 21.5A2 2 0 0 0 19.5 19.5C20 16 19.5 11 18 6Z'),
    path('M6 6L5 3h14l-1 3'),
    path('M12 18V10'),
    path('M12 14c-2 0-3-1-3-3 2 0 3 1 3 3 0-2 1-3 3-3 0 2-1 3-3 3z'),
  ],
  'sugar-bag': (p) => [
    path('M5 8L19 8L19 20A1.5 1.5 0 0 1 17.5 21.5L6.5 21.5A1.5 1.5 0 0 1 5 20Z'),
    path('M5 8l2-5h10l2 5'),
    poly(
      [
        [12, 11.5],
        [15.5, 13.3],
        [15.5, 17],
        [12, 18.8],
        [8.5, 17],
        [8.5, 13.3],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M8.5 13.3L12 15L15.5 13.3'),
    path('M12 15L12 18.8'),
  ],
  'salt-box': (p) => [
    path('M5 7.5L15 7.5L15 21L5 21Z'),
    path('M5 7.5L5 4.5C5 3 15 3 15 4.5L15 7.5'),
    path('M15 7.5L18 3.5'),
    round(10, 14.5, 3, p),
    dot(17, 8),
    dot(19, 10.5),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'canned-food': P(5, ['rattle'], rattle(ALL, [12, 21.5], 1)),
  'jam-jar': P(5, ['press'], press([1, 3, 4], [12, 8], 1)),
  'peanut-butter-jar': P(4, ['rattle'], rattle(ALL, [12, 21], 1)),
  'pasta-packet': P(4, ['rattle'], rattle(ALL, [12, 12.25], 1)),
  'rice-bag': P(3, ['rattle'], rattle(ALL, [12, 21.5], 1)),
  'flour-sack': P(4, ['press'], press(ALL, [12, 21.5], 1)),
  'sugar-bag': P(5, ['rattle'], rattle(ALL, [12, 21.5], 1)),
  'salt-box': P(6, ['rattle'], rattle([4, 5], [18, 9.25], 0.8)),
}
