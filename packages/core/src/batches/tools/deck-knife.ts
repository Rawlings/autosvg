// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, press, swing } from '../../poses/dsl.ts'
import { dot, path, pline, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'deck-knife': 'tools',
  'fish-bin': 'tools',
  'oilskin-hat': 'tools',
  'sea-boot': 'tools',
  'fish-finder': 'tools',
  'sonar-screen': 'tools',
  'boat-hook': 'tools',
  'mooring-post': 'tools',
  'dock-crane': 'tools',
  'fish-ladder': 'tools',
}

export const recipes: Record<string, Recipe> = {
  'deck-knife': () => [
    path('M9.5 12.5L17 5C18.5 3.5 20 2.5 21.5 2.5C22 8 18 13 12.5 15.5Z'),
    path('M9.5 12.5L12.5 15.5L7 21C6.2 21.8 5 21.6 4 20.6S2.8 18.4 3.6 17.6Z'),
    dot(6.5, 18),
  ],
  'fish-bin': (p) => [
    rect(2.5, 5, 19, 3, R(1, p, 1.5)),
    path('M4.5 8L6 19.5L18 19.5L19.5 8'),
    path('M7.5 13.5C9 10.5 12.5 10.5 14 13.5C12.5 16.5 9 16.5 7.5 13.5Z'),
    path('M14 13.5L16.5 11.5L16.5 15.5Z'),
  ],
  'oilskin-hat': () => [
    path('M7 15.5C7 9.5 8.5 6 12 6S17 9.5 16.85 15.05'),
    path(
      'M7 15.5C5 16 2.5 18 2.5 20.5C5.5 20.5 8.5 19 12 19S18.5 21.5 21.5 20C21.5 17.5 19.5 15.5 17 15C14 16 10 16.5 7 15.5Z',
    ),
    path('M12 6L12 4'),
  ],
  'sea-boot': () => [
    path('M5 3L14 3L14 6.5L5 6.5Z'),
    path('M6 6.5L6 21L17 21C19.5 21 19.5 17.5 17 16.8L13 15.5L13 6.5'),
    path('M6 18L9.5 18'),
  ],
  'fish-finder': (p) => [
    rect(2.5, 3, 19, 14, R(2, p, 7)),
    path('M7 10C8.5 7 12 7 13.5 10C12 13 8.5 13 7 10Z'),
    path('M13.5 10L16.5 7.5L16.5 12.5Z'),
    path('M9 17L8 21'),
    path('M15 17L16 21'),
    path('M6 21L18 21'),
  ],
  'sonar-screen': (p) => [
    rect(2.5, 3, 19, 18, R(2.5, p, 9)),
    path('M6 16.5A6 6 0 0 1 18 16.5'),
    path('M9 16.5A3 3 0 0 1 15 16.5'),
    path('M12 16.5L16 8'),
    dot(8, 8),
  ],
  'boat-hook': () => [
    path('M3.5 21.5L16 8.5'),
    path('M16 8.5L16.5 3'),
    path('M16 8.5C18 10.5 21 9.5 21 7S19.5 4 19 5'),
    path('M5.5 16.5L8.5 19.5'),
  ],
  'mooring-post': () => [
    path('M7.5 7.5L15.5 7.5L14 20.5L9 20.5Z'),
    path('M6.5 7.5C6.5 2.5 16.5 2.5 16.5 7.5Z'),
    path('M3.5 20.5L19.5 20.5'),
    path('M8.02 12C10.2 13 12.7 13 14.8 12'),
    path('M14.8 12C17.8 12 18.8 15 21 15'),
  ],
  'dock-crane': (p) => [
    path('M7 21.5L7 3'),
    path('M7 3L21.5 8'),
    path('M3 8L7 3'),
    path('M18 6.82L18 12'),
    rect(15, 12, 6, 4, R(1, p, 2)),
    path('M3 21.5L13 21.5'),
  ],
  'fish-ladder': (p) => [
    pline(
      [
        [2.5, 8.5],
        [8, 8.5],
        [8, 13],
        [14, 13],
        [14, 17.5],
        [21.5, 17.5],
      ],
      [0, 1, 1, 1, 1, 0],
      p,
    ),
    path('M13 5.5C15 2.5 18 2.5 20 5.5C18 8.5 15 8.5 13 5.5Z'),
    path('M13 5.5L10.5 3L10.5 8Z'),
    path('M2.5 20.5C4.5 19.5 5.5 19.5 7.5 20.5S10.5 21.5 12.5 20.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'deck-knife': P(3, ['swing'], swing(ALL, [3.11, 21.49], 6)),
  'fish-bin': P(4, ['press'], press(ALL, [12, 19.5], 1)),
  'oilskin-hat': P(3, ['bob'], lift(ALL, [12, 12.25], 1)),
  'sea-boot': P(3, ['lift'], lift(ALL, [11.94, 21], 1)),
  'fish-finder': P(6, ['bob'], lift([1, 2], [11.75, 10], 1)),
  'sonar-screen': P(5, ['swing'], swing(3, [12, 16.5], 15)),
  'boat-hook': P(4, ['lift'], lift(ALL, [12.25, 12.25], 0.9)),
  'mooring-post': P(5, ['swing'], swing(4, [14.8, 12], 6)),
  'dock-crane': P(6, ['swing'], swing([3, 4], [18, 7], 8)),
  'fish-ladder': P(4, ['bob'], lift([1, 2], [15.25, 5.5], 1.2)),
}
