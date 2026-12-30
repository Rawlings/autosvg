// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, press, rattle, swing } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'lunch-tray': 'learning',
  'apple-on-books': 'learning',
  'chalkboard-easel': 'learning',
  'globe-atlas': 'learning',
  'world-map-poster': 'learning',
  'alphabet-blocks': 'learning',
  'counting-beads': 'learning',
  'flash-cards': 'learning',
  'geometry-box': 'learning',
  'paint-set': 'learning',
}

export const recipes: Record<string, Recipe> = {
  'lunch-tray': (p) => [
    rect(2.5, 5, 19, 14, R(3, p, 7)),
    rect(5.5, 8, 7, 8, R(1.5, p, 3.5)),
    path('M15.5 9L18.5 9'),
    round(17, 14.5, 2, p),
  ],
  'apple-on-books': (p) => [
    path('M12 6C13.5 4.5 16.5 5.2 16.5 8.2S14.5 13 12 12C9.5 13 7.5 11.2 7.5 8.2S10.5 4.5 12 6Z'),
    path('M12 6C12 4.5 12.5 3.5 14 3'),
    rect(4, 13, 15, 4, R(1, p, 2)),
    rect(5, 17, 15, 4, R(1, p, 2)),
  ],
  'chalkboard-easel': (p) => [
    rect(3, 3.5, 18, 12.5, R(1.5, p, 6.25)),
    path('M7 16L5 21'),
    path('M17 16L19 21'),
    path('M7 8.5L13 8.5'),
    path('M7 11.5L11 11.5'),
  ],
  'globe-atlas': (p) => [
    rect(4.5, 3, 15, 18, R(2, p, 7.5)),
    round(12.5, 10.5, 4.5, p),
    path('M12.5 6C10.3 8.5 10.3 12.5 12.5 15C14.7 12.5 14.7 8.5 12.5 6Z'),
    path('M8 10.5L17 10.5'),
    path('M8 3L8 21'),
  ],
  'world-map-poster': (p) => [
    rect(2.5, 4, 19, 16, R(1.5, p, 8)),
    poly(
      [
        [5, 8],
        [10.5, 7.5],
        [9.5, 10.5],
        [7.5, 11.5],
        [9.5, 13],
        [8.5, 16.5],
        [7, 13.5],
        [5.5, 11],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    poly(
      [
        [13, 8],
        [17, 7],
        [19, 9],
        [18.5, 11.5],
        [16.5, 12],
        [15.5, 16],
        [14, 12.5],
        [12.5, 11],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
  ],
  'alphabet-blocks': (p) => [
    rect(7.5, 2.5, 9, 9, R(1.5, p, 4.5)),
    pline(
      [
        [10, 9.5],
        [12, 4.5],
        [14, 9.5],
      ],
      [0, 0.5, 0],
      p,
    ),
    path('M10.8 7.5L13.2 7.5'),
    rect(2.5, 12, 9.5, 9.5, R(1.5, p, 4.75)),
    path('M5.5 14.5L5.5 19.5L7.5 19.5C9.3 19.5 9.3 17 7.5 17L5.5 17L7.5 17C9.1 17 9.1 14.5 7.5 14.5Z'),
    rect(12, 12, 9.5, 9.5, R(1.5, p, 4.75)),
  ],
  'counting-beads': (p) => [
    rect(3, 3, 18, 18, R(2, p, 9)),
    path('M3 9L21 9'),
    path('M3 15L21 15'),
    round(8, 9, 2, p),
    round(12.5, 9, 2, p),
    round(15, 15, 2, p),
  ],
  'flash-cards': (p) => [
    rect(3.5, 7, 12, 14, R(2, p, 6)),
    path('M8 7L8 5A2 2 0 0 1 10 3L18.5 3A2 2 0 0 1 20.5 5L20.5 15A2 2 0 0 1 18.5 17L15.5 17'),
    pline(
      [
        [7, 17.5],
        [9.5, 10.5],
        [12, 17.5],
      ],
      [0, 0.5, 0],
      p,
    ),
    path('M7.91 15L11.09 15'),
  ],
  'geometry-box': (p) => [
    rect(2.5, 5, 19, 14, R(2, p, 7)),
    round(8, 8.5, 1.5, p),
    path('M7.17 9.75L5.5 16'),
    path('M8.83 9.75L10.5 16'),
    poly(
      [
        [13, 16],
        [18.5, 16],
        [18.5, 8.5],
      ],
      [0.5, 0.5, 0.5],
      p,
    ),
  ],
  'paint-set': (p) => [
    rect(2.5, 11, 19, 10, R(2.5, p, 5)),
    round(7, 16, 2, p),
    round(12, 16, 2, p),
    round(17, 16, 2, p),
    path('M4 8L14 5.5'),
    path('M14 5.5C15.5 3.5 18.5 3 20 4C19 6 17 7.5 15 7Z'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'lunch-tray': P(4, ['rattle'], rattle(ALL, [12, 12], 0.8)),
  'apple-on-books': P(4, ['bounce'], lift([0, 1], [12, 7.64], 1)),
  'chalkboard-easel': P(5, ['rattle'], rattle(ALL, [12, 21], 0.8)),
  'globe-atlas': P(5, ['pulse'], pop([1, 2, 3], [12.5, 10.5], 0.08)),
  'world-map-poster': P(3, ['pop'], pop([1, 2], [12.02, 11.34], 0.08)),
  'alphabet-blocks': P(6, ['press'], press([0, 1, 2], [12, 11.5], 1)),
  'counting-beads': P(6, ['rattle'], rattle(5, [15, 15], 1)),
  'flash-cards': P(4, ['pop'], pop([2, 3], [9.5, 14.5], 0.1)),
  'geometry-box': P(5, ['press'], press(4, [15.99, 12.77], 1)),
  'paint-set': P(6, ['rattle'], swing([4, 5], [12, 5.75], 8)),
}
