// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, press, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'magnifying-glass': 'learning',
  'prism-light': 'learning',
  'recorder-flute': 'learning',
  'triangle-ruler': 'learning',
  'reading-lamp': 'learning',
  'open-dictionary': 'learning',
  'book-stack': 'learning',
  'library-cart': 'learning',
  'library-card': 'learning',
  'book-drop-box': 'learning',
}

export const recipes: Record<string, Recipe> = {
  'magnifying-glass': (p) => [round(10.5, 10.5, 7, p), path('M15.5 15.5L21 21'), path('M7.5 9.5C8 8.3 8.8 7.5 10 7.2')],
  'prism-light': (p) => [
    poly(
      [
        [12, 3.5],
        [19, 18.5],
        [5, 18.5],
      ],
      [1.5, 1.5, 1.5],
      p,
    ),
    path('M3 12.5L8.5 11'),
    path('M15.5 11L21 9'),
    path('M16.63 13.5L21 13.5'),
    path('M17.77 15.87L21 18'),
  ],
  'recorder-flute': () => [
    path('M18.66 3.22L20.78 5.34L19.01 8.53L11.23 16.3L9.11 20.55L3.45 14.89L7.7 12.77L15.47 4.99Z'),
    path('M14.77 5.7L18.3 9.23'),
    dot(15, 9),
    dot(13, 11),
    dot(11, 13),
  ],
  'triangle-ruler': (p) => [
    poly(
      [
        [4.5, 2.5],
        [4.5, 19.5],
        [21.5, 19.5],
      ],
      [1.5, 1.5, 1.5],
      p,
    ),
    poly(
      [
        [8.5, 12],
        [8.5, 15.5],
        [12, 15.5],
      ],
      [0.5, 0.5, 0.5],
      p,
    ),
    path('M4.5 7.5L7 7.5'),
    path('M4.5 11.5L6.5 11.5'),
    path('M12 19.5L12 17'),
    path('M16 19.5L16 17.5'),
  ],
  'reading-lamp': (p) => [
    path('M5 21L13 21'),
    pline(
      [
        [9, 21],
        [7, 13],
        [13, 6.5],
      ],
      [0, 1, 0],
      p,
    ),
    path('M12 4L19 7.5L18 12L10 8Z'),
    path('M14 13L13 15.5'),
    path('M17.5 13.5L18.5 16'),
  ],
  'open-dictionary': (p) => [
    path('M12 6C10 4.5 7 4 3.5 4.5L3.5 17.5C7 17 10 17.5 12 19'),
    path('M12 6C14 4.5 17 4 20.5 4.5L20.5 17.5C17 17 14 17.5 12 19'),
    path('M12 6v13'),
    pline(
      [
        [5.5, 13],
        [7.25, 8.5],
        [9, 13],
      ],
      [0, 0.5, 0],
      p,
    ),
    path('M6.11 11.5L8.39 11.5'),
    path('M15 10L18 10'),
  ],
  'book-stack': (p) => [
    rect(4, 14.5, 15, 4.5, R(1, p, 2.25)),
    rect(5.5, 10, 15, 4.5, R(1, p, 2.25)),
    rect(3.5, 5.5, 14, 4.5, R(1, p, 2.25)),
    path('M7 14.5L7 19'),
    path('M17 10L17 14.5'),
  ],
  'library-cart': (p) => [
    pline(
      [
        [3, 3],
        [5, 3],
        [5, 17],
        [21, 17],
      ],
      [0, 1, 1, 0],
      p,
    ),
    rect(7, 8, 3.5, 9, R(0.5, p, 1.75)),
    rect(10.5, 6, 3.5, 11, R(0.5, p, 1.75)),
    poly(
      [
        [16.5, 17],
        [18, 8.5],
        [20.8, 9],
        [19.3, 17],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    round(7, 19.5, 1.5, p),
    round(18, 19.5, 1.5, p),
  ],
  'library-card': (p) => [
    rect(2.5, 5, 19, 14, R(2, p, 7)),
    path('M7 9L7 16C8 15.2 9.5 15.2 10.5 16C11.5 15.2 13 15.2 14 16L14 9C13 8.2 11.5 8.2 10.5 9C9.5 8.2 8 8.2 7 9Z'),
    path('M10.5 9L10.5 16'),
    path('M17 9L17 15'),
  ],
  'book-drop-box': (p) => [
    rect(4, 12, 16, 9.5, R(2, p, 4.75)),
    rect(8, 2.5, 8, 7.5, R(1, p, 3.75)),
    path('M10.5 2.5L10.5 10'),
    path('M8 16L16 16'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'magnifying-glass': P(3, ['swing'], swing(ALL, [12.25, 12.25], 8)),
  'prism-light': P(5, ['pulse'], pop([2, 3, 4], [12, 12.5], 0.08)),
  'recorder-flute': P(5, ['rattle'], rattle(ALL, [12.12, 11.89], 0.8)),
  'triangle-ruler': P(6, ['rattle'], rattle(ALL, [4.5, 19.5], 0.8)),
  'reading-lamp': P(5, ['flash'], pop([3, 4], [15, 11], 0.2)),
  'open-dictionary': P(6, ['wave'], pop([3, 4], [7.25, 11], 0.12)),
  'book-stack': P(5, ['bounce'], lift(2, [10.5, 7.75], 1)),
  'library-cart': P(6, ['rattle'], rattle(ALL, [12, 21], 0.8)),
  'library-card': P(4, ['pop'], pop([1, 2], [10.5, 12.2], 0.1)),
  'book-drop-box': P(4, ['press'], press([1, 2], [12, 6.25], 1)),
}
