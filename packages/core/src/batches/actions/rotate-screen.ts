// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, press, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'rotate-screen': 'actions',
  'screen-record': 'actions',
  'screenshot-frame': 'actions',
  'scan-document': 'actions',
  'crop-photo': 'actions',
  'color-swatch-book': 'actions',
  'undo-history': 'actions',
  'save-all': 'actions',
  'print-preview': 'actions',
  'share-nodes': 'actions',
}

export const recipes: Record<string, Recipe> = {
  'rotate-screen': (p) => [
    poly(
      [
        [4.93, 9.88],
        [10.23, 4.58],
        [19.42, 13.77],
        [14.12, 19.07],
      ],
      [2, 2, 2, 2],
      p,
    ),
    path('M15 3.5C18.2 4.5 19.8 6.3 20.5 9.2M18 7.8L20.5 9.2L21.3 6.5'),
    path('M9 20.5C5.8 19.5 4.2 17.7 3.5 14.8M6 16.2L3.5 14.8L2.7 17.5'),
  ],
  'screen-record': (p) => [
    rect(2.5, 4, 19, 13.5, R(2.5, p, 6.75)),
    round(12, 11, 3.5, p),
    dot(12, 11),
    path('M8 21L16 21'),
    path('M12 17.5L12 21'),
  ],
  'screenshot-frame': (p) => [
    pline(
      [
        [3, 8],
        [3, 3],
        [8, 3],
      ],
      [0, 2, 0],
      p,
    ),
    pline(
      [
        [16, 3],
        [21, 3],
        [21, 8],
      ],
      [0, 2, 0],
      p,
    ),
    pline(
      [
        [21, 16],
        [21, 21],
        [16, 21],
      ],
      [0, 2, 0],
      p,
    ),
    pline(
      [
        [8, 21],
        [3, 21],
        [3, 16],
      ],
      [0, 2, 0],
      p,
    ),
    rect(7.5, 8.5, 9, 7, R(1.5, p, 3.5)),
  ],
  'scan-document': (p) => [
    pline(
      [
        [3, 8],
        [3, 3],
        [8, 3],
      ],
      [0, 2, 0],
      p,
    ),
    pline(
      [
        [16, 3],
        [21, 3],
        [21, 8],
      ],
      [0, 2, 0],
      p,
    ),
    pline(
      [
        [21, 16],
        [21, 21],
        [16, 21],
      ],
      [0, 2, 0],
      p,
    ),
    pline(
      [
        [8, 21],
        [3, 21],
        [3, 16],
      ],
      [0, 2, 0],
      p,
    ),
    poly(
      [
        [7.5, 6.5],
        [13.5, 6.5],
        [16.5, 9.5],
        [16.5, 17.5],
        [7.5, 17.5],
      ],
      [1, 1, 1, 1, 1],
      p,
    ),
    path('M4 12.5L20 12.5'),
  ],
  'crop-photo': (p) => [
    pline(
      [
        [6, 2.5],
        [6, 18],
        [21.5, 18],
      ],
      [0, 1.5, 0],
      p,
    ),
    pline(
      [
        [2.5, 6],
        [18, 6],
        [18, 21.5],
      ],
      [0, 1.5, 0],
      p,
    ),
    pline(
      [
        [8.5, 15.5],
        [11.5, 11.5],
        [13.5, 13.5],
        [15.5, 12],
      ],
      [0, 0.5, 0.5, 0],
      p,
    ),
    dot(10, 9),
  ],
  'color-swatch-book': (p) => [
    rect(3, 3, 7, 18, R(3, p, 3.5)),
    path('M10 8.5L14 4.5C14.6 3.9 15.4 3.9 16 4.5L19 7.5C19.6 8.1 19.6 8.9 19 9.5L10 18.5'),
    path('M15.5 13L19.5 13C20.3 13 21 13.7 21 14.5L21 19.5C21 20.3 20.3 21 19.5 21L6.5 21'),
    dot(6.5, 17),
  ],
  'undo-history': (p) => [
    path('M3 12C3 17 7 21 12 21S21 17 21 12S17 3 12 3C8.3 3 5.3 5 3.8 8.2'),
    path('M3.5 3.5L3.8 8.2L8.5 7.8'),
    pline(
      [
        [12, 7.5],
        [12, 12],
        [15, 14],
      ],
      [0, 1, 0],
      p,
    ),
  ],
  'save-all': () => [
    path('M7 8.5C7 7.7 7.7 7 8.5 7L17 7L21 11L21 19.5C21 20.3 20.3 21 19.5 21L8.5 21C7.7 21 7 20.3 7 19.5Z'),
    path('M10.5 21L10.5 15.5L17.5 15.5L17.5 21'),
    path('M11 7L11 10.5L15.5 10.5'),
    path('M3.5 16.5L3.5 4.5C3.5 3.7 4.2 3 5 3L15 3'),
  ],
  'print-preview': (p) => [
    path('M6 8.5L6 3L16 3L16 8.5'),
    path('M8 17L4.5 17C3.7 17 3 16.3 3 15.5L3 10C3 9.2 3.7 8.5 4.5 8.5L17.5 8.5C18.3 8.5 19 9.2 19 10L19 10.5'),
    round(15, 15.5, 4, p),
    path('M17.83 18.33L21 21.5'),
  ],
  'share-nodes': (p) => [
    round(18, 5.5, 3, p),
    round(6, 12, 3, p),
    round(18, 18.5, 3, p),
    path('M8.7 10.5L15.3 7'),
    path('M8.7 13.5L15.3 17'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'rotate-screen': P(3, ['rotate'], swing(0, [12.18, 11.83], 45)),
  'screen-record': P(5, ['blink'], pop([1, 2], [12, 11], 0.15)),
  'screenshot-frame': P(5, ['snap'], pop([0, 1, 2, 3], [12, 12], -0.1)),
  'scan-document': P(6, ['scan'], lift(5, [12, 12.5], 4)),
  'crop-photo': P(4, ['crop'], pop([2, 3], [12, 12], 0.15)),
  'color-swatch-book': P(4, ['fan'], swing([1, 2], [6.5, 17], -6)),
  'undo-history': P(3, ['rewind'], swing(2, [12, 12], -30)),
  'save-all': P(4, ['press'], press(ALL, [12.25, 21], 1)),
  'print-preview': P(4, ['inspect'], lift([2, 3], [16, 16.5], 1)),
  'share-nodes': P(5, ['share'], pop([0, 2], [18, 12], 0.15)),
}
