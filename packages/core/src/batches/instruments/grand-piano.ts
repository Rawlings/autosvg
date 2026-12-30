// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, pop, press, rattle, stagger, swing } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'grand-piano': 'instruments',
  'upright-piano': 'instruments',
  organ: 'instruments',
  'accordion-bandoneon': 'instruments',
  concertina: 'instruments',
  harpsichord: 'instruments',
  keytar: 'instruments',
  melodica: 'instruments',
}

export const recipes: Record<string, Recipe> = {
  'grand-piano': () => [
    path(
      'M4 21.5L4 7C4 4.3 5.7 2.5 8.5 2.5C11.2 2.5 12.5 4.5 12.7 7C12.9 9.5 14 10.7 16.2 11.2C18.8 11.8 20 13.5 20 16L20 21.5Z',
    ),
    path('M4 16.5L20 16.5'),
    path('M8 16.5L8 21.5'),
    path('M12 16.5L12 21.5'),
    path('M16 16.5L16 21.5'),
  ],
  'upright-piano': (p) => [
    rect(4, 3, 16, 8, R(1.5, p, 4)),
    rect(2.5, 11, 19, 5, R(1, p, 2.5)),
    path('M7.5 11L7.5 13.5M10.5 11L10.5 13.5M13.5 11L13.5 13.5M16.5 11L16.5 13.5'),
    path('M4.5 16L4.5 21.5'),
    path('M19.5 16L19.5 21.5'),
  ],
  organ: (p) => [
    path('M4 12L4 6.5L7 6.5L7 12'),
    path('M10.5 12L10.5 2.5L13.5 2.5L13.5 12'),
    path('M17 12L17 6.5L20 6.5L20 12'),
    rect(2.5, 12, 19, 5, R(1, p, 2.5)),
    path('M6 14.5L18 14.5'),
    path('M5 17L5 21.5M19 17L19 21.5'),
  ],
  'accordion-bandoneon': (p) => [
    rect(2.5, 5, 5, 14, R(1.5, p, 2.5)),
    rect(16.5, 5, 5, 14, R(1.5, p, 2.5)),
    path(
      'M7.5 6.5L9.75 8.5L12 6.5L14.25 8.5L16.5 6.5M7.5 17.5L9.75 15.5L12 17.5L14.25 15.5L16.5 17.5M9.75 8.5L9.75 15.5M14.25 8.5L14.25 15.5',
    ),
    dot(5, 12),
    dot(19, 12),
  ],
  concertina: (p) => [
    poly(
      [
        [2.5, 8],
        [5.5, 4.5],
        [8.5, 8],
        [8.5, 16],
        [5.5, 19.5],
        [2.5, 16],
      ],
      [1, 1, 1, 1, 1, 1],
      p,
    ),
    poly(
      [
        [15.5, 8],
        [18.5, 4.5],
        [21.5, 8],
        [21.5, 16],
        [18.5, 19.5],
        [15.5, 16],
      ],
      [1, 1, 1, 1, 1, 1],
      p,
    ),
    path('M8.5 9L10.25 7L12 9L13.75 7L15.5 9M8.5 15L10.25 17L12 15L13.75 17L15.5 15M12 9L12 15'),
    dot(5.5, 12),
    dot(18.5, 12),
  ],
  harpsichord: (p) => [
    poly(
      [
        [4, 21.5],
        [4, 2.5],
        [9, 2.5],
        [20, 15],
        [20, 21.5],
      ],
      [1, 1, 1, 1, 1],
      p,
    ),
    path('M4 15L20 15'),
    path('M4 18.2L20 18.2'),
    path('M8 6L8 15'),
    path('M12 9L12 15'),
  ],
  keytar: (p) => [
    poly(
      [
        [7.65, 11.97],
        [18.04, 5.97],
        [21.79, 12.46],
        [11.4, 18.46],
      ],
      [2, 2, 2, 2],
      p,
    ),
    poly(
      [
        [2.46, 14.97],
        [7.65, 11.97],
        [9.4, 15],
        [4.21, 18],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M9.65 15.43L20.04 9.43'),
    path('M12.25 13.93L14 16.96M14.85 12.43L16.6 15.46M17.45 10.93L19.2 13.96'),
  ],
  melodica: (p) => [
    rect(5, 9.5, 16.5, 9, R(2, p, 4.5)),
    path('M5 13.5L21.5 13.5'),
    path('M9 13.5L9 18.5M13 13.5L13 18.5M17 13.5L17 18.5'),
    path('M5 11.5L4 11.5C2.5 11.5 2.5 10 2.5 9C2.5 5.5 5 4.5 9 4.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'grand-piano': P(5, ['play'], press([2, 3, 4], [12, 16.5], 0.8)),
  'upright-piano': P(5, ['play'], press(2, [12, 11], 0.8)),
  organ: P(6, ['sound'], ...stagger([0, 1, 2], { x: 0, y: -1 })),
  'accordion-bandoneon': P(5, ['squeeze'], press(0, [5, 12], 1.2)),
  concertina: P(5, ['squeeze'], press(0, [5.5, 12], 1.2)),
  harpsichord: P(5, ['pluck'], rattle([3, 4], [10, 10.5], 0.8)),
  keytar: P(4, ['rock'], swing(ALL, [11.94, 12.21], 6)),
  melodica: P(4, ['blow'], pop([0, 1, 2], [13.25, 14], 0.08)),
}
