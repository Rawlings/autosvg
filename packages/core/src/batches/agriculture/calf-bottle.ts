// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, press, rattle, swing } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'calf-bottle': 'agriculture',
  'farm-gate': 'agriculture',
  'pig-pen': 'agriculture',
  dovecote: 'agriculture',
  'smoker-can': 'agriculture',
  'honey-extractor': 'agriculture',
  'hive-frame': 'agriculture',
  'bee-veil': 'agriculture',
  'manure-fork': 'agriculture',
}

export const recipes: Record<string, Recipe> = {
  'calf-bottle': () => [
    path('M7 3L17 3L17 11.5C17 13.5 14 13.5 14 16L10 16C10 13.5 7 13.5 7 11.5Z'),
    path('M10.5 16L10.5 19C10.5 22 13.5 22 13.5 19L13.5 16'),
    path('M7 7L11 7'),
    path('M7 11L11 11'),
  ],
  'farm-gate': () => [
    path('M3 5L3 20'),
    path('M21 5L21 20'),
    path('M3 8L21 8'),
    path('M3 12.5L21 12.5'),
    path('M3 17L21 17'),
    path('M3 17L21 8'),
  ],
  'pig-pen': (p) => [
    path(
      'M5 2.5L9 4.5C11 3.8 13 3.8 15 4.5L19 2.5L19 7.5C19.5 8.4 20 9.5 20 10.5C20 14 16.5 16.5 12 16.5S4 14 4 10.5C4 9.5 4.5 8.4 5 7.5Z',
    ),
    rect(8.5, 9.5, 7, 4.5, R(2.2, p, 2.25)),
    path('M11 12L11 11.5M13 11.5L13 11.5'),
    path('M8.5 8L8.5 7.5M15.5 7.5L15.5 7.5'),
    path('M2.5 19.5L21.5 19.5M5.5 17.5L5.5 21.5M18.5 17.5L18.5 21.5'),
  ],
  dovecote: (p) => [
    poly(
      [
        [3.5, 10],
        [12, 3],
        [20.5, 10],
      ],
      [1, 1, 1],
      p,
    ),
    path('M5.5 9.7L5.5 21L18.5 21L18.5 9.7'),
    path('M8 15.5L8 14A1.5 1.5 0 0 1 11 14L11 15.5Z'),
    path('M13 15.5L13 14A1.5 1.5 0 0 1 16 14L16 15.5Z'),
    path('M3.5 18L20.5 18'),
  ],
  'smoker-can': (p) => [
    rect(8.5, 11.5, 8, 10.5, R(1.5, p, 4)),
    path('M8.94 11.94L5.5 7.5L8.5 5L16.06 11.94'),
    path('M16.5 13.5L21.5 12L19.5 15L21.5 16.5L19.5 18L21.5 21L16.5 19.5'),
    path('M4.5 4.5C2.5 4 2.5 2 4.5 2M9.5 3.5C9 2 10.5 1 12 2'),
  ],
  'honey-extractor': (p) => [
    path('M3 10C3 8.3 6.4 7 10.5 7S18 8.3 18 10S14.6 13 10.5 13S3 11.7 3 10Z'),
    path('M3 10L3 18C3 19.5 6.4 20.5 10.5 20.5S18 19.5 18 18L18 10'),
    pline(
      [
        [10.5, 10],
        [10.5, 3],
        [15.5, 3],
        [15.5, 5],
      ],
      [0, 0.5, 0.5, 0],
      p,
    ),
    pline(
      [
        [18, 15.5],
        [21, 15.5],
        [21, 17.5],
      ],
      [0, 0.5, 0],
      p,
    ),
    path('M21 21L21 20.5'),
    path('M5.5 20L4.5 22M15.5 20L16.5 22'),
  ],
  'hive-frame': (p) => [
    path('M2 4.5L22 4.5'),
    pline(
      [
        [4, 4.5],
        [4, 20.5],
        [20, 20.5],
        [20, 4.5],
      ],
      [0, 1.5, 1.5, 0],
      p,
    ),
    path('M9.4 7.5L12 9L12 12L9.4 13.5L6.8 12L6.8 9Z'),
    path('M14.6 7.5L17.2 9L17.2 12L14.6 13.5L12 12L12 9Z'),
    path('M12 12L14.6 13.5L14.6 16.5L12 18L9.4 16.5L9.4 13.5Z'),
  ],
  'bee-veil': () => [
    path('M7.5 8C7.5 1.5 16.5 1.5 16.5 8'),
    path('M2.5 8L21.5 8'),
    path('M6 8L3.5 19.5C5.5 21.5 7 21.5 9 20C11 21.5 13 21.5 15 20C17 21.5 18.5 21.5 20.5 19.5L18 8'),
    path('M10 8L8.77 20.17M14 8L15.23 20.17M4.8 14L19.3 14'),
  ],
  'manure-fork': () => [
    path('M12 3L12 12'),
    path('M9.5 3L14.5 3'),
    path('M5 21v-6c0-2 1-3 3-3h8c2 0 3 1 3 3v6'),
    path('M9.7 12L9.7 21'),
    path('M14.3 12L14.3 21'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'calf-bottle': P(4, ['swing'], swing(ALL, [12, 3], 6)),
  'farm-gate': P(6, ['rattle'], rattle(ALL, [3, 20], 0.8)),
  'pig-pen': P(5, ['bob'], lift([0, 1, 2, 3], [12, 9.5], 0.9)),
  dovecote: P(5, ['pop'], pop(ALL, [12, 21], 0.1)),
  'smoker-can': P(4, ['press'], press(2, [21.5, 16.5], 1)),
  'honey-extractor': P(6, ['swing'], swing(2, [10.5, 7], 8)),
  'hive-frame': P(5, ['swing'], swing(ALL, [12, 4.5], 5)),
  'bee-veil': P(4, ['swing'], swing(ALL, [12, 3.13], 5)),
  'manure-fork': P(5, ['lift'], lift(ALL, [12, 21], 1)),
}
