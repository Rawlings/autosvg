// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, swing } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'piggy-gift': 'holidays',
  'award-plaque': 'holidays',
  'engraved-plate': 'holidays',
  'keepsake-box': 'holidays',
  'christmas-tree': 'holidays',
  'christmas-ornament': 'holidays',
  'tree-topper-star': 'holidays',
  'angel-figure': 'holidays',
  'nativity-manger': 'holidays',
  mistletoe: 'holidays',
}

export const recipes: Record<string, Recipe> = {
  'piggy-gift': () => [
    path(
      'M5 12C5 8.5 8.5 6 12.5 6C14 6 15.5 6.3 16.5 7L19.5 5.5L19 9C20 10 20.5 11 20.5 12.5L21.5 12.5L21.5 16.5L19.5 16.5C19 17.5 18 18.5 17 19L17 21L14 21L14 19.5L10 19.5L10 21L7 21L7 18.5C5.5 17 5 15 5 13Z',
    ),
    path('M11 6C9.5 3.5 6.5 2.5 6.5 4S9 6.5 11 6C13 6.5 15.5 5.5 15.5 4S12.5 3.5 11 6Z'),
    dot(17, 11.5),
    path('M5 13C3 13 2 11 3 9.5'),
  ],
  'award-plaque': (p) => [
    rect(4, 2.5, 16, 19, R(3, p, 8)),
    path('M12 5.5L13.3 8.2L16.3 8.6L14.1 10.7L14.7 13.6L12 12.2L9.3 13.6L9.9 10.7L7.7 8.6L10.7 8.2Z'),
    path('M8.5 17.5L15.5 17.5'),
  ],
  'engraved-plate': () => [
    path(
      'M5.5 6L18.5 6C18.5 7.7 19.8 9 21.5 9L21.5 15C19.8 15 18.5 16.3 18.5 18L5.5 18C5.5 16.3 4.2 15 2.5 15L2.5 9C4.2 9 5.5 7.7 5.5 6Z',
    ),
    path('M7.5 10.5L16.5 10.5'),
    path('M9.5 13.5L14.5 13.5'),
    dot(5.5, 12),
    dot(18.5, 12),
  ],
  'keepsake-box': (p) => [
    rect(3, 10.5, 18, 10, R(2, p, 5)),
    poly(
      [
        [3, 10.5],
        [5, 4],
        [19, 4],
        [21, 10.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path(
      'M12 17.5C10 16.3 9 15.3 9 14.1C9 13.2 9.6 12.6 10.5 12.6C11.1 12.6 11.7 13 12 13.6C12.3 13 12.9 12.6 13.5 12.6C14.4 12.6 15 13.2 15 14.1C15 15.3 14 16.3 12 17.5Z',
    ),
  ],
  'christmas-tree': (p) => [
    poly(
      [
        [12, 2.5],
        [17, 9],
        [14.5, 9],
        [19, 15],
        [16, 15],
        [20, 19],
        [4, 19],
        [8, 15],
        [5, 15],
        [9.5, 9],
        [7, 9],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M12 19L12 21.5'),
  ],
  'christmas-ornament': (p) => [
    round(12, 14, 7.5, p),
    rect(9.5, 3.5, 5, 3, R(1, p, 1.5)),
    path('M4.8 12C7.3 14 9.5 14 12 12S16.7 10 19.2 12'),
  ],
  'tree-topper-star': (p) => [
    path('M12 2.5L13.3 5.3L16.5 5.7L14.2 7.9L14.8 11L12 9.5L9.2 11L9.8 7.9L7.5 5.7L10.7 5.3Z'),
    poly(
      [
        [12, 12.5],
        [16, 17],
        [14, 17],
        [18, 21.5],
        [6, 21.5],
        [10, 17],
        [8, 17],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M12 9.5L12 12.76'),
  ],
  'angel-figure': (p) => [
    round(12, 8, 3, p),
    path('M9 3.2C10.5 2.4 13.5 2.4 15 3.2'),
    path('M12 10.75L17 21.5L7 21.5Z'),
    path('M10.56 13.85C6 10.5 3 11 2.5 12.5C3 15.5 5.5 17.5 9.14 16.89'),
    path('M13.44 13.85C18 10.5 21 11 21.5 12.5C21 15.5 18.5 17.5 14.86 16.89'),
  ],
  'nativity-manger': (p) => [
    poly(
      [
        [2.5, 10],
        [12, 3],
        [21.5, 10],
      ],
      [1, 1, 1],
      p,
    ),
    path('M5 9.88L5 21'),
    path('M19 9.88L19 21'),
    path('M8 15L16 15L14.5 18.5L9.5 18.5Z'),
    path('M9.42 18.32L8 21'),
    path('M14.58 18.32L16 21'),
  ],
  mistletoe: (p) => [
    path('M12 3v7'),
    path('M12 10C10 9 6 9.5 4 13C7 15 10.5 13.5 12 10Z'),
    path('M12 10C14 9 18 9.5 20 13C17 15 13.5 13.5 12 10Z'),
    round(12, 14.5, 2, p),
    round(9, 18.5, 2, p),
    round(15, 18.5, 2, p),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'piggy-gift': P(4, ['lift'], lift(ALL, [12.05, 21], 1)),
  'award-plaque': P(3, ['pop'], pop(1, [12, 9.55], 0.12)),
  'engraved-plate': P(5, ['pop'], pop(ALL, [12, 12], 0.06)),
  'keepsake-box': P(3, ['lift'], lift(1, [12, 10.5], 1.5)),
  'christmas-tree': P(2, ['swing'], swing(ALL, [12, 21.5], 5)),
  'christmas-ornament': P(3, ['swing'], swing(ALL, [12, 3.5], 9)),
  'tree-topper-star': P(3, ['pop'], pop(0, [12, 6.75], 0.12)),
  'angel-figure': P(5, ['swing'], swing(3, [9.8, 13.5], 8)),
  'nativity-manger': P(6, ['pop'], pop(3, [12, 18.5], 0.1)),
  mistletoe: P(6, ['swing'], swing(ALL, [12, 3], 8)),
}
