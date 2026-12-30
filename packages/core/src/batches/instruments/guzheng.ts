// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, press, rattle, swing } from '../../poses/dsl.ts'
import { path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  guzheng: 'instruments',
  shamisen: 'instruments',
  balalaika: 'instruments',
  lyre: 'instruments',
  'celtic-harp': 'instruments',
  kora: 'instruments',
  berimbau: 'instruments',
  'hurdy-gurdy': 'instruments',
}

export const recipes: Record<string, Recipe> = {
  guzheng: () => [
    path('M2.5 7.5C9 5 16 6 21.5 8L21.5 15C16 13.5 9 13.5 2.5 15Z'),
    path('M6.03 14.34L7.5 10.5L9.01 14.01M11 13.9L12.5 10L14 13.9M16 14.1L17.5 10.5L19 14.5'),
    path('M4.5 14.5L4.5 18'),
    path('M19.5 14.5L19.5 18'),
  ],
  shamisen: (p) => [
    rect(6.5, 14, 11, 7.5, R(2.5, p, 3.75)),
    path('M12 14L12 3.5'),
    path('M12 3.5C12 2.5 13 2.5 14 2.5M12 5L9 5M12 7.5L15 7.5M12 10L9 10'),
    path('M10 18.5L14 18.5'),
  ],
  balalaika: (p) => [
    poly(
      [
        [12, 9.5],
        [20, 21.5],
        [4, 21.5],
      ],
      [1.5, 1.5, 1.5],
      p,
    ),
    path('M12 9.5L12 6'),
    poly(
      [
        [10.5, 6],
        [9.5, 2.5],
        [14.5, 2.5],
        [13.5, 6],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    round(12, 16, 1.5, p),
    path('M9.5 19L14.5 19'),
  ],
  lyre: () => [
    path('M6.5 2.5C3.5 6 3.5 14 7 17C9.5 19 14.5 19 17 17C20.5 14 20.5 6 17.5 2.5'),
    path('M4.67 6.5L19.33 6.5'),
    path('M9.5 6.5L9.5 18.2'),
    path('M14.5 6.5L14.5 18.2'),
    path('M9.13 18.08L8 21.5L16 21.5L14.87 18.08'),
  ],
  'celtic-harp': () => [
    path('M5 5C8 2.5 12 7 18.5 3.5C22 10 19 17 11.5 21.5L9 21.5Z'),
    path('M9.5 6L9.5 17'),
    path('M12.7 6.2L12.7 18'),
    path('M15.9 4.58L15.9 15.5'),
  ],
  kora: (p) => [
    round(12, 15.5, 6, p),
    path('M12 2.5L12 9.5'),
    path('M7.5 6.5L8.32 10.76'),
    path('M16.5 6.5L15.68 10.76'),
    path('M12 9.5L10 17.5M12 9.5L14 17.5'),
    path('M10 17.5L14 17.5'),
  ],
  berimbau: (p) => [
    path('M5.5 2.5C13.5 7 13.5 17 5.5 21.5'),
    path('M5.5 2.5L5.5 21.5'),
    round(14.5, 15.5, 4, p),
    path('M5.5 15.5L10.88 15.5'),
  ],
  'hurdy-gurdy': (p) => [
    path(
      'M2.5 14C2.5 11 5.5 9.5 8.5 10.2C11 10.8 12 9.5 14.5 9.5C17.5 9.5 19 11.5 19 14.5S17.5 20 14.5 20C12 20 11 18.2 8.5 18.8C5.5 19.5 2.5 17 2.5 14Z',
    ),
    rect(5.5, 7, 10, 3, R(0.5, p, 1.5)),
    path('M8 7L8 4M10.5 7L10.5 4M13 7L13 4'),
    round(14.5, 15, 2, p),
    path('M19 14.5L21.5 14.5L21.5 19'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  guzheng: P(4, ['pluck'], press(1, [12.52, 12.25], 0.8)),
  shamisen: P(4, ['pluck'], swing(ALL, [12, 12], 6)),
  balalaika: P(5, ['strum'], swing(ALL, [12, 12], 7)),
  lyre: P(5, ['strum'], rattle([2, 3], [12, 12.35], 0.8)),
  'celtic-harp': P(4, ['strum'], rattle([1, 2, 3], [12.7, 11.29], 0.8)),
  kora: P(6, ['pluck'], swing(ALL, [12, 21.5], 5)),
  berimbau: P(4, ['twang'], rattle(1, [5.5, 12], 0.8)),
  'hurdy-gurdy': P(5, ['crank'], swing([3, 4], [14.5, 14.8], 20)),
}
