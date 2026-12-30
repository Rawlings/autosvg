// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, flicker, lift, P, type PoseSpec, pop, press, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'pebble-pile': 'science',
  'gold-nugget': 'science',
  'coal-lump': 'science',
  ammonite: 'science',
  trilobite: 'science',
  'dinosaur-skeleton': 'science',
  'dinosaur-footprint': 'science',
  'amber-insect': 'science',
  'shark-tooth-fossil': 'science',
  'rock-strata': 'science',
}

export const recipes: Record<string, Recipe> = {
  'pebble-pile': () => [
    path('M2.5 16.5C2.5 14.3 4.5 13 7.25 13S12 14.5 12 16.5S10 20 7.25 20S2.5 18.5 2.5 16.5Z'),
    path('M12 17C12 14.5 14.2 12.5 17 12.5S21.5 14.5 21.5 17S19.5 20 17 20S12 19.5 12 17Z'),
    path('M6.5 8.5C7 5.5 9.5 4 13 4S18.5 6 18 8.5S15 12 12 12S6.2 11 6.5 8.5Z'),
  ],
  'gold-nugget': () => [
    path(
      'M3.5 15L5 10.5C5.5 9 7 9 8.5 8.5L11.5 6.5C13 5.7 14.5 6.5 15.5 8L19 10C20.5 11 21 13 20 14.5L18.5 19C17.5 20.5 16 20.5 14.5 20.5L8.5 21C7 21 6 20 5 19S3 16.5 3.5 15Z',
    ),
    path('M8 13.5L11 14.5L13.5 12'),
    path('M18 3.5L18 6.5M16.5 5L19.5 5'),
  ],
  'coal-lump': (p) => [
    poly(
      [
        [8, 5],
        [15, 3.5],
        [20.5, 9],
        [19, 17],
        [13, 20.5],
        [5, 18.5],
        [3, 11],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M8 5L11 11L3 11M11 11L15.5 14L19 17M15.5 14L20.5 9M11 11L13 20.5'),
  ],
  ammonite: () => [
    path(
      'M12 21C7 21 3 17 3 12S7 3 12 3S21 6.5 21 11S18 18.5 14 18.5S7.5 16 7.5 13S9.5 8 12 8S16 9.5 16 11.5S14.8 14.5 13.5 14.5S11.5 13.7 11.5 12.7',
    ),
    path('M12 3L12 8M5.6 5.6L9.07 9.12M3 12L7.5 12M5.6 18.4L8.22 15.63M20 7.5L15.73 10.11'),
  ],
  trilobite: () => [
    path('M12 2.5C16.5 2.5 19.5 5.5 19.5 10C19.5 16.5 16 21.5 12 21.5S4.5 16.5 4.5 10C4.5 5.5 7.5 2.5 12 2.5Z'),
    path('M4.6 9.5C7 9 9 8.5 9.5 8C11 7 13 7 14.5 8C15 8.5 17 9 19.4 9.5'),
    path('M9.5 8L9.5 19M14.5 8L14.5 19'),
    path('M4.7 12.5L9.5 12.5M14.5 12.5L19.3 12.5M5.8 16L9.5 16M14.5 16L18.37 16'),
    dot(8, 6),
    dot(16, 6),
  ],
  'dinosaur-skeleton': () => [
    path(
      'M2.5 18C6.5 17 5.5 10.5 10 10L14 10C16.5 9.5 15 3.5 18.5 3.5L21.5 3.5L21.5 6.5L18.5 6.5C17 6.5 18 11 15 12.5',
    ),
    path('M10 10v5M13 10v5'),
    path('M10 10L7.5 16L9 21.5M15 12.5L17 17L16 21.5'),
    dot(19, 5),
  ],
  'dinosaur-footprint': () => [
    path(
      'M12 21.5C9.5 21.5 8.5 19.5 8.5 18C8.5 17 9 16 9 15L4.5 9L5.5 7C8 8 10 10 10.5 11.5L11 4L12 2.5L13 4L13.5 11.5C14 10 16 8 18.5 7L19.5 9L15 15C15 16 15.5 17 15.5 18C15.5 19.5 14.5 21.5 12 21.5Z',
    ),
  ],
  'amber-insect': () => [
    path('M12 2.5C17 2.5 20 7 20 12.5S17 21.5 12 21.5S4 18 4 12.5S7 2.5 12 2.5Z'),
    path('M12 8.5C13.2 8.5 14 9.5 14 10.5L14 14.5C14 16 13.2 17 12 17S10 16 10 14.5L10 10.5C10 9.5 10.8 8.5 12 8.5Z'),
    path('M10 11.5L7.5 9.5M14 11.5L16.5 9.5M10 14L7.5 16M14 14L16.5 16'),
    dot(12, 6.5),
  ],
  'shark-tooth-fossil': () => [
    path(
      'M3.5 6.5C6 3.5 9 3 12 3S18 3.5 20.5 6.5C20 8.5 19 9.5 17.5 10C16 14 14.5 18 12 21.5C9.5 18 8 14 6.5 10C5 9.5 4 8.5 3.5 6.5Z',
    ),
    path('M6.5 10C8.5 8.5 10 8 12 8S15.5 8.5 17.5 10'),
  ],
  'rock-strata': (p) => [
    rect(3, 4, 18, 16, R(2, p, 8)),
    path('M3 9c4-2 6 1 9 1s5-2 9-1'),
    path('M3 14.5C6 13.5 9 16 12 15.5S18 13.5 21 15'),
    dot(8, 17.5),
    dot(16, 18),
    dot(13, 6.5),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'pebble-pile': P(3, ['rattle'], rattle(2, [12.28, 8], 0.8)),
  'gold-nugget': P(3, ['pop'], pop(2, [18, 5], 0.25)),
  'coal-lump': P(2, ['rattle'], rattle(ALL, [11.75, 20.5], 0.8)),
  ammonite: P(2, ['swing'], swing(ALL, [12, 12], 25)),
  trilobite: P(6, ['rattle'], rattle(ALL, [12, 12], 0.8)),
  'dinosaur-skeleton': P(4, ['swing'], swing([0, 3], [12, 11], 5)),
  'dinosaur-footprint': P(1, ['press'], press(ALL, [12, 12], 0.8)),
  'amber-insect': P(4, ['flicker'], flicker([1, 2], [12, 12.5])),
  'shark-tooth-fossil': P(2, ['lift'], lift(ALL, [12, 12.25], 1)),
  'rock-strata': P(6, ['lift'], lift([1, 2], [12, 11.94], 0.9)),
}
