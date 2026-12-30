// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, press, stagger, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'report-cover': 'office',
  'sticker-sheet': 'office',
  'label-maker': 'office',
  'label-roll': 'office',
  bookplate: 'office',
  'page-flag': 'office',
  'highlighter-set': 'office',
  'crayon-box': 'office',
  'paint-box': 'office',
  'glue-bottle': 'office',
}

export const recipes: Record<string, Recipe> = {
  'report-cover': (p) => [
    rect(5, 3, 15, 18, R(2, p, 7.5)),
    rect(3, 6, 4, 12, R(1.5, p, 2)),
    path('M10.5 8L16.5 8'),
    path('M10.5 11.5L14.5 11.5'),
  ],
  'sticker-sheet': (p) => [
    rect(3, 2.5, 18, 19, R(2, p, 9)),
    round(8.5, 8, 2.5, p),
    path('M15.5 5L16.4 7L18.6 7.2L16.9 8.7L17.4 10.9L15.5 9.8L13.6 10.9L14.1 8.7L12.4 7.2L14.6 7Z'),
    rect(6, 13.5, 5, 5, R(1.5, p, 2.5)),
    path(
      'M15.5 18.5L13.3 16.4C12.1 15.2 12.5 13.5 13.9 13.5C14.7 13.5 15.2 14 15.5 14.6C15.8 14 16.3 13.5 17.1 13.5C18.5 13.5 18.9 15.2 17.7 16.4Z',
    ),
  ],
  'label-maker': (p) => [
    rect(5, 9, 14, 12.5, R(2.5, p, 6.25)),
    rect(8, 12, 8, 3.5, R(1, p, 1.75)),
    pline(
      [
        [8, 9],
        [8, 3],
        [10, 4.5],
        [12, 3],
        [14, 4.5],
        [16, 3],
        [16, 9],
      ],
      [0, 0.5, 0.5, 0.5, 0.5, 0.5, 0],
      p,
    ),
    dot(9, 18.5),
    dot(12, 18.5),
    dot(15, 18.5),
  ],
  'label-roll': (p) => [
    round(10.5, 12, 7.5, p),
    round(10.5, 12, 2.5, p),
    pline(
      [
        [10.5, 19.5],
        [21, 19.5],
        [21, 14.5],
        [17.5, 14.5],
      ],
      [0, 1, 1, 0],
      p,
    ),
  ],
  bookplate: (p) => [
    rect(4, 2.5, 16, 19, R(2, p, 8)),
    path('M4 17.5L20 17.5'),
    path(
      'M9 6L15 6C15 7 15.8 7.8 16.8 7.8L16.8 11.7C15.8 11.7 15 12.5 15 13.5L9 13.5C9 12.5 8.2 11.7 7.2 11.7L7.2 7.8C8.2 7.8 9 7 9 6Z',
    ),
    path('M10 9.75L14 9.75'),
  ],
  'page-flag': (p) => [
    path(
      'M17 7L17 4.5A1.5 1.5 0 0 0 15.5 3L4.5 3A1.5 1.5 0 0 0 3 4.5L3 19.5A1.5 1.5 0 0 0 4.5 21L15.5 21A1.5 1.5 0 0 0 17 19.5L17 12',
    ),
    poly(
      [
        [12, 7],
        [21.5, 7],
        [19.5, 9.5],
        [21.5, 12],
        [12, 12],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M6 14L10 14'),
    path('M6 17.5L13 17.5'),
  ],
  'highlighter-set': (p) => [
    rect(3.5, 9.5, 4, 11.5, R(1.5, p, 2)),
    path('M4 9.5L4 5L7 3L7 9.5Z'),
    rect(10, 9.5, 4, 11.5, R(1.5, p, 2)),
    path('M10.5 9.5L10.5 5L13.5 3L13.5 9.5Z'),
    rect(16.5, 9.5, 4, 11.5, R(1.5, p, 2)),
    path('M17 9.5L17 5L20 3L20 9.5Z'),
  ],
  'crayon-box': (p) => [
    rect(4, 11, 16, 10, R(2, p, 5)),
    pline(
      [
        [6, 11],
        [6, 7],
        [8, 3],
        [10, 7],
        [10, 11],
      ],
      [0, 0.5, 0.5, 0.5, 0],
      p,
    ),
    pline(
      [
        [10, 11],
        [10, 7],
        [12, 3],
        [14, 7],
        [14, 11],
      ],
      [0, 0.5, 0.5, 0.5, 0],
      p,
    ),
    pline(
      [
        [14, 11],
        [14, 7],
        [16, 3],
        [18, 7],
        [18, 11],
      ],
      [0, 0.5, 0.5, 0.5, 0],
      p,
    ),
    path('M8 16L16 16'),
  ],
  'paint-box': (p) => [
    rect(2.5, 11, 19, 10, R(2, p, 5)),
    pline(
      [
        [4, 11],
        [5.5, 3.5],
        [18.5, 3.5],
        [20, 11],
      ],
      [0, 1.5, 1.5, 0],
      p,
    ),
    round(7, 16, 2, p),
    round(12, 16, 2, p),
    round(17, 16, 2, p),
    path('M8 7.5L16 7.5'),
  ],
  'glue-bottle': (p) => [
    poly(
      [
        [6, 11],
        [8.5, 8.5],
        [15.5, 8.5],
        [18, 11],
        [18, 21],
        [6, 21],
      ],
      [2, 2, 2, 2, 2, 2],
      p,
    ),
    poly(
      [
        [9.5, 8.5],
        [10.5, 4.5],
        [13.5, 4.5],
        [14.5, 8.5],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M12 4.5L12 2.5'),
    rect(8.5, 13, 7, 4.5, R(1, p, 2.25)),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'report-cover': P(4, ['swing'], swing(ALL, [3, 12], 6)),
  'sticker-sheet': P(5, ['pop'], pop(1, [8.5, 8], 0.15)),
  'label-maker': P(6, ['lift'], lift(2, [12, 3.13], 1.5)),
  'label-roll': P(3, ['swing'], swing([0, 1], [10.5, 12], 12)),
  bookplate: P(4, ['pop'], pop([2, 3], [12, 9.75], 0.1)),
  'page-flag': P(4, ['lift'], lift(1, [20.96, 9.5], 1.5)),
  'highlighter-set': P(6, ['lift'], ...stagger([1, 3, 5], { x: 0, y: -1 })),
  'crayon-box': P(5, ['lift'], lift([1, 2, 3], [12, 3.61], 1)),
  'paint-box': P(6, ['pop'], pop([2, 3, 4], [12, 16], 0.12)),
  'glue-bottle': P(4, ['press'], press(ALL, [12, 21], 1)),
}
