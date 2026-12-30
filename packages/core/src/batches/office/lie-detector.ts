// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, press, rattle, swing } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'lie-detector': 'office',
  'police-tape-roll': 'office',
  'prison-cell': 'office',
  'bail-bond': 'office',
  'ball-and-chain': 'office',
  'prison-bars-window': 'office',
  'key-evidence': 'office',
  'court-sketch': 'office',
  'subpoena-document': 'office',
  'last-will': 'office',
}

export const recipes: Record<string, Recipe> = {
  'lie-detector': (p) => [
    rect(2.5, 10, 19, 11, R(2, p, 5.5)),
    pline(
      [
        [6, 10],
        [6, 3],
        [18, 3],
        [18, 10],
      ],
      [0, 1, 1, 0],
      p,
    ),
    path('M8.5 6.5L10 6.5L11 5L13 8L14 6.5L15.5 6.5'),
    round(7, 15.5, 2, p),
    path('M12 14L18 14'),
    path('M12 17L18 17'),
  ],
  'police-tape-roll': (p) => [
    round(9.5, 10, 7, p),
    round(9.5, 10, 3, p),
    pline(
      [
        [9.5, 17],
        [21.5, 17],
        [21.5, 21],
        [12, 21],
      ],
      [0, 1, 1, 0],
      p,
    ),
    path('M14 17L12 21'),
    path('M18 17L16 21'),
  ],
  'prison-cell': (p) => [
    rect(3.5, 3, 17, 18, R(1, p, 8.5)),
    path('M7.2 3L7.2 21'),
    path('M10.8 3L10.8 21'),
    path('M14.5 3L14.5 9.5'),
    rect(13, 9.5, 4.5, 5, R(1, p, 2.25)),
    path('M14.5 14.5L14.5 21'),
  ],
  'bail-bond': (p) => [
    rect(2.5, 2.5, 19, 9.5, R(2, p, 4.75)),
    path('M14 5.5C13.5 4.3 10.3 4.4 10.3 5.7C10.3 7.2 14 6.7 14 8.2C14 9.6 10.7 9.7 10.2 8.4M12 4L12 10.5'),
    round(6.5, 18.5, 3, p),
    round(17.5, 18.5, 3, p),
    rect(5, 14, 3, 2, R(0.5, p, 1)),
    rect(16, 14, 3, 2, R(0.5, p, 1)),
    path('M8 15C10.5 17.5 13.5 17.5 16 15'),
  ],
  'ball-and-chain': (p) => [
    round(15.5, 15.5, 6, p),
    round(5, 5, 2.5, p),
    poly(
      [
        [8.73, 6.31],
        [12.27, 9.85],
        [10.15, 11.97],
        [6.61, 8.43],
      ],
      [1.4, 1.4, 1.4, 1.4],
      p,
    ),
  ],
  'prison-bars-window': () => [
    path('M4 21L4 11C4 6.6 7.6 3 12 3S20 6.6 20 11L20 21Z'),
    path('M8.8 3.7L8.8 21'),
    path('M15.2 3.7L15.2 21'),
    path('M4 13L20 13'),
  ],
  'key-evidence': (p) => [
    rect(5, 3, 14, 18, R(1.5, p, 7)),
    path('M5 6.5L19 6.5'),
    round(12, 11, 2, p),
    path('M12 13L12 18'),
    path('M12 16h2M12 18h2'),
  ],
  'court-sketch': (p) => [
    rect(3, 4, 18, 13, R(1.5, p, 6.5)),
    path('M7 17L5 21.5'),
    path('M17 17L19 21.5'),
    path('M12 2.5L12 4'),
    round(8.5, 9, 2, p),
    path('M5.5 14.5C5.8 10.5 11.2 10.5 11.5 14.5'),
    poly(
      [
        [17, 7],
        [19, 9],
        [15.5, 13],
        [13.8, 13.4],
        [14.2, 11.5],
      ],
      [0.3, 0.3, 0.3, 0.3, 0.3],
      p,
    ),
  ],
  'subpoena-document': (p) => [
    path('M6 3L14.5 3L19 7.5L19 19C19 20.1 18.1 21 17 21L7 21C5.9 21 5 20.1 5 19L5 5C5 3.9 5.4 3 6 3Z'),
    pline(
      [
        [14, 3],
        [14, 8],
        [19, 8],
      ],
      [0, 1, 0],
      p,
    ),
    poly(
      [
        [10.12, 8.39],
        [14.36, 12.63],
        [11.88, 15.11],
        [7.64, 10.87],
      ],
      [0.8, 0.8, 0.8, 0.8],
      p,
    ),
    path('M12.2 13L16 16.8'),
    path('M8 18L12 18'),
  ],
  'last-will': () => [
    path('M14 3L6.5 3C5.4 3 4.5 3.9 4.5 5L4.5 19C4.5 20.1 5.4 21 6.5 21L16.5 21C17.6 21 18.5 20.1 18.5 19L18.5 13'),
    path('M8 8L10.5 8'),
    path('M8 12L10.5 12'),
    path('M8 17C9.5 15 10.5 16 10 17S11.5 17 13 16.5'),
    path('M20 3C15 3.5 13 7 13 11.5C17 11.5 20 8.5 20 3Z'),
    path('M13 11.5L12 14'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'lie-detector': P(6, ['rattle'], rattle(2, [12, 6.5], 1)),
  'police-tape-roll': P(5, ['swing'], swing([0, 1], [9.5, 10], 8)),
  'prison-cell': P(6, ['rattle'], rattle(ALL, [12, 12], 0.8)),
  'bail-bond': P(7, ['rattle'], rattle([2, 3, 4, 5, 6], [12, 17.75], 0.8)),
  'ball-and-chain': P(3, ['swing'], swing([0, 2], [5, 5], 7)),
  'prison-bars-window': P(4, ['pop'], pop(ALL, [12, 21], 0.08)),
  'key-evidence': P(5, ['swing'], swing([2, 3, 4], [12, 6.5], 8)),
  'court-sketch': P(7, ['lift'], lift(6, [16.39, 10.24], 1)),
  'subpoena-document': P(5, ['press'], press([2, 3], [11.99, 16.8], 1)),
  'last-will': P(6, ['swing'], swing([4, 5], [12, 14], 8)),
}
