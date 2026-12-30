// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, flicker, lift, P, type PoseSpec, pop, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'overwater-villa': 'places',
  'beach-hut': 'places',
  cabana: 'places',
  'sun-lounger': 'places',
  'souvenir-stand': 'places',
  'fridge-magnet': 'places',
  guidebook: 'places',
  'folded-map': 'places',
  'direction-sign': 'places',
  'mile-marker': 'places',
}

export const recipes: Record<string, Recipe> = {
  'overwater-villa': (p) => [
    poly(
      [
        [4.5, 9.5],
        [12, 3],
        [19.5, 9.5],
      ],
      [1, 1, 1],
      p,
    ),
    rect(7, 9.5, 10, 6, R(1, p, 3)),
    path('M3 15.5L21 15.5'),
    path('M6 15.5L6 18M18 15.5L18 18M12 15.5L12 18'),
    path('M2.5 20.5C4.1 19.2 5.7 19.2 7.25 20.5S10.4 21.8 12 20.5S15.15 19.2 16.75 20.5S19.9 21.8 21.5 20.5'),
  ],
  'beach-hut': (p) => [
    poly(
      [
        [5, 10],
        [12, 3],
        [19, 10],
        [19, 19],
        [5, 19],
      ],
      [1, 1, 1, 1, 1],
      p,
    ),
    path('M9.5 8L9.5 19'),
    path('M14.5 8L14.5 19'),
    path('M2.5 21.5L21.5 21.5'),
    dot(12, 13),
  ],
  cabana: () => [
    path('M3 9.5C6 7 9 5 12 3C15 5 18 7 21 9.5Z'),
    path('M3 9.5C3 12 7.5 12 7.5 9.5C7.5 12 12 12 12 9.5C12 12 16.5 12 16.5 9.5C16.5 12 21 12 21 9.5'),
    path('M5 11.37L5 21'),
    path('M19 11.37L19 21'),
    path('M8 12C11 14 8.5 18 7.5 21M16 12C13 14 15.5 18 16.5 21'),
  ],
  'sun-lounger': (p) => [
    path('M3 6L8 14.5L21 14.5'),
    path('M6 14.5L4.5 20'),
    path('M18 14.5L19.5 20'),
    path('M9 14.5L10 20'),
    round(18, 6, 3, p),
  ],
  'souvenir-stand': (p) => [
    poly(
      [
        [3, 9],
        [5, 4],
        [19, 4],
        [21, 9],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M3.65 9C3 11.5 7.5 11.5 7.5 9C7.5 11.5 12 11.5 12 9C12 11.5 16.5 11.5 16.5 9C16.5 11.5 21 11.5 20.35 9'),
    path('M4.5 10.79L4.5 21'),
    path('M19.5 10.79L19.5 21'),
    path('M4.5 16.5L19.5 16.5'),
    path('M8 16.5L8 14L10 14L10 16.5M14 16.5A1.5 1.5 0 0 1 17 16.5'),
  ],
  'fridge-magnet': (p) => [
    rect(5, 2.5, 14, 19, R(2.5, p, 7)),
    path('M5 8.5L19 8.5'),
    path('M8 11L8 14'),
    path(
      'M14 17.5C11.5 15.8 10.8 14.8 10.8 13.8A1.6 1.6 0 0 1 14 13.4A1.6 1.6 0 0 1 17.2 13.8C17.2 14.8 16.5 15.8 14 17.5Z',
    ),
    dot(9, 5.5),
  ],
  guidebook: () => [
    path('M5 19.5L5 5A2 2 0 0 1 7 3L19 3L19 21L7 21A2 2 0 0 1 7 17L19 17'),
    path('M12 6A3.3 3.3 0 0 0 8.7 9.3C8.7 11.5 12 14 12 14S15.3 11.5 15.3 9.3A3.3 3.3 0 0 0 12 6Z'),
    dot(12, 9.5),
  ],
  'folded-map': (p) => [
    poly(
      [
        [3, 6],
        [9, 3.5],
        [15, 6],
        [21, 3.5],
        [21, 18],
        [15, 20.5],
        [9, 18],
        [3, 20.5],
      ],
      [0.8, 0.8, 0.8, 0.8, 0.8, 0.8, 0.8, 0.8],
      p,
    ),
    path('M9 3.5L9 18'),
    path('M15 6L15 20.5'),
  ],
  'direction-sign': (p) => [
    path('M12 2.5L12 21.5'),
    poly(
      [
        [5, 4.5],
        [17, 4.5],
        [20, 7],
        [17, 9.5],
        [5, 9.5],
      ],
      [1, 1, 1, 1, 1],
      p,
    ),
    poly(
      [
        [19, 12],
        [7, 12],
        [4, 14.5],
        [7, 17],
        [19, 17],
      ],
      [1, 1, 1, 1, 1],
      p,
    ),
    path('M8 21.5L16 21.5'),
  ],
  'mile-marker': () => [
    path('M7 21V8a5 5 0 0 1 10 0v13z'),
    path('M7 11L17 11'),
    path('M10 18v-4l2 2 2-2v4'),
    path('M3 21L21 21'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'overwater-villa': P(5, ['ripple'], rattle(4, [12, 20.5], 0.8)),
  'beach-hut': P(5, ['rattle'], rattle(ALL, [12, 21.5], 0.8)),
  cabana: P(5, ['flap'], flicker(4, [12, 12])),
  'sun-lounger': P(5, ['recline'], swing(4, [18, 6], 20)),
  'souvenir-stand': P(6, ['rattle'], rattle(ALL, [12, 21], 0.8)),
  'fridge-magnet': P(5, ['stick'], pop(3, [14, 14.8], 0.2)),
  guidebook: P(3, ['bob'], lift([1, 2], [12, 10], 1)),
  'folded-map': P(3, ['unfold'], pop(ALL, [12, 12], 0.08)),
  'direction-sign': P(4, ['rattle'], swing([1, 2], [12, 11], 4)),
  'mile-marker': P(4, ['bob'], lift(ALL, [12, 21], 1)),
}
