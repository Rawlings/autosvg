// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, flicker, lift, P, type PoseSpec, pop, press, swing } from '../../poses/dsl.ts'
import { path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'shopping-mall': 'places',
  'gym-building': 'places',
  'cafe-storefront': 'places',
  'market-stall': 'places',
  'stadium-lights': 'places',
  'amusement-park': 'places',
  'zoo-gate': 'places',
  'cemetery-headstone': 'places',
  'windsurf-spot': 'places',
}

export const recipes: Record<string, Recipe> = {
  'shopping-mall': (p) => [
    poly(
      [
        [3, 7.5],
        [12, 3],
        [21, 7.5],
        [21, 21],
        [3, 21],
      ],
      [1, 1, 1, 1, 1],
      p,
    ),
    path('M8 12L16 12L16.8 21L7.2 21Z'),
    path('M10 12L10 11C10 8.3 14 8.3 14 11L14 12'),
  ],
  'gym-building': (p) => [
    poly(
      [
        [3, 9],
        [12, 3],
        [21, 9],
        [21, 21],
        [3, 21],
      ],
      [1.5, 1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M9.5 14.5L14.5 14.5'),
    rect(7, 11.5, 2.5, 6, R(1, p, 1.25)),
    rect(14.5, 11.5, 2.5, 6, R(1, p, 1.25)),
  ],
  'cafe-storefront': () => [
    path('M3 8.5L5 3.5L19 3.5L21 8.5Z'),
    path('M3 8.5C3 11.5 7.5 11.5 7.5 8.5C7.5 11.5 12 11.5 12 8.5C12 11.5 16.5 11.5 16.5 8.5C16.5 11.5 21 11.5 21 8.5'),
    path('M4.5 10.66L4.5 21L19.5 21L19.5 10.66'),
    path('M8.5 14.5L14 14.5L14 17C14 20 8.5 20 8.5 17Z'),
    path('M14 15L14.5 15C16.5 15 16.5 17.5 14.5 17.5L14 17.5'),
  ],
  'market-stall': () => [
    path('M3 8.5L6 3L18 3L21 8.5Z'),
    path('M3 8.5C3 11.5 7.5 11.5 7.5 8.5C7.5 11.5 12 11.5 12 8.5C12 11.5 16.5 11.5 16.5 8.5C16.5 11.5 21 11.5 21 8.5'),
    path('M4.5 10.66L4.5 21'),
    path('M19.5 10.66L19.5 21'),
    path('M4.5 16L19.5 16'),
    path('M7.5 16C7.5 12.5 11.5 12.5 11.5 16M12.5 16C12.5 12.5 16.5 12.5 16.5 16'),
  ],
  'stadium-lights': (p) => [
    poly(
      [
        [2.5, 4.5],
        [9, 3],
        [10, 7.5],
        [3.5, 9],
      ],
      [1, 1, 1, 1],
      p,
    ),
    poly(
      [
        [21.5, 4.5],
        [15, 3],
        [14, 7.5],
        [20.5, 9],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M6.5 8.3L6.5 21'),
    path('M17.5 8.3L17.5 21'),
    path('M9 11.5L10.5 13.5M15 11.5L13.5 13.5'),
    path('M3 21L21 21'),
  ],
  'amusement-park': (p) => [
    round(12, 10, 7, p),
    path('M12 3L12 17M5 10L19 10M7.1 5.1L16.9 14.9M16.9 5.1L7.1 14.9'),
    path('M12 10L7 21'),
    path('M12 10L17 21'),
    path('M4 21L20 21'),
  ],
  'zoo-gate': (p) => [
    path('M2.5 21L3.5 21L3.5 10C3.5 0.5 20.5 0.5 20.5 10L20.5 21L21.5 21'),
    path('M9 17.5C9 15.7 10.5 14.5 12 14.5S15 15.7 15 17.5C15 19 13.2 18 12 18S9 19 9 17.5Z'),
    round(7.5, 13, 1, p),
    round(10, 9.5, 1, p),
    round(14, 9.5, 1, p),
    round(16.5, 13, 1, p),
  ],
  'cemetery-headstone': () => [
    path('M6 20.5L6 9C6 5.5 8.5 3.5 12 3.5S18 5.5 18 9L18 20.5'),
    path('M12 8L12 14'),
    path('M9.5 10L14.5 10'),
    path('M3 20.5L21 20.5'),
  ],
  'windsurf-spot': () => [
    path('M11 16L13 2.5'),
    path('M13 2.5C18 5 20 9 19 13L11.4 13.2Z'),
    path('M4 16L20 16C19 17.5 17 18 15 18L8 18C6 18 4.5 17.5 4 16Z'),
    path('M3 21C4.5 20.2 6 20.2 7.5 21S10.5 21.8 12 21S15 20.2 16.5 21S19.5 21.8 21 21'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'shopping-mall': P(3, ['bounce'], lift([1, 2], [12, 21], 1)),
  'gym-building': P(4, ['pump'], lift([1, 2, 3], [12, 14.5], 1)),
  'cafe-storefront': P(5, ['steam'], lift([3, 4], [12.25, 16.88], 0.8)),
  'market-stall': P(6, ['flap'], swing(1, [12, 8.5], 4)),
  'stadium-lights': P(6, ['flicker'], flicker(4, [12, 11.5])),
  'amusement-park': P(5, ['spin'], swing([0, 1], [12, 10], 20)),
  'zoo-gate': P(6, ['pop'], pop([1, 2, 3, 4, 5], [12, 13.41], 0.12)),
  'cemetery-headstone': P(4, ['settle'], press(ALL, [12, 20.5], 0.8)),
  'windsurf-spot': P(4, ['surf'], swing([0, 1], [11, 16], 6)),
}
