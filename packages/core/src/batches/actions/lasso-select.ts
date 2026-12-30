// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, press, swing } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'lasso-select': 'actions',
  'marquee-select': 'actions',
  'paint-fill': 'actions',
  'magic-select': 'actions',
  'file-upload': 'actions',
  'trash-restore': 'actions',
  'text-select': 'actions',
  'drag-and-drop': 'actions',
  'expand-diagonal': 'actions',
  'collapse-arrows': 'actions',
  'fullscreen-corners': 'actions',
  'recycle-arrows': 'actions',
  'forward-arrow': 'actions',
  'reply-arrow': 'actions',
  'reply-all': 'actions',
  'fast-forward': 'actions',
  'scroll-wheel': 'actions',
  'cursor-click': 'actions',
}

export const recipes: Record<string, Recipe> = {
  'lasso-select': (p) => [
    path(
      'M5.6 14.6C4 13.4 3.1 11.8 3 10M4 6.5C5 4.9 6.7 3.8 8.8 3.4M12 4.1C13.3 4.9 14.7 4.9 16 4.1M19.2 4.9C20.5 6.1 21.2 7.8 21 9.6M19.5 12.7C18.2 13.9 16.5 14.6 14.5 14.7M11.5 14.8L8.93 15.47',
    ),
    round(7, 16, 2, p),
    path('M6 17.8C5 19.2 5.7 20.7 8 21'),
  ],
  'marquee-select': (p) => [
    pline(
      [
        [3, 6],
        [3, 3],
        [6, 3],
      ],
      [0, 1.5, 0],
      p,
    ),
    pline(
      [
        [16, 3],
        [19, 3],
        [19, 6],
      ],
      [0, 1.5, 0],
      p,
    ),
    pline(
      [
        [3, 16],
        [3, 19],
        [6, 19],
      ],
      [0, 1.5, 0],
      p,
    ),
    path('M9.5 3L12.5 3M3 9.5L3 12.5M19 9L19 11M9 19L11 19'),
    poly(
      [
        [12, 12],
        [21, 15.5],
        [17, 17],
        [15.5, 21],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
  ],
  'paint-fill': () => [
    path('M13.57 7.94C16.33 10.25 17.97 12.8 17.26 13.65S13.76 13.31 11 11S6.6 6.13 7.31 5.29S10.81 5.62 13.57 7.94Z'),
    path('M7.31 5.29L2.99 12.77C2.09 14.62 8.98 20.4 10.65 19.19L17.26 13.65'),
    path('M7.31 5.29C12.45 -0.84 22.41 7.52 17.26 13.65'),
    path('M19.8 15.5C20.8 17.2 21.5 18.2 21.5 19.2C21.5 21.4 18.1 21.4 18.1 19.2C18.1 18.2 18.8 17.2 19.8 15.5Z'),
  ],
  'magic-select': () => [
    path('M3.5 20.5L14 10'),
    path('M11 13L13 15'),
    path('M16.5 2.5C17 5.5 18 6.5 21 7C18 7.5 17 8.5 16.5 11.5C16 8.5 15 7.5 12 7C15 6.5 16 5.5 16.5 2.5Z'),
    path('M6 4v4M4 6h4'),
    path('M18.5 15L18.5 19M16.5 17L20.5 17'),
  ],
  'file-upload': (p) => [
    poly(
      [
        [5, 3],
        [14, 3],
        [19, 8],
        [19, 21],
        [5, 21],
      ],
      [2, 2, 2, 2, 2],
      p,
    ),
    pline(
      [
        [14, 3.15],
        [14, 8],
        [18.85, 8],
      ],
      [0, 1, 0],
      p,
    ),
    path('M12 17.5L12 11.91'),
    pline(
      [
        [9, 14.5],
        [12, 11.5],
        [15, 14.5],
      ],
      [0, 1, 0],
      p,
    ),
  ],
  'trash-restore': (p) => [
    path('M4.5 6.5L19.5 6.5'),
    pline(
      [
        [9.5, 6.5],
        [9.5, 3.5],
        [14.5, 3.5],
        [14.5, 6.5],
      ],
      [0, 1, 1, 0],
      p,
    ),
    path('M6.5 6.5L7.3 18.63A2 2 0 0 0 9.29 20.5L14.71 20.5A2 2 0 0 0 16.7 18.63L17.5 6.5'),
    path('M12 17L12 10.91'),
    pline(
      [
        [9.5, 13],
        [12, 10.5],
        [14.5, 13],
      ],
      [0, 1, 0],
      p,
    ),
  ],
  'text-select': (p) => [
    pline(
      [
        [3, 7],
        [3, 3],
        [7, 3],
      ],
      [0, 1.5, 0],
      p,
    ),
    pline(
      [
        [17, 3],
        [21, 3],
        [21, 7],
      ],
      [0, 1.5, 0],
      p,
    ),
    pline(
      [
        [3, 17],
        [3, 21],
        [7, 21],
      ],
      [0, 1.5, 0],
      p,
    ),
    pline(
      [
        [17, 21],
        [21, 21],
        [21, 17],
      ],
      [0, 1.5, 0],
      p,
    ),
    pline(
      [
        [7.5, 9.5],
        [7.5, 8],
        [16.5, 8],
        [16.5, 9.5],
      ],
      [0, 0.5, 0.5, 0],
      p,
    ),
    path('M12 8L12 16.5M10 16.5L14 16.5'),
  ],
  'drag-and-drop': (p) => [
    path('M3 6.5L3 5A2 2 0 0 1 5 3L6.5 3M10 3L13.5 3M3 10L3 13.5M17 3L17.5 3A2 2 0 0 1 19.5 5L19.5 6.5'),
    rect(8, 8, 13, 13, R(2.5, p, 6.5)),
    poly(
      [
        [12, 12],
        [18, 14],
        [15.5, 15.5],
        [14, 18],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
  ],
  'expand-diagonal': (p) => [
    pline(
      [
        [14, 3.5],
        [20.5, 3.5],
        [20.5, 10],
      ],
      [0, 1, 0],
      p,
    ),
    path('M20.21 3.79L14 10'),
    pline(
      [
        [10, 20.5],
        [3.5, 20.5],
        [3.5, 14],
      ],
      [0, 1, 0],
      p,
    ),
    path('M3.79 20.21L10 14'),
  ],
  'collapse-arrows': (p) => [
    pline(
      [
        [14, 3.5],
        [14, 10],
        [20.5, 10],
      ],
      [0, 1, 0],
      p,
    ),
    path('M14.29 9.71L20.5 3.5'),
    pline(
      [
        [3.5, 14],
        [10, 14],
        [10, 20.5],
      ],
      [0, 1, 0],
      p,
    ),
    path('M9.71 14.29L3.5 20.5'),
  ],
  'fullscreen-corners': (p) => [
    pline(
      [
        [3, 8],
        [3, 4],
        [8, 4],
      ],
      [0, 1.5, 0],
      p,
    ),
    pline(
      [
        [16, 4],
        [21, 4],
        [21, 8],
      ],
      [0, 1.5, 0],
      p,
    ),
    pline(
      [
        [3, 16],
        [3, 20],
        [8, 20],
      ],
      [0, 1.5, 0],
      p,
    ),
    pline(
      [
        [16, 20],
        [21, 20],
        [21, 16],
      ],
      [0, 1.5, 0],
      p,
    ),
    rect(7.5, 8.5, 9, 7, R(1.5, p, 3.5)),
  ],
  'recycle-arrows': (p) => [
    pline(
      [
        [7.5, 17],
        [4, 17],
        [7.89, 10.18],
      ],
      [0, 1.5, 0],
      p,
    ),
    pline(
      [
        [4, 11],
        [8, 10],
        [9, 14],
      ],
      [0, 0.5, 0],
      p,
    ),
    pline(
      [
        [10, 6.5],
        [12.5, 2],
        [16.89, 9.82],
      ],
      [0, 1.5, 0],
      p,
    ),
    pline(
      [
        [13, 9],
        [17, 10],
        [18, 6],
      ],
      [0, 0.5, 0],
      p,
    ),
    pline(
      [
        [18.5, 12.5],
        [21, 17],
        [11.71, 17],
      ],
      [0, 1.5, 0],
      p,
    ),
    pline(
      [
        [14.5, 14],
        [11.5, 17],
        [14.5, 20],
      ],
      [0, 0.5, 0],
      p,
    ),
  ],
  'forward-arrow': (p) => [
    path('M4 19C4 13.5 7 10 12.5 10L19.59 10'),
    pline(
      [
        [15.5, 5.5],
        [20, 10],
        [15.5, 14.5],
      ],
      [0, 1, 0],
      p,
    ),
  ],
  'reply-arrow': (p) => [
    path('M20 19C20 13.5 17 10 11.5 10L4.41 10'),
    pline(
      [
        [8.5, 5.5],
        [4, 10],
        [8.5, 14.5],
      ],
      [0, 1, 0],
      p,
    ),
  ],
  'reply-all': (p) => [
    path('M20.5 19C20.5 13.5 17.5 10 12 10L8 10'),
    pline(
      [
        [12, 5.5],
        [7.5, 10],
        [12, 14.5],
      ],
      [0, 1, 0],
      p,
    ),
    pline(
      [
        [7.5, 5.5],
        [3, 10],
        [7.5, 14.5],
      ],
      [0, 1, 0],
      p,
    ),
  ],
  'fast-forward': (p) => [
    poly(
      [
        [3.5, 6],
        [12, 12],
        [3.5, 18],
      ],
      [1.5, 1.5, 1.5],
      p,
    ),
    poly(
      [
        [13, 6],
        [21.5, 12],
        [13, 18],
      ],
      [1.5, 1.5, 1.5],
      p,
    ),
  ],
  'scroll-wheel': (p) => [
    rect(8, 6.5, 8, 11, R(4, p, 4)),
    path('M10 10.5L14 10.5'),
    path('M10 13.5L14 13.5'),
    pline(
      [
        [9, 4],
        [12, 2.5],
        [15, 4],
      ],
      [0, 0.5, 0],
      p,
    ),
    pline(
      [
        [9, 20],
        [12, 21.5],
        [15, 20],
      ],
      [0, 0.5, 0],
      p,
    ),
  ],
  'cursor-click': (p) => [
    poly(
      [
        [10, 10],
        [22, 14.5],
        [16.5, 16.5],
        [14.5, 22],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M10 3.5L10 6'),
    path('M3.5 10L6 10'),
    path('M5.4 5.4L7.2 7.2'),
    path('M14.6 5.4L12.8 7.2'),
    path('M5.4 14.6L7.2 12.8'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'lasso-select': P(3, ['toss'], swing(ALL, [12.02, 12.2], 8)),
  'marquee-select': P(5, ['select'], lift(4, [16.23, 16.23], 1)),
  'paint-fill': P(4, ['pour'], lift(3, [19.8, 18.18], 1)),
  'magic-select': P(5, ['sparkle'], pop([2, 3, 4], [12.5, 10.75], 0.15)),
  'file-upload': P(4, ['rise'], lift([2, 3], [12, 14.71], 1.5)),
  'trash-restore': P(5, ['rise'], lift([3, 4], [12, 13.96], 1.5)),
  'text-select': P(6, ['blink'], press([4, 5], [12, 12.25], 1)),
  'drag-and-drop': P(3, ['drag'], lift([1, 2], [14.5, 14.5], 1.2)),
  'expand-diagonal': P(4, ['stretch'], pop(ALL, [12, 12], 0.1)),
  'collapse-arrows': P(4, ['shrink'], pop(ALL, [12, 12], -0.1)),
  'fullscreen-corners': P(5, ['expand'], pop([0, 1, 2, 3], [12, 12], 0.1)),
  'recycle-arrows': P(6, ['cycle'], swing(ALL, [11.97, 11.79], 20)),
  'forward-arrow': P(2, ['send'], lift(ALL, [11.79, 12.25], 1)),
  'reply-arrow': P(2, ['reply'], lift(ALL, [12.21, 12.25], 1)),
  'reply-all': P(3, ['reply'], lift(ALL, [11.96, 12.25], 1)),
  'fast-forward': P(2, ['skip'], lift(ALL, [11.95, 12], 1)),
  'scroll-wheel': P(5, ['scroll'], lift([1, 2], [12, 12], 1)),
  'cursor-click': P(6, ['click'], press(0, [10.7, 10.7], 1.5)),
}
