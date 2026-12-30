// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, rattle, swing } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'milk-can': 'garden',
  'egg-carton': 'garden',
  wheat: 'garden',
  'orchard-ladder': 'garden',
  'harvest-basket': 'garden',
  'feed-sack': 'garden',
  'fence-post': 'garden',
  'water-pump': 'garden',
  well: 'garden',
}

export const recipes: Record<string, Recipe> = {
  'milk-can': (p) => [
    rect(7.5, 2.5, 9, 2.5, R(1, p, 1.25)),
    path(
      'M9 5L9 8C7.2 9.2 6 10.5 6 12.5L6 19.5C6 20.6 6.9 21.5 8 21.5L16 21.5C17.1 21.5 18 20.6 18 19.5L18 12.5C18 10.5 16.8 9.2 15 8L15 5',
    ),
    path('M9 6.5C5.5 5.8 4 8.5 6.2 11.17'),
    path('M15 6.5C18.5 5.8 20 8.5 17.8 11.17'),
    path('M6 17.5L18 17.5'),
  ],
  'egg-carton': () => [
    path('M3 10.5L21 10.5L19.5 17.5L4.5 17.5Z'),
    path('M4 10.5C4 5.5 8.5 5.5 9.3 10.5C10.1 5.5 13.9 5.5 14.7 10.5C15.5 5.5 20 5.5 20 10.5'),
  ],
  wheat: () => [
    path('M12 21L12 9'),
    path('M12 9C10 7.5 10 5 12 3C14 5 14 7.5 12 9Z'),
    path('M12 14C8.5 14 6.5 12 6.5 9C10 9 12 11 12 14Z'),
    path('M12 14C15.5 14 17.5 12 17.5 9C14 9 12 11 12 14Z'),
    path('M12 19C8.5 19 6.5 17 6.5 14C10 14 12 16 12 19Z'),
    path('M12 19C15.5 19 17.5 17 17.5 14C14 14 12 16 12 19Z'),
  ],
  'orchard-ladder': () => [
    path('M7.8 3.5L3 20.5'),
    path('M9.8 3.5L11.8 20.5'),
    path('M6.7 7.5L10.25 7.5M5.45 12L10.8 12M4.15 16.5L11.35 16.5'),
    path('M9.8 3.5L18.5 20.5'),
    path(
      'M18 6.3C19.2 5.3 21.2 6.1 21.2 8.1S19.5 12 18 11.1C16.5 12 14.8 10.1 14.8 8.1S16.8 5.3 18 6.3ZM18 6.3C18 5.2 18.5 4.4 19.5 4',
    ),
  ],
  'harvest-basket': (p) => [
    poly(
      [
        [3, 13],
        [21, 13],
        [18.5, 21.5],
        [5.5, 21.5],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M5 13C5 0 19 0 19 13'),
    path(
      'M12 9.8C10.2 8.5 7.2 9.2 7.2 12L7.2 13M12 9.8C13.8 8.5 16.8 9.2 16.8 12L16.8 13M12 9.8C12 8.5 12.5 7.6 13.5 7',
    ),
    path('M4.2 17L19.8 17M9 13L9 17M15 13L15 17M12 17L12 21.5'),
  ],
  'feed-sack': (p) => [
    path('M6 6C8 7 16 7 18 6L17 9C19 13 19.5 16 18.5 21L5.5 21C4.5 16 5 13 7 9Z'),
    pline(
      [
        [6, 6],
        [7, 3],
        [12, 4.5],
        [17, 3],
        [18, 6],
      ],
      [0, 0.5, 0.5, 0.5, 0],
      p,
    ),
    path('M9 14L15 14'),
    path('M10 17L14 17'),
  ],
  'fence-post': () => [
    path('M4.5 20L4.5 7.5L6 4.5L7.5 7.5L7.5 20Z'),
    path('M10.5 20L10.5 7.5L12 4.5L13.5 7.5L13.5 20Z'),
    path('M16.5 20L16.5 7.5L18 4.5L19.5 7.5L19.5 20Z'),
    path('M2.75 10L4.5 10M7.5 10L10.5 10M13.5 10L16.5 10M19.5 10L21.25 10'),
    path('M2.75 16L4.5 16M7.5 16L10.5 16M13.5 16L16.5 16M19.5 16L21.25 16'),
  ],
  'water-pump': () => [
    path('M8 21V9c0-4 6-4 6 0v12'),
    path('M11 6L11 3.5M13.5 3.5L10 3.5C7 3.5 5 6.5 3.5 11.5'),
    path('M14 10.5L16 10.5C19 10.5 21 12.5 21 15.5L18.5 15.5C18.5 14 17.5 13 16 13L14 13'),
    path('M19.75 17C20.55 18 21.25 18.8 21.25 19.5A1.5 1.5 0 0 1 18.25 19.5C18.25 18.8 18.95 18 19.75 17Z'),
    path('M5 21L17 21M8 16.5L14 16.5'),
  ],
  well: (p) => [
    poly(
      [
        [3, 8],
        [12, 2.5],
        [21, 8],
      ],
      [0.5, 0.5, 0.5],
      p,
    ),
    path('M6.5 8L6.5 16M17.5 8L17.5 16'),
    path('M12 8L12 10.5M9.5 10.5L14.5 10.5L13.8 13.7L10.2 13.7Z'),
    rect(3.5, 16, 17, 5, R(1.5, p, 2.5)),
    path('M3.5 18.5L20.5 18.5M9 16L9 18.5M15 18.5L15 21'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'milk-can': P(5, ['rattle'], rattle(ALL, [12, 21.5], 0.8)),
  'egg-carton': P(2, ['bounce'], lift(1, [12, 10.5], 1)),
  wheat: P(6, ['swing'], swing(ALL, [12, 21], 8)),
  'orchard-ladder': P(5, ['swing'], swing(4, [18, 4], 8)),
  'harvest-basket': P(4, ['swing'], swing(ALL, [12, 3.25], 6)),
  'feed-sack': P(4, ['pop'], pop(ALL, [12, 21], 0.1)),
  'fence-post': P(5, ['rattle'], rattle(ALL, [12, 20], 0.8)),
  'water-pump': P(5, ['swing'], swing(1, [11, 4], 12)),
  well: P(5, ['bounce'], lift(2, [12, 8], 1)),
}
