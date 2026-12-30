// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, on, P, type PoseSpec, pop, rattle, swing, wave } from '../../poses/dsl.ts'
import { dot, path, poly, type Recipe } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'totem-pole': 'places',
  'kinkaku-temple': 'places',
  'table-mountain': 'places',
  'djenne-mosque': 'places',
  'lalibela-church': 'places',
  kilimanjaro: 'places',
  'milad-tower': 'places',
  'azadi-tower': 'places',
  ziggurat: 'places',
  'himeji-keep': 'places',
}

export const recipes: Record<string, Recipe> = {
  'totem-pole': () => [
    path('M8 21.5L8 3L16 3L16 21.5'),
    path('M8 9L3 6L3 11L8 12.5M16 9L21 6L21 11L16 12.5'),
    path('M8 9h8M8 15h8'),
    dot(10.5, 5.5),
    dot(13.5, 5.5),
    path('M10.5 12L13.5 12M10 18L14 18L14 19.5L10 19.5Z'),
    path('M5 21.5L19 21.5'),
  ],
  'kinkaku-temple': () => [
    path('M12 1.5L12 4.5'),
    path('M7 8C9 7.5 10.5 6.5 12 4.5C13.5 6.5 15 7.5 17 8Z'),
    path('M4 13C5.5 12.7 6.5 12 7 11L17 11C17.5 12 18.5 12.7 20 13Z'),
    path('M9 8v3M15 8v3M7 13v5M17 13v5M12 13v5'),
    path('M4 18L20 18'),
    path('M3 21.5C4.5 20.7 6 20.7 7.5 21.5S10.5 22.3 12 21.5S15 20.7 16.5 21.5S19.5 22.3 21 21.5'),
  ],
  'table-mountain': () => [
    path('M2 18.5L6 14.5L7.5 8L16.5 8L18 14.5L22 18.5Z'),
    path('M6 8C4.5 8 4 5.5 6.5 5C7 3 10 3 11 4.5C12 3 15 3.5 15.5 5C18.5 4.5 18.5 8 16 8Z'),
    path('M2 21L22 21'),
  ],
  'djenne-mosque': () => [
    path('M3 21L3 8L5 5L7 8L7 13L9.5 13L9.5 6L12 3L14.5 6L14.5 13L17 13L17 8L19 5L21 8L21 21'),
    path('M3 10L1.5 10M7 10L7 10M9.5 9L9.5 9M14.5 9L17 9M17 10L17 10M21 10L22.5 10'),
    path('M10.5 21L10.5 17L13.5 17L13.5 21'),
    path('M3 21L21 21'),
  ],
  'lalibela-church': (p) => [
    poly(
      [
        [9, 3],
        [15, 3],
        [15, 9],
        [21, 9],
        [21, 15],
        [15, 15],
        [15, 21],
        [9, 21],
        [9, 15],
        [3, 15],
        [3, 9],
        [9, 9],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M10.5 6L13.5 6L13.5 10.5L18 10.5L18 13.5L13.5 13.5L13.5 18L10.5 18L10.5 13.5L6 13.5L6 10.5L10.5 10.5Z'),
  ],
  kilimanjaro: () => [
    path('M6 15.5L12 7C13 6.2 14 6 15 6.2S17 6 18 7L22 15.5'),
    path('M10.5 9.5L12.5 11L14.5 9.5L16.5 11L19.24 9.62'),
    path('M2 7.5C2.5 6 4 5 6 5S9.5 6 10 7.5Z'),
    path('M6 7.5L6 19M6 12.5L4 9.5'),
    path('M2 19L22 19'),
  ],
  'milad-tower': () => [
    path('M12 2.5L12 6'),
    path('M10 6L14 6L16 9.5L14 12.5L10 12.5L8 9.5Z'),
    path('M8 9.5L16 9.5'),
    path('M11 12.5L9.5 22M13 12.5L14.5 22'),
    path('M6 22L18 22'),
  ],
  'azadi-tower': () => [
    path('M3 21C7 17.5 8.5 13 8.5 8L8 3L16 3L15.5 8C15.5 13 17 17.5 21 21'),
    path('M8 21L8 17C8 14 10 12.5 12 11.5C14 12.5 16 14 16 17L16 21'),
    path('M8.5 7L15.5 7'),
    path('M3 21L21 21'),
  ],
  ziggurat: () => [
    path(
      'M2 19.5L2 15.5L5 15.5L5 11.5L8 11.5L8 7.5L11 7.5L11 4.5L13 4.5L13 7.5L16 7.5L16 11.5L19 11.5L19 15.5L22 15.5L22 19.5Z',
    ),
    path('M10.5 19.5L11 7.5M13.5 19.5L13 7.5'),
  ],
  'himeji-keep': () => [
    path('M9 6.5L12 3L15 6.5Z'),
    path('M5.5 11L12 7L18.5 11Z'),
    path('M3 15.5L7.5 12L9.5 14L12 11.5L14.5 14L16.5 12L21 15.5Z'),
    path('M6 15.5L4.5 21L19.5 21L18 15.5'),
    path('M12 21L12 18.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'totem-pole': P(7, ['rattle'], rattle(ALL, [12, 21.5], 0.8)),
  'kinkaku-temple': P(6, ['bob'], on(5, [12, 21.5], wave(1, { n: 2, x: 1 }))),
  'table-mountain': P(3, ['bob'], on(1, [11.28, 5.72], wave(1, { n: 2, x: 1 }))),
  'djenne-mosque': P(4, ['lift'], lift(ALL, [12, 21], 0.8)),
  'lalibela-church': P(2, ['pop'], pop(1, [12, 12], 0.1)),
  kilimanjaro: P(5, ['swing'], swing([2, 3], [6, 18.5], 4)),
  'milad-tower': P(5, ['lift'], lift(0, [12, 6], 0.8)),
  'azadi-tower': P(4, ['pop'], pop(ALL, [12, 21], 0.08)),
  ziggurat: P(2, ['pop'], pop(ALL, [12, 19.5], 0.08)),
  'himeji-keep': P(5, ['lift'], lift(0, [12, 6.5], 0.8)),
}
