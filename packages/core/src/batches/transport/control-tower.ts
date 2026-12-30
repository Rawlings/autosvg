// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, rattle, stagger, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'control-tower': 'transport',
  runway: 'transport',
  windsock: 'transport',
  'boarding-pass': 'transport',
  passport: 'transport',
  'luggage-tag': 'transport',
  'baggage-carousel': 'transport',
  'metal-detector': 'transport',
  'departure-board': 'transport',
  'airport-stairs': 'transport',
}

export const recipes: Record<string, Recipe> = {
  'control-tower': (p) => [
    poly(
      [
        [5, 6],
        [19, 6],
        [16.5, 11.5],
        [7.5, 11.5],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M9 11.5L8 21'),
    path('M15 11.5L16 21'),
    path('M12 2.5L12 6'),
    path('M4.5 21L19.5 21'),
  ],
  runway: () => [
    path('M8 3L3.5 21'),
    path('M16 3L20.5 21'),
    path('M12 4L12 6.5'),
    path('M12 10L12 13.5'),
    path('M12 17L12 21'),
  ],
  windsock: (p) => [
    path('M3.5 3L3.5 21'),
    poly(
      [
        [3.5, 4.5],
        [20.5, 7.5],
        [20.5, 11.5],
        [3.5, 14.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M9 5.5L9 13.5'),
    path('M14.5 6.5L14.5 12.5'),
  ],
  'boarding-pass': (p) => [
    rect(2.5, 6, 19, 12, R(2, p, 6)),
    path('M16.5 6L16.5 8'),
    path('M16.5 11L16.5 13'),
    path('M16.5 16L16.5 18'),
    path(
      'M13 12C13 11.4 12.4 11 11.7 11L10.3 11L8.8 8.5L7.5 8.5L8.3 11L6.8 11L6 10L5 10L5.6 12L5 14L6 14L6.8 13L8.3 13L7.5 15.5L8.8 15.5L10.3 13L11.7 13C12.4 13 13 12.6 13 12Z',
    ),
  ],
  passport: (p) => [
    rect(5, 3, 14, 18, R(2, p, 7)),
    round(12, 10, 3.5, p),
    path('M12 6.5C10 8.5 10 11.5 12 13.5C14 11.5 14 8.5 12 6.5Z'),
    path('M8.5 10L15.5 10'),
    path('M9 17L15 17'),
  ],
  'luggage-tag': (p) => [
    poly(
      [
        [7.96, 14.33],
        [8.32, 8.32],
        [14.33, 7.96],
        [21.4, 15.04],
        [15.04, 21.4],
      ],
      [2, 2, 2, 2, 2],
      p,
    ),
    round(11.146446609406727, 11.146446609406727, 1.5, p),
    path('M10.09 10.09C5.84 11.5 1.6 7.26 4.43 4.43C7.26 1.6 11.5 5.84 10.09 10.09Z'),
    path('M12.56 15.39L15.39 12.56M14.68 17.51L17.51 14.68'),
  ],
  'baggage-carousel': (p) => [
    rect(7, 7, 10, 9, R(2, p, 4.5)),
    path('M9.5 7L9.5 5.5C9.5 4.7 10.2 4 11 4L13 4C13.8 4 14.5 4.7 14.5 5.5L14.5 7'),
    rect(2.5, 16, 19, 5, R(2.5, p, 2.5)),
    dot(7, 18.5),
    dot(12, 18.5),
    dot(17, 18.5),
  ],
  'metal-detector': (p) => [
    path('M3 19C3 17.6 5.2 16.5 8 16.5S13 17.6 13 19S10.8 21.5 8 21.5S3 20.4 3 19Z'),
    pline(
      [
        [8.5, 16.5],
        [17, 4.5],
        [21.5, 4.5],
      ],
      [0, 1.5, 0],
      p,
    ),
    pline(
      [
        [14, 8.7],
        [17, 12.5],
        [19, 11],
      ],
      [0, 1, 0],
      p,
    ),
    rect(18.5, 2.5, 3, 4, R(1, p, 1.5)),
  ],
  'departure-board': (p) => [
    rect(2.5, 6, 19, 15, R(2, p, 7.5)),
    path('M7 3.5L7 6'),
    path('M17 3.5L17 6'),
    poly(
      [
        [6, 9.5],
        [7.5, 9.5],
        [8.5, 11],
        [10.5, 11],
        [9.5, 9],
        [11, 9],
        [13.5, 11],
        [17.5, 11],
        [17.5, 13],
        [7, 13],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M6 17L9 17'),
    path('M12 17L18 17'),
  ],
  'airport-stairs': (p) => [
    poly(
      [
        [2.5, 17],
        [2.5, 14.5],
        [7, 14.5],
        [7, 12],
        [11.5, 12],
        [11.5, 9.5],
        [16, 9.5],
        [16, 7],
        [21, 7],
        [21, 17],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    round(6.5, 19, 2, p),
    round(17.5, 19, 2, p),
    pline(
      [
        [2.5, 10.5],
        [12, 3.5],
        [21, 3.5],
      ],
      [0, 1, 0],
      p,
    ),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'control-tower': P(5, ['swing'], swing(3, [12, 6], 12)),
  runway: P(5, ['stagger'], ...stagger([2, 3, 4], { x: 0, y: 1.5 })),
  windsock: P(4, ['swing'], swing([1, 2, 3], [3.5, 9.5], 6)),
  'boarding-pass': P(5, ['rattle'], rattle(ALL, [12, 12], 0.8)),
  passport: P(5, ['pop'], pop(ALL, [12, 12], 0.1)),
  'luggage-tag': P(4, ['swing'], swing(ALL, [3.51, 3.51], 10)),
  'baggage-carousel': P(6, ['lift'], lift([0, 1], [12, 16], 1)),
  'metal-detector': P(4, ['swing'], swing(ALL, [21.5, 2.5], 5)),
  'departure-board': P(6, ['rattle'], rattle(3, [11.83, 11], 0.8)),
  'airport-stairs': P(4, ['rattle'], rattle(ALL, [11.75, 12.25], 0.8)),
}
