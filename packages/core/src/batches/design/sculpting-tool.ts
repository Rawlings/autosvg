// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, on, P, type PoseSpec, pop, pulse, rattle, swing, wave } from '../../poses/dsl.ts'
import { path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'sculpting-tool': 'design',
  'wire-cutter-loop': 'design',
  'modeling-stand': 'design',
  'wood-carving-knife': 'design',
  'wood-burner': 'design',
  'leather-stamp': 'design',
  'stitching-awl': 'design',
  'candle-mold': 'design',
  'wax-melting-pot': 'design',
}

export const recipes: Record<string, Recipe> = {
  'sculpting-tool': () => [
    path('M8.5 15.5L15 9'),
    path('M15 9C14 6 16 3.5 19 3.5c1.5 0 1.5 0 1.5 1.5C20.5 8 18 10 15 9z'),
    path('M8.5 15.5C6 14.5 3.5 17 3.5 20.5C7 20.5 9.5 18 8.5 15.5Z'),
  ],
  'wire-cutter-loop': (p) => [
    rect(2.5, 9.5, 3.5, 10, R(1.75, p, 1.75)),
    rect(18, 9.5, 3.5, 10, R(1.75, p, 1.75)),
    path('M6 14.5C11 14.5 16 12 16 8.5A4 4 0 0 0 8 8.5C8 12 13 14.5 18 14.5'),
  ],
  'modeling-stand': () => [
    path('M7.5 9.5C6 7 7.5 5 9.5 5C10 2 15.5 2 16 5.5C18 6 18 8.5 16.5 9.5'),
    path('M4.5 9.5L19.5 9.5'),
    path('M9 9.5L6 21'),
    path('M15 9.5L18 21'),
    path('M7.5 15.5L16.5 15.5'),
  ],
  'wood-carving-knife': (p) => [
    poly(
      [
        [2.74, 17.58],
        [11.58, 8.74],
        [14.76, 11.92],
        [5.92, 20.76],
      ],
      [2, 2, 2, 2],
      p,
    ),
    poly(
      [
        [10.5, 9.5],
        [20.5, 1.5],
        [14.5, 13.5],
      ],
      [1, 1, 1],
      p,
    ),
    path('M13.5 19C16 20 19.5 19.5 20 17S17 14 16.5 16'),
  ],
  'wood-burner': (p) => [
    poly(
      [
        [8.87, 11.69],
        [15.94, 4.62],
        [19.13, 7.81],
        [12.06, 14.88],
      ],
      [2, 2, 2, 2],
      p,
    ),
    path('M10.59 13.41L4 20'),
    path('M17.66 6.34C19.5 4.5 21 5 21 2.5'),
    path('M9 20.5C10.5 19 12 21.5 13.5 20.5S16.5 21.5 18 20.5'),
  ],
  'leather-stamp': () => [
    path(
      'M5 3.5C7 5 9 5 12 5S17 5 19 3.5L20.5 6.5C19 8 19 10 19 12S19 16 20.5 17.5L19 20.5C17 19 15 19 12 19S7 19 5 20.5L3.5 17.5C5 16 5 14 5 12S5 8 3.5 6.5Z',
    ),
    path('M12 8.5L13.1 10.7L15.5 11.1L13.8 12.8L14.2 15.2L12 14.1L9.8 15.2L10.2 12.8L8.5 11.1L10.9 10.7Z'),
  ],
  'stitching-awl': (p) => [
    path('M8 13L11 16C10.5 17 10 18 8.5 19.5C7 21 4.5 21 3.5 20S3 17 4.5 15.5C6 14 7 13.5 8 13Z'),
    path('M9.5 14.5L20.5 3.5'),
    round(17, 7, 0.5, p),
    path('M17 7c2 2 3 5 1 7s-5 1-4 4'),
  ],
  'candle-mold': () => [
    path('M4 5.5L20 5.5'),
    path('M7 5.5L7 18C7 19.7 8.3 21 10 21L14 21C15.7 21 17 19.7 17 18L17 5.5'),
    path('M12 2.5L12 9'),
    path('M7 11.5C8.7 10 10.3 10 12 11.5S15.3 13 17 11.5'),
  ],
  'wax-melting-pot': () => [
    path('M6 8L18 8L18 18C18 19.7 16.7 21 15 21L9 21C7.3 21 6 19.7 6 18Z'),
    path('M6 12L3 8L6 8'),
    path('M18 10.5L18.5 10.5C22.5 10.5 22.5 17.5 18.5 17.5L18 17.5'),
    path('M6 13C8 11.5 10 14.5 12 13S16 11.5 18 13'),
    path('M10 5.5C9 4.5 11 4 10 3'),
    path('M14 5.5C13 4.5 15 4 14 3'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'sculpting-tool': P(3, ['scrape'], lift(ALL, [12, 12], 1)),
  'wire-cutter-loop': P(
    3,
    ['pull'],
    on(0, [4.25, 14.5], pulse(1, { t: 0, w: 0.6, x: -1 })),
    on(1, [19.75, 14.5], pulse(1, { t: 0.2, w: 0.6, x: 1 })),
    on(2, [12, 9.5], pulse(1, { t: 0.2, w: 0.6, s: -0.08 })),
  ),
  'modeling-stand': P(5, ['turn'], swing(0, [12, 9.5], 6)),
  'wood-carving-knife': P(3, ['carve'], lift([0, 1], [11.07, 12.02], 1)),
  'wood-burner': P(
    4,
    ['burn'],
    lift([0, 1, 2], [12.5, 11.25], 1),
    on(3, [13.5, 20.4], pulse(1, { t: 0.4, w: 0.5, s: 0.1 })),
  ),
  'leather-stamp': P(2, ['stamp'], pop(1, [12, 11.85], 0.15)),
  'stitching-awl': P(4, ['pierce'], lift(ALL, [11.74, 12.1], 1)),
  'candle-mold': P(4, ['settle'], rattle(ALL, [12, 21], 0.8), on(3, [12, 11.5], wave(1, { n: 2, y: 1 }))),
  'wax-melting-pot': P(
    6,
    ['melt'],
    on(4, [10, 4.25], pulse(1, { t: 0, w: 0.6, y: -1 })),
    on(5, [14, 4.25], pulse(1, { t: 0.3, w: 0.6, y: -1 })),
  ),
}
