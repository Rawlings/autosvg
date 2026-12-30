// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, flicker, lift, P, type PoseSpec, rattle, swing } from '../../poses/dsl.ts'
import { path, poly, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'chicken-feeder': 'agriculture',
  'poultry-drinker': 'agriculture',
  'feed-trough': 'agriculture',
  'hay-rack': 'agriculture',
  'stable-door': 'agriculture',
  'horse-stall': 'agriculture',
  'cattle-grid': 'agriculture',
  'electric-fence': 'agriculture',
  'fence-reel': 'agriculture',
}

export const recipes: Record<string, Recipe> = {
  'chicken-feeder': () => [
    path('M7 8C7 1.5 17 1.5 17 8Z'),
    path('M8 8L8 15.5M16 8L16 15.5'),
    path('M3 15.5L21 15.5L21 19C21 20 20 21 19 21L5 21C4 21 3 20 3 19Z'),
    path('M8.5 15.5L8.5 21M15.5 15.5L15.5 21'),
    path('M10.5 12.5L10.51 12.5ZM13.5 11L13.51 11Z'),
  ],
  'poultry-drinker': (p) => [
    path('M7.5 15.5L7.5 9.5A4.5 4.5 0 0 1 16.5 9.5L16.5 15.5'),
    path('M12 5L12 3'),
    poly(
      [
        [3.5, 15.5],
        [20.5, 15.5],
        [18.5, 20.5],
        [5.5, 20.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M11 9L11 11.5'),
  ],
  'feed-trough': (p) => [
    poly(
      [
        [2.5, 9],
        [21.5, 9],
        [18, 15],
        [6, 15],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M7 15L5 19'),
    path('M17 15L19 19'),
    path('M5 9C6 6 8 5 9.5 6.5C11 4 14 4 15 6.5C17 5.5 18.5 7 19 9'),
  ],
  'hay-rack': () => [
    path('M2.5 9.5L21.5 9.5'),
    path('M4 9.5L8 20L16 20L20 9.5'),
    path('M9 9.5L10.5 20M15 9.5L13.5 20'),
    path('M7 9.5L4.5 4M10 9.5L11 3M14 9.5L17 4M17 9.5L20 6M12.5 9.5L8 5'),
  ],
  'stable-door': () => [
    path('M4.5 21L4.5 3L19.5 3L19.5 21'),
    path('M4.5 12.5L19.5 12.5'),
    path('M4.5 12.5L19.5 21M19.5 12.5L4.5 21'),
    path('M9.5 10L9.5 8C9.5 4.7 14.5 4.7 14.5 8L14.5 10'),
    path('M2.5 21L21.5 21'),
  ],
  'horse-stall': () => [
    path('M3 3L3 21'),
    path('M21 3L21 21'),
    rect(3, 13, 18, 8, 0),
    path('M3 13L21 21'),
    path('M9 13L9 10.5C6.5 11 6 9 7.5 8L10.5 6L10.5 4.5L12.5 6C15 7.5 15.5 10 15 13'),
  ],
  'cattle-grid': (p) => [
    poly(
      [
        [6, 7],
        [18, 7],
        [21.5, 18],
        [2.5, 18],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M4.75 11L19.25 11'),
    path('M3.65 14.5L20.35 14.5'),
    path('M3 5L3 10'),
    path('M21 5L21 10'),
  ],
  'electric-fence': () => [
    path('M5 8L5 21'),
    path('M19 8L19 21'),
    path('M5 11L19 11'),
    path('M5 16L19 16'),
    path('M13 2.5L9.5 6.5L12 6.5L11 9.5L14.5 5.5L12 5.5Z'),
  ],
  'fence-reel': (p) => [
    round(12, 10, 7, p),
    round(12, 10, 2, p),
    path('M12 10L16.37 15.47'),
    path('M7.1 15L5 21M16.9 15L19 21'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'chicken-feeder': P(5, ['rattle'], rattle(ALL, [12, 21], 0.8)),
  'poultry-drinker': P(4, ['swing'], swing(ALL, [12, 3], 5)),
  'feed-trough': P(4, ['rattle'], rattle(ALL, [12, 19], 0.8)),
  'hay-rack': P(4, ['rattle'], rattle(ALL, [12, 3], 0.8)),
  'stable-door': P(5, ['rattle'], rattle(ALL, [12, 21], 0.8)),
  'horse-stall': P(5, ['bounce'], lift(4, [10.92, 13], 1)),
  'cattle-grid': P(5, ['rattle'], rattle(ALL, [12, 18], 0.8)),
  'electric-fence': P(5, ['flicker'], flicker(4, [12, 6])),
  'fence-reel': P(4, ['swing'], swing(2, [12, 10], 30)),
}
