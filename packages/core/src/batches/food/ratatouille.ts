// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  ratatouille: 'food',
  croquembouche: 'food',
  'pate-terrine': 'food',
  'tortilla-espanola': 'food',
  'salted-cod': 'food',
  'doner-kebab': 'food',
  dolma: 'food',
}

export const recipes: Record<string, Recipe> = {
  ratatouille: () => [
    path('M2.5 10.5L21.5 10.5C21 15 17 18 12 18S3 15 2.5 10.5Z'),
    path('M4.5 10.5A4.5 4.5 0 0 1 13.5 10.5'),
    path('M11 6.5A4.5 4.5 0 0 1 17.5 10.5'),
    path('M14.25 6.2A4.5 4.5 0 0 1 20 10.5'),
  ],
  croquembouche: (p) => [
    round(6, 17.5, 3, p),
    round(12, 17.5, 3, p),
    round(18, 17.5, 3, p),
    round(9, 12.5, 3, p),
    round(15, 12.5, 3, p),
    round(12, 7, 3, p),
  ],
  'pate-terrine': () => [
    path('M2.5 19L2.5 10C2.5 4 14 4 14 10L14 19Z'),
    path('M8.5 5.6L16.5 5.6C19.5 5.6 21.5 7.6 21.5 10.1L21.5 16L14 19'),
    dot(6.5, 11.5),
    dot(10, 14),
    dot(6.5, 15.5),
  ],
  'tortilla-espanola': () => [
    path(
      'M12 12.5L20.5 9.5C21.2 9.3 21.5 9.8 21.5 10.3L21.5 14.8C21.5 17.8 17.2 20 12 20S2.5 17.8 2.5 14.8L2.5 9.8C2.5 6.8 6.8 4.5 12 4.5C15.5 4.5 18 5.3 19.5 6.5',
    ),
    path('M2.5 9.8C2.5 12.8 6.8 15 12 15C14 15 15.8 14.7 17 14.2'),
    path('M12 9.5L19.5 6.5'),
  ],
  'salted-cod': () => [
    path(
      'M10.5 6L8 2.5L16 2.5L13.5 6C16.5 8.5 20.5 15 20.5 19.5C18.5 18.5 17 19.5 16.5 21.5C15 19.5 13.5 19.5 12 21C10.5 19.5 9 19.5 7.5 21.5C7 19.5 5.5 18.5 3.5 19.5C3.5 15 7.5 8.5 10.5 6Z',
    ),
    path('M12 6L12 17'),
    path('M12 11L8.5 13.5'),
    path('M12 11L15.5 13.5'),
    path('M12 15L8.5 17'),
    path('M12 15L15.5 17'),
  ],
  'doner-kebab': () => [
    path('M12 2.5L12 5'),
    path('M5.5 5L18.5 5L15 17.5L9 17.5Z'),
    path('M6.78 9.56L14 11'),
    path('M7.89 13.53L13.5 14.5'),
    path('M12 17.5L12 21'),
    path('M6 21L18 21'),
  ],
  dolma: (p) => [
    poly(
      [
        [12, 2.5],
        [14.5, 5.5],
        [18, 5],
        [17, 8],
        [18.5, 10.5],
        [13.5, 10],
        [12, 11],
        [10.5, 10],
        [5.5, 10.5],
        [7, 8],
        [6, 5],
        [9.5, 5.5],
      ],
      [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
      p,
    ),
    path('M12 10.79L12 6.5'),
    rect(2.5, 14, 9, 7, R(3.5, p, 3.5)),
    rect(12.5, 14, 9, 7, R(3.5, p, 3.5)),
    path('M5.5 14L8.5 21'),
    path('M15.5 14L18.5 21'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  ratatouille: P(4, ['lift'], lift([1, 2, 3], [12.25, 8.25], 1)),
  croquembouche: P(6, ['pop'], pop(ALL, [12, 20.5], 0.1)),
  'pate-terrine': P(5, ['pop'], pop(ALL, [12, 19], 0.1)),
  'tortilla-espanola': P(3, ['pop'], pop(ALL, [12, 12.25], 0.1)),
  'salted-cod': P(6, ['swing'], swing(ALL, [12, 2.5], 6)),
  'doner-kebab': P(6, ['rattle'], rattle([1, 2, 3], [12, 11.25], 0.8)),
  dolma: P(6, ['rattle'], rattle([0, 1], [12, 6.93], 0.8)),
}
