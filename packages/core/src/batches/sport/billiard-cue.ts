// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, on, P, type PoseSpec, press, pulse, rattle, swing } from '../../poses/dsl.ts'
import { path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'billiard-cue': 'sport',
  'billiard-rack': 'sport',
  'cricket-bat': 'sport',
  'cricket-wicket': 'sport',
  'cricket-pad': 'sport',
  'cricket-helmet': 'sport',
  'field-hockey-stick': 'sport',
  'lacrosse-stick': 'sport',
  'polo-mallet': 'sport',
  'croquet-mallet': 'sport',
}

export const recipes: Record<string, Recipe> = {
  'billiard-cue': (p) => [
    poly(
      [
        [14, 8.5],
        [15.5, 10],
        [5, 21],
        [3, 19],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M6 16L8 18'),
    round(18.5, 5.5, 3, p),
  ],
  'billiard-rack': (p) => [
    poly(
      [
        [12, 1.5],
        [22, 19],
        [2, 19],
      ],
      [3, 3, 3],
      p,
    ),
    round(12, 9.5, 2, p),
    round(10, 14.5, 2, p),
    round(14, 14.5, 2, p),
  ],
  'cricket-bat': (p) => [
    poly(
      [
        [12.35, 7.61],
        [15.89, 11.15],
        [6.7, 20.34],
        [3.16, 16.8],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    poly(
      [
        [18.01, 4.08],
        [19.42, 5.49],
        [14.83, 10.09],
        [13.41, 8.67],
      ],
      [1, 1, 1, 1],
      p,
    ),
    round(18, 17.5, 2.5, p),
  ],
  'cricket-wicket': () => [
    path('M6 6L6 21'),
    path('M12 6L12 21'),
    path('M18 6L18 21'),
    path('M6 3.5L10.5 3.5'),
    path('M13.5 3.5L18 3.5'),
  ],
  'cricket-pad': (p) => [
    rect(5.5, 2.5, 11, 19, R(4, p, 5.5)),
    path('M5.5 8L16.5 8'),
    path('M5.5 11.5L16.5 11.5'),
    path('M9.2 11.5L9.2 21.5'),
    path('M12.8 11.5L12.8 21.5'),
    path('M16.5 15.5L19 15.5'),
  ],
  'cricket-helmet': () => [
    path(
      'M3.5 13.5C3.5 7.5 7 4 11.5 4S19.5 7.5 19.5 12.5L11 12.5L11 14.5C11 16 10 17 8.5 17L6 17C4.5 17 3.5 15.5 3.5 13.5Z',
    ),
    path('M19.5 12.5L21.5 12.5'),
    path('M11 14.5C11 17.5 13 20 16 20L18.5 20C19.5 20 20 19 20 18L20 12.5'),
    path('M11.34 16.5L20 16.5'),
  ],
  'field-hockey-stick': (p) => [
    path('M12.5 3L16 3L16 15C16 18.5 13.2 21 9.8 21S3.5 18.5 3.5 15.5L7 15.5C7 16.9 8.2 18 9.8 18S12.5 16.8 12.5 15Z'),
    path('M12.5 7L16 7'),
    round(19, 19, 2, p),
  ],
  'lacrosse-stick': () => [
    path('M10 14L10.5 6.5C10.6 4 12.5 2.5 15 3C18.5 3.5 20.5 5.5 21 9C21.5 11.5 20 13.4 17.5 13.5Z'),
    path('M3 21L10 14'),
    path('M10.5 8L16 13.5'),
    path('M11.86 3.62L20.5 12'),
    path('M18.58 4.4L10.2 12'),
  ],
  'polo-mallet': (p) => [
    path('M17 3L8 17'),
    path('M3 15.5L12 21'),
    path('M4.8 13L14 19'),
    path('M3 15.5L4.8 13'),
    path('M12 21L14 19'),
    round(18.5, 18, 2.5, p),
  ],
  'croquet-mallet': (p) => [
    rect(3, 14, 18, 7, R(2, p, 3.5)),
    path('M7 14L7 21'),
    path('M17 14L17 21'),
    rect(10.5, 2.5, 3, 11.5, R(1, p, 1.5)),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'billiard-cue': P(
    3,
    ['strike'],
    press([0, 1], [9.27, 14.73], 1),
    on(2, [18.5, 5.5], pulse(1, { t: 0.4, w: 0.6, x: 1, y: -1 })),
  ),
  'billiard-rack': P(4, ['rattle'], rattle([1, 2, 3], [12, 12], 0.8)),
  'cricket-bat': P(3, ['swing'], swing([0, 1], [19.01, 4.49], 10)),
  'cricket-wicket': P(
    5,
    ['bails'],
    on(3, [8.25, 3.5], pulse(1, { t: 0, w: 0.7, y: -1, r: -12 })),
    on(4, [15.75, 3.5], pulse(1, { t: 0.2, w: 0.7, y: -1, r: 14 })),
  ),
  'cricket-pad': P(6, ['step'], swing(ALL, [12.25, 2.5], 6)),
  'cricket-helmet': P(4, ['nod'], swing(ALL, [12.5, 20], 6)),
  'field-hockey-stick': P(3, ['hit'], swing([0, 1], [9.75, 3], 8)),
  'lacrosse-stick': P(5, ['cradle'], swing(ALL, [3, 21], 6)),
  'polo-mallet': P(6, ['swing'], swing([0, 1, 2, 3, 4], [17, 3], 8)),
  'croquet-mallet': P(4, ['tap'], swing(ALL, [12, 2.5], 7)),
}
