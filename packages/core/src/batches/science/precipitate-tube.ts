// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, pop, rattle, stagger, swing } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'precipitate-tube': 'science',
  'layered-liquid': 'science',
  'crystal-growing-jar': 'science',
  'chemical-reaction-foam': 'science',
  'ring-compound': 'science',
  'polymer-chain': 'science',
  'water-molecule': 'science',
  'carbon-nanotube': 'science',
  buckyball: 'science',
  'graphene-sheet': 'science',
}

export const recipes: Record<string, Recipe> = {
  'precipitate-tube': () => [
    path('M6.5 3L17.5 3'),
    path('M8 3L8 17.5C8 19.7 9.8 21.5 12 21.5S16 19.7 16 17.5L16 3'),
    path('M8 9L16 9'),
    path('M8 17C9.5 15.5 10.5 16.5 12 15.5S14.5 15.5 16 16'),
    dot(11, 12),
    dot(13.5, 13),
  ],
  'layered-liquid': () => [
    path('M5 3L19 3'),
    path('M6.5 3L6.5 18.5C6.5 20.2 7.8 21.5 9.5 21.5L14.5 21.5C16.2 21.5 17.5 20.2 17.5 18.5L17.5 3'),
    path('M6.5 8.5L17.5 8.5'),
    path('M6.5 13C8.3 11.8 10.2 11.8 12 13S15.7 14.2 17.5 13'),
    path('M6.5 17L17.5 17'),
  ],
  'crystal-growing-jar': (p) => [
    rect(5, 5.5, 14, 16, R(3, p, 7)),
    path('M7 2.5L17 2.5'),
    path('M12 2.5L12 10.26'),
    poly(
      [
        [12, 10],
        [15, 13.5],
        [12, 18.5],
        [9, 13.5],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
  ],
  'chemical-reaction-foam': (p) => [
    path('M5.5 12L5.5 19C5.5 20.1 6.4 21 7.5 21L16.5 21C17.6 21 18.5 20.1 18.5 19L18.5 12'),
    path(
      'M5.5 12C3.2 12 3 8.7 5.5 8.2C5 5.5 8 4.2 9.5 6C10 3 14 3 14.5 6C16.2 4.5 19 6 18.5 8.3C20.8 8.8 20.8 12 18.5 12',
    ),
    path('M5.5 12L8.5 12L8.5 14.5C8.5 16.5 11.5 16.5 11.5 14.5L11.5 12L18.5 12'),
    round(19, 3.5, 1, p),
    round(5, 3.5, 1, p),
  ],
  'ring-compound': (p) => [
    path('M9 6L14.2 9L14.2 15L9 18L3.8 15L3.8 9Z'),
    path('M14.2 9L18.61 6.45'),
    path('M14.2 15L18.61 17.55'),
    round(19.5, 6, 1, p),
    round(19.5, 18, 1, p),
  ],
  'polymer-chain': (p) => [
    round(4.5, 15.5, 2, p),
    round(9.5, 9, 2, p),
    round(14.5, 15.5, 2, p),
    round(19.5, 9, 2, p),
    path('M5.72 13.91L8.28 10.59M10.72 10.59L13.28 13.91M15.72 13.91L18.28 10.59'),
  ],
  'water-molecule': (p) => [
    round(12, 8.5, 4.5, p),
    round(5.5, 17.5, 2.5, p),
    round(18.5, 17.5, 2.5, p),
    path('M9.37 12.15L6.96 15.47M14.63 12.15L17.04 15.47'),
  ],
  'carbon-nanotube': () => [
    path('M7 5L17 5C19 5 20.5 8 20.5 12S19 19 17 19L7 19C5 19 3.5 16 3.5 12S5 5 7 5Z'),
    path('M7 5C9 5 10.5 8 10.5 12S9 19 7 19'),
    path('M10.5 12L12.5 12L14 9L17 9L18.5 12L17 15L14 15L12.5 12M14 9L12.5 5M14 15L12.5 19M18.5 12L20.5 12'),
  ],
  buckyball: () => [
    path(
      'M13.5 4C13.5 4.83 12.83 5.5 12 5.5C11.17 5.5 10.5 4.83 10.5 4C10.5 3.17 11.17 2.5 12 2.5C12.83 2.5 13.5 3.17 13.5 4zM21.58 9.87C21.58 10.7 20.91 11.37 20.08 11.37C19.26 11.37 18.58 10.7 18.58 9.87C18.58 9.04 19.26 8.37 20.08 8.37C20.91 8.37 21.58 9.04 21.58 9.87zM18.5 19.38C18.5 20.21 17.82 20.88 17 20.88C16.17 20.88 15.5 20.21 15.5 19.38C15.5 18.55 16.17 17.88 17 17.88C17.82 17.88 18.5 18.55 18.5 19.38zM8.5 19.38C8.5 20.21 7.83 20.88 7 20.88C6.18 20.88 5.5 20.21 5.5 19.38C5.5 18.55 6.18 17.88 7 17.88C7.83 17.88 8.5 18.55 8.5 19.38zM5.42 9.87C5.42 10.7 4.74 11.37 3.92 11.37C3.09 11.37 2.42 10.7 2.42 9.87C2.42 9.04 3.09 8.37 3.92 8.37C4.74 8.37 5.42 9.04 5.42 9.87z',
    ),
    path('M12 8.75L15.57 11.34L14.2 15.53L9.8 15.53L8.43 11.34Z'),
    path(
      'M13.21 4.88L18.87 8.99M12 5.5L12 8.75M19.62 11.3L17.46 17.95M18.66 10.34L15.57 11.34M15.5 19.38L8.5 19.38M16.11 18.16L14.2 15.53M6.54 17.95L4.38 11.3M7.89 18.16L9.8 15.53M5.13 8.99L10.79 4.88M5.34 10.34L8.43 11.34',
    ),
  ],
  'graphene-sheet': () => [
    path(
      'M7.67 3.25L12 5.75L12 10.75L7.67 13.25L3.34 10.75L3.34 5.75zM16.33 3.25L20.66 5.75L20.66 10.75L16.33 13.25L12 10.75L12 5.75zM12 10.75L16.33 13.25L16.33 18.25L12 20.75L7.67 18.25L7.67 13.25z',
    ),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'precipitate-tube': P(6, ['stagger'], ...stagger([4, 5], { x: 0, y: 1.2 })),
  'layered-liquid': P(5, ['swing'], swing(3, [12, 13], 8)),
  'crystal-growing-jar': P(4, ['swing'], swing([2, 3], [12, 2.5], 8)),
  'chemical-reaction-foam': P(5, ['pop'], pop(1, [12, 12], 0.06)),
  'ring-compound': P(5, ['swing'], swing(ALL, [12.15, 12], 6)),
  'polymer-chain': P(5, ['stagger'], ...stagger([0, 1, 2], { x: 0, y: -1 })),
  'water-molecule': P(4, ['pop'], pop([1, 2], [12, 17.5], 0.06)),
  'carbon-nanotube': P(3, ['rattle'], rattle(ALL, [12, 12], 0.8)),
  buckyball: P(3, ['swing'], swing(ALL, [12, 12.5], 20)),
  'graphene-sheet': P(1, ['pop'], pop(ALL, [12, 12], 0.08)),
}
