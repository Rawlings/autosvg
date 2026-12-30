// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, press, swing } from '../../poses/dsl.ts'
import { path, pline, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'tap-gesture': 'actions',
  'long-press-gesture': 'actions',
  'double-tap-gesture': 'actions',
  'clipboard-paste': 'actions',
  duplicate: 'actions',
  'merge-arrows': 'actions',
  'split-arrows': 'actions',
  'move-arrows': 'actions',
  'rotate-arrows': 'actions',
  'zoom-selection': 'actions',
}

export const recipes: Record<string, Recipe> = {
  'tap-gesture': () => [
    path(
      'M9.5 15L9.5 8.5C9.5 7.7 10.2 7 11 7S12.5 7.7 12.5 8.5L12.5 12L16.5 12.9C17.7 13.2 18.3 14.1 18.1 15.3L17.6 18.3C17.4 19.3 16.6 20 15.5 20L11.5 20C10.7 20 10 19.6 9.5 19L6 15.5C5.3 14.8 5.5 14 6.2 13.6S7.6 13.3 8.2 13.8Z',
    ),
    path('M6.5 8.5C6.5 6 8.5 4 11 4S15.5 6 15.5 8.5'),
  ],
  'long-press-gesture': (p) => [
    path(
      'M7 16L7 9.5C7 8.7 7.7 8 8.5 8S10 8.7 10 9.5L10 13L14 13.9C15.2 14.2 15.8 15.1 15.6 16.3L15.1 19.3C14.9 20.3 14.1 21 13 21L9 21C8.2 21 7.5 20.6 7 20L3.5 16.5C2.8 15.8 3 15 3.7 14.6S5.1 14.3 5.7 14.8Z',
    ),
    round(17, 7, 4, p),
    path('M17 5L17 7L18.8 8'),
  ],
  'double-tap-gesture': () => [
    path(
      'M10 16L10 9.5C10 8.7 10.7 8 11.5 8S13 8.7 13 9.5L13 13L17 13.9C18.2 14.2 18.8 15.1 18.6 16.3L18.1 19.3C17.9 20.3 17.1 21 16 21L12 21C11.2 21 10.5 20.6 10 20L6.5 16.5C5.8 15.8 6 15 6.7 14.6S8.1 14.3 8.7 14.8Z',
    ),
    path('M7.5 9.5C7.5 7.3 9.3 5.5 11.5 5.5S15.5 7.3 15.5 9.5'),
    path('M4.5 9.5C4.5 5.6 7.6 2.5 11.5 2.5S18.5 5.6 18.5 9.5'),
  ],
  'clipboard-paste': (p) => [
    pline(
      [
        [9, 19.5],
        [4, 19.5],
        [4, 4.5],
        [7.5, 4.5],
      ],
      [0, 2, 2, 0],
      p,
    ),
    rect(7.5, 2.5, 7, 4, R(1.5, p, 2)),
    pline(
      [
        [14.5, 4.5],
        [18, 4.5],
        [18, 8],
      ],
      [0, 2, 0],
      p,
    ),
    rect(11, 11, 10, 10.5, R(2, p, 5)),
    path('M14 15L18 15'),
    path('M14 18L17 18'),
  ],
  duplicate: (p) => [
    rect(8, 8, 13, 13, R(2.5, p, 6.5)),
    pline(
      [
        [16, 8],
        [16, 3],
        [3, 3],
        [3, 16],
        [8, 16],
      ],
      [0, 2.5, 2.5, 2.5, 0],
      p,
    ),
    path('M14.5 11.5L14.5 17.5'),
    path('M11.5 14.5L17.5 14.5'),
  ],
  'merge-arrows': (p) => [
    path('M5.5 21C5.5 15.5 12 16 12 10.5L12 3.91'),
    path('M18.5 21C18.5 15.5 12 16 12 10.5'),
    pline(
      [
        [8, 7.5],
        [12, 3.5],
        [16, 7.5],
      ],
      [0, 1, 0],
      p,
    ),
  ],
  'split-arrows': (p) => [
    path('M12 20L12 14.5'),
    path('M12 14.5C12 11 5.5 11 5.5 7.5L5.5 3.91'),
    path('M12 14.5C12 11 18.5 11 18.5 7.5L18.5 3.91'),
    pline(
      [
        [2.5, 6.5],
        [5.5, 3.5],
        [8.5, 6.5],
      ],
      [0, 1, 0],
      p,
    ),
    pline(
      [
        [15.5, 6.5],
        [18.5, 3.5],
        [21.5, 6.5],
      ],
      [0, 1, 0],
      p,
    ),
  ],
  'move-arrows': (p) => [
    path('M12 3.41L12 20.59'),
    path('M3.41 12L20.59 12'),
    pline(
      [
        [9, 6],
        [12, 3],
        [15, 6],
      ],
      [0, 1, 0],
      p,
    ),
    pline(
      [
        [9, 18],
        [12, 21],
        [15, 18],
      ],
      [0, 1, 0],
      p,
    ),
    pline(
      [
        [6, 9],
        [3, 12],
        [6, 15],
      ],
      [0, 1, 0],
      p,
    ),
    pline(
      [
        [18, 9],
        [21, 12],
        [18, 15],
      ],
      [0, 1, 0],
      p,
    ),
  ],
  'rotate-arrows': (p) => [
    path('M4.5 9.5C5.6 6.2 8.6 4 12 4S18.4 6.2 19.24 9.18'),
    pline(
      [
        [20, 5],
        [19.5, 9.5],
        [15, 9],
      ],
      [0, 1, 0],
      p,
    ),
    path('M19.5 14.5C18.4 17.8 15.4 20 12 20S5.6 17.8 4.76 14.82'),
    pline(
      [
        [4, 19],
        [4.5, 14.5],
        [9, 15],
      ],
      [0, 1, 0],
      p,
    ),
  ],
  'zoom-selection': (p) => [
    pline(
      [
        [3, 7.5],
        [3, 3],
        [7.5, 3],
      ],
      [0, 1.5, 0],
      p,
    ),
    pline(
      [
        [16.5, 3],
        [21, 3],
        [21, 7.5],
      ],
      [0, 1.5, 0],
      p,
    ),
    pline(
      [
        [3, 16.5],
        [3, 21],
        [7.5, 21],
      ],
      [0, 1.5, 0],
      p,
    ),
    round(11.5, 11.5, 4.5, p),
    path('M14.7 14.7L20.5 20.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'tap-gesture': P(2, ['tap'], press(ALL, [11.85, 12], 1.2)),
  'long-press-gesture': P(3, ['hold'], press(0, [9.35, 14.5], 1.2), swing(2, [17, 7], 90)),
  'double-tap-gesture': P(3, ['tap'], press(ALL, [11.57, 11.75], 1.2)),
  'clipboard-paste': P(6, ['paste'], lift([3, 4, 5], [16, 16.25], 1)),
  duplicate: P(4, ['copy'], lift([0, 2, 3], [14.5, 14.5], 1)),
  'merge-arrows': P(3, ['merge'], lift(2, [12, 5.71], 1)),
  'split-arrows': P(5, ['split'], lift([3, 4], [12, 5.21], 1)),
  'move-arrows': P(6, ['nudge'], lift(ALL, [12, 12], 1)),
  'rotate-arrows': P(4, ['turn'], swing(ALL, [12, 12], 25)),
  'zoom-selection': P(5, ['zoom'], pop([3, 4], [13.75, 13.75], 0.12)),
}
