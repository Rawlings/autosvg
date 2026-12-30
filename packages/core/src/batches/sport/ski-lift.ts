// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, rattle, stagger, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'ski-lift': 'sport',
  chairlift: 'sport',
  'gondola-lift': 'sport',
  'drag-lift': 'sport',
  'snow-cannon': 'sport',
  'snow-groomer': 'sport',
  snowmobile: 'sport',
  'dog-sled': 'sport',
  'slalom-gate': 'sport',
}

export const recipes: Record<string, Recipe> = {
  'ski-lift': (p) => [
    path('M2.5 9L21.5 3'),
    path('M12 6L12 21.5'),
    path('M8.5 21.5L15.5 21.5'),
    path('M6 7.9L6 13'),
    pline(
      [
        [3.5, 13],
        [3.5, 17],
        [8.5, 17],
      ],
      [0, 1, 0],
      p,
    ),
    path('M18 4.1L18 9'),
    pline(
      [
        [15.5, 9],
        [15.5, 13],
        [20.5, 13],
      ],
      [0, 1, 0],
      p,
    ),
  ],
  chairlift: (p) => [
    path('M2.5 5.5L21.5 2.5'),
    pline(
      [
        [14, 3.7],
        [14, 7.5],
        [18, 9.5],
        [18, 16],
        [8, 16],
      ],
      [0, 1, 1, 1, 0],
      p,
    ),
    round(11.5, 8.5, 2, p),
    path('M11.89 10.46L13.5 16'),
    path('M8 16L7.05 20.81'),
    path('M3 21.5L13 19.8'),
  ],
  'gondola-lift': (p) => [
    path('M2.5 6L21.5 2.5'),
    path('M12 4.3L12 9'),
    rect(5, 9, 14, 12, R(4, p, 6)),
    path('M5 15L19 15'),
    path('M12 9L12 15'),
  ],
  'drag-lift': (p) => [
    path('M2.5 3L21.5 3'),
    round(8, 7, 2, p),
    pline(
      [
        [8.5, 10],
        [11, 14.5],
        [7.5, 16.5],
        [9.09, 20.89],
      ],
      [0, 1, 1, 0],
      p,
    ),
    path('M19 3L13.95 14.69'),
    path('M10.22 13.1L17 15.5'),
    path('M3 21.5L18 20'),
  ],
  'snow-cannon': (p) => [
    poly(
      [
        [3.5, 14.5],
        [11.5, 6.5],
        [15.5, 10.5],
        [7.5, 18.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M9 16.75L9 21.5'),
    path('M5.5 21.5L12.5 21.5'),
    dot(16.5, 5.5),
    dot(20, 3.5),
    dot(19.5, 8.5),
  ],
  'snow-groomer': (p) => [
    poly(
      [
        [8, 12],
        [8, 5],
        [14, 5],
        [17, 12],
      ],
      [1, 1, 1, 1],
      p,
    ),
    rect(3, 12, 15, 6, R(3, p, 3)),
    path('M21.5 10C19.5 12.5 19.5 16.5 21.5 19'),
    path('M18 15L20 15'),
    dot(6.5, 15),
    dot(14.5, 15),
  ],
  snowmobile: (p) => [
    path('M3 13L3 10.5C3 10 3.5 9.5 4 9.5L10 9.5L12 8L15 8C18.5 8 21 10 21.5 13Z'),
    rect(3, 13, 10, 6, R(3, p, 3)),
    path('M16 13L17 19.5'),
    path('M13.5 19.5L19 19.5C20.5 19.5 21.5 18.5 21.5 17'),
    path('M13 8L11 4.5'),
  ],
  'dog-sled': (p) => [
    pline(
      [
        [2.5, 6.5],
        [4, 6.5],
        [5, 17.5],
      ],
      [0, 1, 0],
      p,
    ),
    path('M2.5 17.5L8.5 17.5'),
    pline(
      [
        [4.5, 12.5],
        [8.5, 12.5],
        [8.5, 17.5],
      ],
      [0, 1, 0],
      p,
    ),
    path(
      'M12 10L17.5 10L17.5 6.5L20 8.5L21.5 9L21.5 11.5L19.5 11.5L19.5 18L17.5 18L17.5 14.5L14.5 14.5L14.5 18L12 18Z',
    ),
    path('M12 10L10.5 7.5'),
    path('M8.21 12.79L12 12'),
  ],
  'slalom-gate': () => [
    path('M5 3L5 11.5'),
    path('M5 3L11 3L11 7L5 7Z'),
    path('M19 12.5L19 21.5'),
    path('M19 12.5L13 12.5L13 16.5L19 16.5Z'),
    path('M14 3c6 4 1 7-3 9s-6 6-1 9'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'ski-lift': P(7, ['swing'], swing([3, 4], [6, 8], 8), swing([5, 6], [18, 4], 8)),
  chairlift: P(6, ['swing'], swing([1, 2, 3, 4, 5], [14, 3.7], 8)),
  'gondola-lift': P(5, ['swing'], swing([1, 2, 3, 4], [12, 4.3], 8)),
  'drag-lift': P(6, ['rattle'], rattle(ALL, [12, 3], 0.8)),
  'snow-cannon': P(6, ['stagger'], ...stagger([3, 4, 5], { x: 0.8, y: -0.8 })),
  'snow-groomer': P(6, ['rattle'], rattle(ALL, [12.25, 19], 0.8)),
  snowmobile: P(5, ['rattle'], rattle(ALL, [12.25, 19.5], 0.8)),
  'dog-sled': P(6, ['rattle'], rattle(ALL, [12, 18], 0.8)),
  'slalom-gate': P(5, ['rattle'], swing(1, [5, 3], 6), swing(3, [19, 12.5], -6)),
}
