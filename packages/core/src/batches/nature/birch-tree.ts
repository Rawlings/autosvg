// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, pop, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, poly, type Recipe, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'birch-tree': 'nature',
  'willow-tree': 'nature',
  'cypress-tree': 'nature',
  bonsai: 'nature',
  'bamboo-grove': 'nature',
  'tree-stump': 'nature',
  'log-pile': 'nature',
  'firewood-bundle': 'nature',
  plank: 'nature',
  'mushroom-cluster': 'nature',
}

export const recipes: Record<string, Recipe> = {
  'birch-tree': () => [
    path(
      'M12 9.5C8.5 9.5 6 8.3 6 6.3C6 4.8 7.5 4 8.8 4C9.2 3 10.4 2.5 12 2.5S14.8 3 15.2 4C16.5 4 18 4.8 18 6.3C18 8.3 15.5 9.5 12 9.5Z',
    ),
    path('M10.02 9.36L9.5 21.5M14 9.5L14.5 21.5'),
    path('M9.88 12.5L12 12.5M14.2 15.5L12 15.5M9.7 18.5L11.7 18.5'),
  ],
  'willow-tree': () => [
    path('M3 18L3 12C3 6.5 7 2.5 12 2.5S21 6.5 21 12L21 18'),
    path('M7 9L7 17.5M17 9L17 17.5'),
    path('M12 21.5L12 14L9.5 9M12 14L14.5 9'),
    path('M7.5 21.5L16.5 21.5'),
  ],
  'cypress-tree': () => [
    path('M12 2.5C14.5 5 16 9.5 16 14C16 17 14.5 18.5 12 18.5S8 17 8 14C8 9.5 9.5 5 12 2.5Z'),
    path('M12 18.5L12 21.5'),
    path('M6 21.5L18 21.5'),
  ],
  bonsai: () => [
    path('M8 10C5 10 3.5 8.5 4 6.5C4.5 5 6 5 7 5C7.5 3 10 2.5 11.5 3.5C13 3 15 4 15 5.5C16.5 6 16.5 10 13.5 10Z'),
    path('M11 10C11 12 15 12.5 14.5 16'),
    path('M12.71 12.25C14.5 11.5 16.5 12.5 18 10.5'),
    path('M6 16L20 16L18 21L8 21Z'),
  ],
  'bamboo-grove': () => [
    path('M3 5L3 21.5M6 5L6 21.5M2.5 10.5L6 10.5M2.5 16L6 16'),
    path('M9.5 2.5L9.5 21.5M12.5 2.5L12.5 21.5M9 8L12.5 8M9 14L12.5 14'),
    path('M16 13L16 21.5M19 13L19 21.5M15.5 17L19 17'),
    path('M12.5 6C14.5 3 18.5 2.5 21.5 4C19.5 7 16 8 12.5 6Z'),
    path('M12.5 6C16 6 19.5 7.5 21 10.5C17.5 11 14 9.5 12.5 6Z'),
  ],
  'tree-stump': () => [
    path('M5 7C5 3.5 19 3.5 19 7S5 10.5 5 7Z'),
    path(
      'M5 7L5 15C5 17 4 18.5 2.5 19.5C5 20 6.5 19.5 8 18.5C9 20 15 20 16 18.5C17.5 19.5 19 20 21.5 19.5C20 18.5 19 17 19 15L19 7',
    ),
    path('M10 7L14 7'),
  ],
  'log-pile': (p) => [
    round(7, 16.5, 4, p),
    round(17, 16.5, 4, p),
    round(12, 8, 4, p),
    dot(7, 16.5),
    dot(17, 16.5),
    dot(12, 8),
  ],
  'firewood-bundle': (p) => [
    path('M5.5 7L21.5 7L21.5 20L5.5 20M9 13.5L21.5 13.5'),
    round(5.5, 10, 3, p),
    dot(5.5, 10),
    poly(
      [
        [5.5, 13.5],
        [9, 20],
        [2, 20],
      ],
      [1, 1, 1],
      p,
    ),
    path('M12.5 7L12.5 20M16 7L16 20'),
    path('M12.5 7C12.5 2 16 2 16 7'),
  ],
  plank: () => [path('M3 13.5L17 3L21 7L7 17.5Z'), path('M3 13.5L3 17L7 21L21 10.5L21 7'), path('M7 17.5L7 21')],
  'mushroom-cluster': () => [
    path('M2.5 12C3 6 6 4 9 4S15 6 15.5 12Z'),
    path('M7 12C7 15 6 18 6 20.5L12 20.5C12 18 11 15 11 12'),
    path('M14 15C14.5 11.5 16 10 18 10S21.5 11.5 21.5 15Z'),
    path('M16.5 15L16.5 20.5L19.5 20.5L19.5 15'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'birch-tree': P(3, ['swing'], swing(ALL, [12, 21.5], 4)),
  'willow-tree': P(4, ['swing'], swing([0, 1], [12, 2.5], 4)),
  'cypress-tree': P(3, ['swing'], swing(0, [12, 18.5], 5)),
  bonsai: P(4, ['swing'], swing(0, [9.95, 10], 4)),
  'bamboo-grove': P(5, ['swing'], swing(ALL, [12, 21.5], 4)),
  'tree-stump': P(3, ['pop'], pop(ALL, [12, 19.7], 0.08)),
  'log-pile': P(6, ['rattle'], rattle([2, 5], [12, 8], 0.8)),
  'firewood-bundle': P(6, ['swing'], swing(ALL, [12, 3.25], 4)),
  plank: P(3, ['rattle'], rattle(ALL, [12, 12], 0.8)),
  'mushroom-cluster': P(4, ['bob'], pop([2, 3], [17.75, 20.5], 0.12)),
}
