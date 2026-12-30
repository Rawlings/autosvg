// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, press, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  bookshelf: 'home',
  'tv-stand': 'home',
  crib: 'home',
  'bunk-bed': 'home',
  'mirror-standing': 'home',
  'coat-rack': 'home',
  'shoe-rack': 'home',
  'floor-lamp': 'home',
  'desk-lamp': 'home',
  chandelier: 'home',
}

export const recipes: Record<string, Recipe> = {
  bookshelf: (p) => [
    rect(3, 3, 18, 18, R(2, p, 9)),
    path('M3 12L21 12'),
    path('M6 12L6 5.5L9 5.5L9 12M9 7L12 7L12 12'),
    poly(
      [
        [11.78, 5.89],
        [14.6, 4.87],
        [16.82, 10.97],
        [14, 12],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M6 21L6 18L13 18L13 21M7 18L7 15L12 15L12 18M15 21L15 14.5L18 14.5L18 21'),
  ],
  'tv-stand': (p) => [
    rect(4.5, 3.5, 15, 10, R(2, p, 5)),
    path('M12 13.5L12 16'),
    rect(3, 16, 18, 3.5, R(1, p, 1.75)),
    path('M6 19.5L6 21'),
    path('M18 19.5L18 21'),
  ],
  crib: (p) => [
    rect(2.5, 3.5, 3, 15.5, R(1.5, p, 1.5)),
    rect(18.5, 3.5, 3, 15.5, R(1.5, p, 1.5)),
    path('M5.5 8.5L18.5 8.5M5.5 15.5L18.5 15.5M9 8.5L9 15.5M12 8.5L12 15.5M15 8.5L15 15.5'),
    path('M4 19L4 21M20 19L20 21'),
  ],
  'bunk-bed': (p) => [
    path('M4 3L4 21'),
    path('M20 3L20 21'),
    path('M4 9.5L20 9.5'),
    path('M4 17.5L20 17.5'),
    rect(6.5, 6, 5, 3.5, R(1.5, p, 1.75)),
    rect(6.5, 14, 5, 3.5, R(1.5, p, 1.75)),
  ],
  'mirror-standing': () => [
    path('M12 2.5C15.5 2.5 17 5.5 17 9.5S15.5 16.5 12 16.5S7 13.5 7 9.5S8.5 2.5 12 2.5Z'),
    path('M10 9L12.5 6.5'),
    path('M12 16.5L12 19.56'),
    path('M8 21L12 19.5L16 21'),
  ],
  'coat-rack': () => [path('M12 3L12 19'), path('M7 6C7 8.8 9.2 10 12 10s5-1.2 5-4'), path('M7 21L12 17.5L17 21')],
  'shoe-rack': () => [
    path('M3.5 10.5L20.5 10.5'),
    path('M3.5 19.5L20.5 19.5'),
    path('M5 10.5L5 5L8 5C8.8 7.5 11.5 7 11.5 10.5'),
    path('M14 10.5L14 5L17 5C17.8 7.5 20.5 7 20.5 10.5'),
    path('M5 19.5L5 14L8 14C8.8 16.5 11.5 16 11.5 19.5'),
    path('M14 19.5L14 14L17 14C17.8 16.5 20.5 16 20.5 19.5'),
  ],
  'floor-lamp': (p) => [
    poly(
      [
        [9, 2.5],
        [15, 2.5],
        [17, 8.5],
        [7, 8.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M12 8.5L12 21'),
    path('M8 21H16'),
    path('M15 8.5L15 12'),
    dot(15, 12.5),
  ],
  'desk-lamp': (p) => [
    path('M5 20.5L15 20.5'),
    pline(
      [
        [10, 20.5],
        [6, 13],
        [11.38, 6.06],
      ],
      [0, 1, 0],
      p,
    ),
    poly(
      [
        [10.5, 4.5],
        [14, 3],
        [20.5, 8.5],
        [15, 12.5],
      ],
      [2, 2, 2, 2],
      p,
    ),
  ],
  chandelier: (p) => [
    path('M12 5L12 16'),
    path('M5 16C5 9.5 19 9.5 19 16'),
    poly(
      [
        [3.5, 16],
        [6.5, 16],
        [7.5, 19.5],
        [2.5, 19.5],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    poly(
      [
        [10.5, 16],
        [13.5, 16],
        [14.5, 19.5],
        [9.5, 19.5],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    poly(
      [
        [17.5, 16],
        [20.5, 16],
        [21.5, 19.5],
        [16.5, 19.5],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
  ],
}

export const poses: Record<string, PoseSpec> = {
  bookshelf: P(5, ['pop'], pop(3, [14.3, 11.86], 0.12)),
  'tv-stand': P(5, ['pop'], pop(0, [12, 8.5], 0.08)),
  crib: P(4, ['swing'], swing(ALL, [12, 21], 4)),
  'bunk-bed': P(6, ['press'], press(ALL, [12, 21], 0.8)),
  'mirror-standing': P(4, ['swing'], swing([0, 1], [12, 9.5], 6)),
  'coat-rack': P(3, ['swing'], swing(ALL, [12, 21], 4)),
  'shoe-rack': P(6, ['lift'], lift([2, 3], [12.75, 10.5], 1)),
  'floor-lamp': P(5, ['swing'], swing([3, 4], [15, 8.5], 12)),
  'desk-lamp': P(3, ['swing'], swing(2, [12, 6], 6)),
  chandelier: P(5, ['swing'], swing(ALL, [12, 5], 5)),
}
