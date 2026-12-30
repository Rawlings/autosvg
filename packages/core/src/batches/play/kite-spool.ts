// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, on, P, type PoseSpec, press, pulse, rattle, stagger, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'kite-spool': 'play',
  'water-pistol': 'play',
  'water-balloon': 'play',
  'hopscotch-grid': 'play',
  'spring-rider': 'play',
  'cup-and-ball': 'play',
  'spud-gun': 'play',
  'toy-blaster': 'play',
  'pull-along-duck': 'play',
  'wind-up-key': 'play',
}

export const recipes: Record<string, Recipe> = {
  'kite-spool': (p) => [
    rect(3.5, 12.5, 3, 9, R(1.5, p, 1.5)),
    rect(14.5, 12.5, 3, 9, R(1.5, p, 1.5)),
    rect(6.5, 14.5, 8, 5, 0),
    path('M10.5 14.5C10.5 10 14 10 17.12 7.21'),
    poly(
      [
        [18.5, 2.5],
        [21.5, 5],
        [17, 7.5],
        [16, 4],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
  ],
  'water-pistol': (p) => [
    poly(
      [
        [3, 10],
        [17, 10],
        [17, 13.5],
        [11.5, 13.5],
        [10, 20],
        [5, 20],
        [6, 13.5],
        [3, 13.5],
      ],
      [1, 1, 1, 1, 1, 1, 1, 1],
      p,
    ),
    rect(5.5, 4, 9, 6, R(3, p, 3)),
    path('M17 11.5L19 11.5'),
    path('M21 9L20 9.8M21 14L20 13.2'),
  ],
  'water-balloon': (p) => [
    path('M10.5 6.5C7.5 6.5 4.5 10.8 4.5 14C4.5 18.2 7.9 21.5 12 21.5S19.5 18.2 19.5 14C19.5 10.8 16.5 6.5 13.5 6.5Z'),
    poly(
      [
        [9.5, 3],
        [14.5, 3],
        [13.5, 6.5],
        [10.5, 6.5],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M12 10.5C13.8 12.7 14.8 14.2 14.8 15.7A2.8 2.8 0 0 1 9.2 15.7C9.2 14.2 10.2 12.7 12 10.5Z'),
  ],
  'hopscotch-grid': (p) => [
    rect(9, 16.5, 6, 5, R(0.5, p, 2.5)),
    rect(6, 11.5, 6, 5, R(0.5, p, 2.5)),
    rect(12, 11.5, 6, 5, R(0.5, p, 2.5)),
    rect(9, 6.5, 6, 5, R(0.5, p, 2.5)),
    path('M9.15 6.65C9 4 10.3 2.5 12 2.5S15 4 14.85 6.65'),
  ],
  'spring-rider': (p) => [
    path('M4.5 9.5L12.5 9.5L14 3.5L19.5 6L19.5 9L16 9L15.5 13.5L6.5 13.5C5 13.5 4.5 11.5 4.5 9.5Z'),
    pline(
      [
        [9, 13.5],
        [15, 15.5],
        [9, 17.5],
        [15, 19.5],
      ],
      [0, 0.5, 0.5, 0],
      p,
    ),
    path('M6 21.5L18 21.5'),
    dot(16.5, 6.5),
  ],
  'cup-and-ball': (p) => [
    path('M3 7.5L14 7.5C14 11.5 11.8 14 8.5 14S3 11.5 3 7.5Z'),
    poly(
      [
        [7.5, 14],
        [9.5, 14],
        [10.5, 21],
        [6.5, 21],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M10.2 18.5C15.2 19 18 15 18 9.5'),
    round(18, 6.5, 3, p),
  ],
  'spud-gun': (p) => [
    rect(2.5, 6.5, 11.5, 5.5, R(1.5, p, 2.75)),
    poly(
      [
        [4.5, 12],
        [9, 12],
        [7.5, 19],
        [3, 19],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M8.28 15.5L11.5 15.5L11.5 12'),
    path('M19 5C21 5 21.8 7 21.5 9.5S20.2 14.5 18 14.5S15.7 12.3 16.2 10C16.7 7.5 17 5 19 5Z'),
    dot(19, 8),
    dot(18.5, 11),
  ],
  'toy-blaster': (p) => [
    poly(
      [
        [3, 5.5],
        [16, 5.5],
        [16, 10.5],
        [8.5, 10.5],
        [7, 19],
        [3, 19],
        [4, 10.5],
        [3, 10.5],
      ],
      [1.2, 1.2, 1.2, 1.2, 1.2, 1.2, 1.2, 1.2],
      p,
    ),
    round(12.5, 13, 2.5, p),
    path('M16 8L21 8'),
    path('M21 6L21 10'),
    path('M6 8L10.5 8'),
  ],
  'pull-along-duck': (p) => [
    path(
      'M3.5 8.5C5.5 10 7 10.5 9.5 10.5L10.5 10.5C9.7 6.5 11.2 3 14.5 3C17 3 18.3 5 18.3 7L20.5 8.2L18.1 9.7C18.8 13.5 16.3 16.5 12 16.5L10 16.5C6 16.5 3.5 13 3.5 8.5Z',
    ),
    dot(15, 6.5),
    round(7.5, 19, 2.5, p),
    round(14.5, 19, 2.5, p),
    path('M17.38 13.92C18 17 19.5 18.5 21 18.5'),
  ],
  'wind-up-key': (p) => [
    path(
      'M12 7.5C13 5 15 3.5 17.5 3.5C20.3 3.5 21.5 6 21.5 8.5S20.3 13.5 17.5 13.5C15 13.5 13 12 12 10C11 12 9 13.5 6.5 13.5C3.7 13.5 2.5 11 2.5 8.5S3.7 3.5 6.5 3.5C9 3.5 11 5 12 7.5Z',
    ),
    round(6.5, 8.5, 2, p),
    round(17.5, 8.5, 2, p),
    rect(10.5, 10, 3, 10.5, R(1, p, 1.5)),
    path('M6.5 20.5L17.5 20.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'kite-spool': P(5, ['swing'], swing([3, 4], [10.5, 14.5], 6)),
  'water-pistol': P(4, ['press'], press(ALL, [3, 12], -1), on(3, [19, 11.5], pulse(1, { t: 0, w: 0.6, x: 1 }))),
  'water-balloon': P(3, ['rattle'], swing(ALL, [12, 3], 6)),
  'hopscotch-grid': P(5, ['stagger'], ...stagger([0, 1, 3], { x: 0, y: -1 })),
  'spring-rider': P(4, ['swing'], swing([0, 3], [12, 13.5], 10)),
  'cup-and-ball': P(4, ['lift'], lift(3, [18, 6.5], 2)),
  'spud-gun': P(
    6,
    ['press'],
    press([0, 1, 2], [2.5, 12.75], -1),
    on([3, 4, 5], [19, 9.5], pulse(1, { t: 0, w: 0.6, x: 0.8 })),
  ),
  'toy-blaster': P(
    5,
    ['press'],
    press([0, 1, 4], [3, 12.25], -1),
    on([2, 3], [18.5, 8], pulse(1, { t: 0, w: 0.6, x: 1 })),
  ),
  'pull-along-duck': P(5, ['rattle'], rattle(ALL, [12.25, 21.5], 0.8)),
  'wind-up-key': P(5, ['swing'], swing([0, 1, 2], [12, 10], 14)),
}
