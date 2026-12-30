// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, on, P, type PoseSpec, pop, swing, wave } from '../../poses/dsl.ts'
import { path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'manneken-pis': 'places',
  'little-mermaid-statue': 'places',
  'saint-basils-cathedral': 'places',
  'kremlin-tower': 'places',
  'hagia-sophia': 'places',
  'galata-tower': 'places',
  'charles-bridge': 'places',
  matterhorn: 'places',
  'mont-saint-michel': 'places',
  'notre-dame': 'places',
}

export const recipes: Record<string, Recipe> = {
  'manneken-pis': (p) => [
    round(8, 5, 2.5, p),
    path('M8 7.5L8 13M8 13L6 17M8 13L10.5 17M8 9L11 12.12M8 9L5 11.5L7.8 13.4'),
    path('M8 13C12 10.5 17 13.5 18 20'),
    rect(3.5, 17, 9, 4.5, R(0.5, p, 2.25)),
    path('M15 21.5L20.5 21.5'),
  ],
  'little-mermaid-statue': (p) => [
    round(9, 5, 2.5, p),
    path('M8 7.32C6 10 5.5 13 8 14.5C10.5 16 14 15 16.5 13.5C18 12.5 18.5 11 18.5 9.5'),
    path(
      'M18.5 9.5C18 7.5 16.5 6.5 14.5 6.5C14.7 8.5 16.3 9.7 18.5 9.5ZM18.5 9.5C18.2 7 19.3 5.5 21.5 4.5C22 7 21 9 18.5 9.5Z',
    ),
    path('M9 9C10 11 11.5 12 13.5 12'),
    path('M3 21C3.5 17.5 6 16 10 16S18 17.5 19.5 21Z'),
  ],
  'saint-basils-cathedral': () => [
    path('M9.5 10C9.5 8 12 7 12 3.5C12 7 14.5 8 14.5 10Z'),
    path('M4.5 14C3 13 2.5 11 4.5 9.5C5.2 9 5.5 8.5 5.5 7.5C5.5 8.5 5.8 9 6.5 9.5C8.5 11 8 13 6.5 14Z'),
    path('M17.5 14C16 13 15.5 11 17.5 9.5C18.2 9 18.5 8.5 18.5 7.5C18.5 8.5 18.8 9 19.5 9.5C21.5 11 21 13 19.5 14Z'),
    path('M10 10L10 21M14 10L14 21M4.5 14L4.5 21M6.5 14L6.5 21M17.5 14L17.5 21M19.5 14L19.5 21'),
    path('M3 21L21 21'),
  ],
  'kremlin-tower': (p) => [
    rect(6, 15, 12, 6, R(0.5, p, 3)),
    rect(8, 10.5, 8, 4.5, R(0.5, p, 2.25)),
    round(12, 13, 1, p),
    poly(
      [
        [9, 10.5],
        [12, 6.5],
        [15, 10.5],
      ],
      [0.5, 0.5, 0.5],
      p,
    ),
    path('M12 2.5L12.7 3.8L14 4L13 5L13.3 6.5L12 5.8L10.7 6.5L11 5L10 4L11.3 3.8Z'),
    path('M10.5 21L10.5 19.5A1.5 1.5 0 0 1 13.5 19.5L13.5 21'),
  ],
  'hagia-sophia': () => [
    path('M7 12.5C7 9 9 7 12 7S17 9 17 12.5Z'),
    path('M12 7L12 5'),
    path('M6 20.5L6 12.5L18 12.5L18 20.5M10 20.5L10 17.5A2 2 0 0 1 14 17.5L14 20.5'),
    path('M2.5 20.5L2.5 7.5L3.75 4L5 7.5L5 20.5'),
    path('M19 20.5L19 7.5L20.25 4L21.5 7.5L21.5 20.5'),
    path('M2.5 20.5L21.5 20.5'),
  ],
  'galata-tower': (p) => [
    poly(
      [
        [7, 8],
        [12, 2.5],
        [17, 8],
      ],
      [0.5, 0.5, 0.5],
      p,
    ),
    path('M6 11L18 11'),
    path('M8 8v3M16 8v3'),
    path('M8 11v10M16 11v10'),
    path('M10.5 16L10.5 14.5A1.5 1.5 0 0 1 13.5 14.5L13.5 16Z'),
    path('M5 21L19 21'),
  ],
  'charles-bridge': (p) => [
    path('M3 14L3 7L5.5 3L8 7L8 14'),
    path('M3 14L21.5 14'),
    path('M3 14L3 20M21.5 14L21.5 20M3 20C3 15 9 15 9 20M9 20C9 15 15 15 15 20M15 20C15 16 18.5 15 21.5 17'),
    path('M12.5 14L12.5 10M18.5 14L18.5 10'),
    round(12.5, 9, 1, p),
    round(18.5, 9, 1, p),
  ],
  matterhorn: () => [
    path('M2.5 20L8.5 11L11 9L13.5 3L16 5L17 10.5L21.5 20Z'),
    path('M8.5 11L11 13L13 10.5L15 12.5L17 10.5'),
  ],
  'mont-saint-michel': (p) => [
    path('M12 2.5L12 5.86'),
    poly(
      [
        [9.5, 9],
        [12, 5.5],
        [14.5, 9],
      ],
      [0.5, 0.5, 0.5],
      p,
    ),
    path('M9.5 8.73L9.5 12.5L14.5 12.5L14.5 8.73'),
    path('M3 18L7 12.5L17 12.5L21 18Z'),
    path('M9 18L9 16A1 1 0 0 1 11 16M15 12.5L15 18'),
    path('M3 21.5C4.5 20.7 6 20.7 7.5 21.5S10.5 22.3 12 21.5S15 20.7 16.5 21.5S19.5 22.3 21 21.5'),
  ],
  'notre-dame': (p) => [
    path('M3 21L3 4L8 4L8 21M16 21L16 4L21 4L21 21M5.5 7L5.5 11M18.5 7L18.5 11'),
    path('M8 8L16 8'),
    round(12, 12.5, 2, p),
    path('M10.5 21L10.5 18.5C10.5 17.5 11.2 16.8 12 16.5C12.8 16.8 13.5 17.5 13.5 18.5L13.5 21'),
    path('M3 21L21 21'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'manneken-pis': P(5, ['bounce'], on(2, [8, 12.12], wave(1, { n: 2, s: 0.1 })), lift(0, [8, 7.5], 0.8)),
  'little-mermaid-statue': P(5, ['bob'], swing(2, [18.5, 9.5], 8), on(0, [9, 7.5], wave(1, { n: 1, r: 5 }))),
  'saint-basils-cathedral': P(5, ['pop'], pop([0, 1, 2], [12, 14], 0.08)),
  'kremlin-tower': P(6, ['pop'], pop(4, [12, 4.5], 0.2)),
  'hagia-sophia': P(6, ['lift'], lift([3, 4], [12, 20.5], 1)),
  'galata-tower': P(6, ['lift'], lift(0, [12, 8], 1)),
  'charles-bridge': P(6, ['bob'], lift([3, 4], [15, 14], 1), lift(0, [5.5, 14], 0.8)),
  matterhorn: P(2, ['lift'], lift(ALL, [12, 20], 1)),
  'mont-saint-michel': P(6, ['bob'], on(5, [12, 21.5], wave(1, { n: 2, x: 1 })), lift([0, 1, 2], [12, 12.5], 0.8)),
  'notre-dame': P(5, ['pop'], pop(2, [12, 12.5], 0.12)),
}
