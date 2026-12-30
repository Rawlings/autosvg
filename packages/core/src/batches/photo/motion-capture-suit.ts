// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, press, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'motion-capture-suit': 'photo',
  'makeup-chair': 'photo',
  honeywagon: 'photo',
  'star-trailer': 'photo',
  'velvet-rope': 'photo',
  'film-award': 'photo',
  'popcorn-bucket': 'photo',
  'drive-in-screen': 'photo',
  'cinema-ticket': 'photo',
  'three-d-glasses': 'photo',
}

export const recipes: Record<string, Recipe> = {
  'motion-capture-suit': (p) => [
    round(12, 5, 2.5, p),
    pline(
      [
        [3.5, 13],
        [8, 10],
        [16, 10],
        [20.5, 13],
      ],
      [0, 1, 1, 0],
      p,
    ),
    pline(
      [
        [9, 10],
        [9.5, 15.5],
        [8, 21.5],
      ],
      [0, 1, 0],
      p,
    ),
    pline(
      [
        [15, 10],
        [14.5, 15.5],
        [16, 21.5],
      ],
      [0, 1, 0],
      p,
    ),
    path('M9.5 15.5L14.5 15.5'),
    dot(12, 13),
  ],
  'makeup-chair': (p) => [
    rect(7.5, 2.5, 9, 5, R(1.5, p, 2.5)),
    path('M9.5 7.5L9.5 13M14.5 7.5L14.5 13'),
    path('M4.5 13L19.5 13'),
    path('M6 13L18 21.5'),
    path('M18 13L6 21.5'),
  ],
  honeywagon: (p) => [
    rect(2.5, 3.5, 17, 12.5, R(2, p, 6.25)),
    rect(5.5, 6.5, 3.5, 9.5, R(0.5, p, 1.75)),
    rect(13, 6.5, 3.5, 9.5, R(0.5, p, 1.75)),
    path('M19.5 13.5L21.5 13.5'),
    round(7, 18.5, 2.5, p),
    round(15, 18.5, 2.5, p),
  ],
  'star-trailer': (p) => [
    rect(2.5, 4, 17, 12.5, R(3, p, 6.25)),
    path('M19.35 14.5L21.5 14.5'),
    path('M8.5 6.5L9.6 8.9L12 9.2L10.2 10.9L10.7 13.3L8.5 12.1L6.3 13.3L6.8 10.9L5 9.2L7.4 8.9Z'),
    rect(14, 8, 3, 8.5, R(0.5, p, 1.5)),
    round(9, 18.5, 2, p),
  ],
  'velvet-rope': () => [
    path('M4 4.5L4 20.5'),
    path('M20 4.5L20 20.5'),
    dot(4, 4),
    dot(20, 4),
    path('M4 7C6 15 18 15 20 7'),
    path('M2.5 20.5L5.5 20.5M18.5 20.5L21.5 20.5'),
  ],
  'film-award': (p) => [
    poly(
      [
        [12, 2.5],
        [13.8, 6.3],
        [18, 6.9],
        [15, 9.8],
        [15.7, 14],
        [12, 12],
        [8.3, 14],
        [9, 9.8],
        [6, 6.9],
        [10.2, 6.3],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M12 12L12 17.5'),
    rect(7, 17.5, 10, 4, R(1, p, 2)),
  ],
  'popcorn-bucket': () => [
    path('M5.5 9.5L7.5 21.5L16.5 21.5L18.5 9.5Z'),
    path('M5.5 9.5C3.5 7.5 5.5 4.5 8 5.5C8 2.5 12 1.8 13.5 4.5C15.5 3 19 4.5 17.5 7C20 7 20.5 9 18.5 9.5'),
    path('M10 9.5L10.6 21.5'),
    path('M14 9.5L13.4 21.5'),
  ],
  'drive-in-screen': (p) => [
    rect(2.5, 2.5, 19, 10, R(1.5, p, 5)),
    path('M5 12.5L5 21.5'),
    path('M19 12.5L19 21.5'),
    poly(
      [
        [8.5, 19.5],
        [8.5, 17.5],
        [10, 15],
        [14, 15],
        [15.5, 17.5],
        [15.5, 19.5],
      ],
      [1, 1, 1, 1, 1, 1],
      p,
    ),
    path('M9.5 19.5L9.5 21.5M14.5 19.5L14.5 21.5'),
    poly(
      [
        [10.5, 5],
        [14.5, 7.5],
        [10.5, 10],
      ],
      [0.5, 0.5, 0.5],
      p,
    ),
  ],
  'cinema-ticket': (p) => [
    path('M2.5 7L21.5 7L21.5 10C18.5 10 18.5 14 21.5 14L21.5 17L2.5 17L2.5 14C5.5 14 5.5 10 2.5 10Z'),
    path('M16 7L16 9'),
    path('M16 11L16 13'),
    path('M16 15L16 17'),
    poly(
      [
        [9, 9.5],
        [13, 12],
        [9, 14.5],
      ],
      [0.5, 0.5, 0.5],
      p,
    ),
  ],
  'three-d-glasses': (p) => [
    path('M2.5 10L21.5 10L21.5 17.5L15 17.5L12 14.5L9 17.5L2.5 17.5Z'),
    rect(5, 12, 4.5, 3, R(0.5, p, 1.5)),
    rect(14.5, 12, 4.5, 3, R(0.5, p, 1.5)),
    path('M2.5 10L4 6.5'),
    path('M21.5 10L20 6.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'motion-capture-suit': P(6, ['move'], swing(ALL, [12, 21.5], 5)),
  'makeup-chair': P(5, ['sit'], press(ALL, [12, 21.5], 0.8)),
  honeywagon: P(6, ['drive'], lift(ALL, [12, 12.25], 0.8)),
  'star-trailer': P(5, ['shine'], pop(2, [8.5, 10], 0.12)),
  'velvet-rope': P(6, ['sway'], swing(4, [12, 7], 5)),
  'film-award': P(3, ['gleam'], pop(0, [12, 8.5], 0.12)),
  'popcorn-bucket': P(4, ['pop'], pop(1, [12.21, 9.5], 0.12)),
  'drive-in-screen': P(6, ['play'], pop(5, [12, 7.5], 0.15)),
  'cinema-ticket': P(5, ['tear'], swing(ALL, [12, 12], 6)),
  'three-d-glasses': P(5, ['wear'], press(ALL, [12, 12], 0.8)),
}
