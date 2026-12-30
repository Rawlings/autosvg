// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, pop, rattle, swing } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'gilded-frame': 'design',
  'mobile-sculpture': 'design',
  'abstract-sculpture': 'design',
  'kinetic-ring': 'design',
  'origami-boat': 'design',
  'color-wheel': 'design',
  'light-box': 'design',
  'flat-file': 'design',
}

export const recipes: Record<string, Recipe> = {
  'gilded-frame': (p) => [
    path(
      'M6.5 2.5H17.5C17.5 4.8 18.7 6 21 6V18C18.7 18 17.5 19.2 17.5 21.5H6.5C6.5 19.2 5.3 18 3 18V6C5.3 6 6.5 4.8 6.5 2.5z',
    ),
    rect(7.5, 7, 9, 10, R(1, p, 4.5)),
    pline(
      [
        [7.5, 14.5],
        [11, 11.5],
        [16.5, 16],
      ],
      [0, 0.5, 0],
      p,
    ),
  ],
  'mobile-sculpture': (p) => [
    path(
      'M11 2.5L11 6M5.5 6L16.5 6M5.5 6L5.5 11M16.5 6L16.5 10.5M13 10.5L19.5 10.5M13 10.5L13 15.61M19.5 10.5L19.5 14',
    ),
    round(5.5, 14, 3, p),
    poly(
      [
        [13, 15],
        [10, 21],
        [16, 21],
      ],
      [0.5, 0.5, 0.5],
      p,
    ),
    round(19.5, 15.5, 1.5, p),
  ],
  'abstract-sculpture': (p) => [
    path('M9 17.5C5 15 4.5 9 7.5 5.5C10.5 2 16 2.5 18 5.5C20 9 17.5 10.5 16 12.5C15 14 15.5 16 15 17.5'),
    path('M11.5 6.5C13.5 6 15 7.5 14 9.5C13 11.5 11 13 9.5 11.5C8 10 9.5 7 11.5 6.5z'),
    rect(5.5, 17.5, 13, 4, R(1, p, 2)),
  ],
  'kinetic-ring': (p) => [
    round(12, 10, 7.5, p),
    path('M5.86 5.7C8.44 2.01 20.72 10.62 18.14 14.3S3.28 9.38 5.86 5.7Z'),
    path('M5.86 14.3C3.28 10.62 15.56 2.01 18.14 5.7S8.44 17.99 5.86 14.3Z'),
    path('M12 17.5L12 21.5'),
    path('M7 21.5L17 21.5'),
  ],
  'origami-boat': (p) => [
    poly(
      [
        [2.5, 13.5],
        [21.5, 13.5],
        [17, 20.5],
        [7, 20.5],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    poly(
      [
        [6.5, 13.5],
        [12, 3.5],
        [17.5, 13.5],
      ],
      [0.5, 0.5, 0.5],
      p,
    ),
    path('M12 4.04L12 13.5'),
  ],
  'color-wheel': (p) => [
    round(12, 12, 9.5, p),
    round(12, 12, 3.5, p),
    path('M12 2.5V8.5M12 15.5V21.5M3.8 7.25L9 10.25M15 13.75L20.2 16.75M3.8 16.75L9 13.75M15 10.25L20.2 7.25'),
  ],
  'light-box': (p) => [
    poly(
      [
        [6, 11.5],
        [18, 11.5],
        [21.5, 17],
        [2.5, 17],
      ],
      [1, 1, 1, 1],
      p,
    ),
    rect(2.5, 17, 19, 4, R(1, p, 2)),
    path('M12 3L12 7.5'),
    path('M5.5 4.5L8 8'),
    path('M18.5 4.5L16 8'),
  ],
  'flat-file': (p) => [
    rect(2.5, 4, 19, 14.5, R(1.5, p, 7.25)),
    path('M2.5 9H21.5M2.5 13.5H21.5'),
    path('M10 6.5H14M10 11.25H14M10 16H14'),
    path('M5 18.5L5 21'),
    path('M19 18.5L19 21'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'gilded-frame': P(3, ['pop'], pop(ALL, [12, 12], 0.06)),
  'mobile-sculpture': P(4, ['swing'], swing(ALL, [11, 2.5], 6)),
  'abstract-sculpture': P(3, ['swing'], swing([0, 1], [12, 17.5], 5)),
  'kinetic-ring': P(5, ['spin'], swing([1, 2], [12, 10], 20)),
  'origami-boat': P(3, ['bob'], swing(ALL, [12, 12.27], 5)),
  'color-wheel': P(3, ['spin'], swing(ALL, [12, 12], 30)),
  'light-box': P(5, ['glow'], pop([2, 3, 4], [12, 11.5], 0.15)),
  'flat-file': P(5, ['slide'], rattle(2, [12, 11.25], 1)),
}
