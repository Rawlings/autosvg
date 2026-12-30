// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, on, P, type PoseSpec, pulse, swing, wave } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'croquet-hoop': 'sport',
  'squash-racket': 'sport',
  'badminton-racket': 'sport',
  'padel-racket': 'sport',
  'pickleball-paddle': 'sport',
  'netball-hoop': 'sport',
  'handball-goal': 'sport',
  'water-polo-goal': 'sport',
  'football-goalpost': 'sport',
  'football-helmet': 'sport',
}

export const recipes: Record<string, Recipe> = {
  'croquet-hoop': (p) => [
    path('M6 20L6 9.5C6 5.5 8.5 3.5 12 3.5S18 5.5 18 9.5L18 20'),
    path('M3 20L21 20'),
    round(12, 16.5, 3.5, p),
  ],
  'squash-racket': (p) => [
    path('M12.5 11.5C10.5 9 12 5.5 15 4S21 3.5 21 6.5S19.5 12 17 13S13.5 13 12.5 11.5Z'),
    path('M3 21L12.5 11.5'),
    round(18, 18, 2, p),
  ],
  'badminton-racket': (p) => [
    round(15, 8.5, 6, p),
    path('M10.8 12.7L3 20.5'),
    path('M15 2.5L15 14.5'),
    path('M9 8.5L21 8.5'),
    poly(
      [
        [13.5, 16.5],
        [20, 16.5],
        [18, 19.5],
        [15.5, 19.5],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M15.5 19.5C15.2 22 18.3 22 18 19.5'),
  ],
  'padel-racket': (p) => [
    path(
      'M10.5 17C10.5 15 9.5 14.5 8 13C6.5 11.5 5.5 10.2 5.5 8.5C5.5 5 8.5 2.5 12 2.5S18.5 5 18.5 8.5C18.5 10.2 17.5 11.5 16 13S13.5 15 13.5 17Z',
    ),
    rect(10.5, 17, 3, 4.5, R(1, p, 1.5)),
    dot(9.5, 6.5),
    dot(14.5, 6.5),
    dot(12, 8.5),
    dot(9.5, 10.5),
    dot(14.5, 10.5),
  ],
  'pickleball-paddle': (p) => [
    rect(4.5, 2.5, 11, 13.5, R(4, p, 5.5)),
    rect(8.5, 16, 3, 5.5, R(1, p, 1.5)),
    round(17, 18, 2.5, p),
  ],
  'netball-hoop': () => [
    path('M7 6L7 20'),
    path('M7 6L10 6'),
    path('M10 6C10 4.9 12.2 4 15 4S20 4.9 20 6S17.8 8 15 8S10 7.1 10 6Z'),
    path('M10 6L11.5 12.5L18.5 12.5L20 6'),
    path('M4 20L10 20'),
  ],
  'handball-goal': (p) => [
    poly(
      [
        [3, 5],
        [21, 5],
        [21, 20],
        [18, 20],
        [18, 8],
        [6, 8],
        [6, 20],
        [3, 20],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M3 12L6 12'),
    path('M3 16L6 16'),
    path('M18 12L21 12'),
    path('M18 16L21 16'),
    round(12, 16, 2.5, p),
  ],
  'water-polo-goal': (p) => [
    pline(
      [
        [3, 15],
        [3, 5],
        [21, 5],
        [21, 15],
      ],
      [0, 1.5, 1.5, 0],
      p,
    ),
    round(12, 11, 3, p),
    path('M2.5 18.5C4.1 17 5.6 17 7.2 18.5S10.4 20 12 18.5S15.2 17 16.8 18.5S19.9 20 21.5 18.5'),
  ],
  'football-goalpost': (p) => [
    pline(
      [
        [5, 3],
        [5, 12],
        [19, 12],
        [19, 3],
      ],
      [0, 1, 1, 0],
      p,
    ),
    path('M12 12L12 21'),
    path('M8.5 21L15.5 21'),
  ],
  'football-helmet': (p) => [
    path('M13 19.5L9.5 19.5C6 19.5 3 16.5 3 12.5S7 5 12 5C16.5 5 19.5 8 20 11.5L14 13L14 16C14 18 13.5 19.5 13 19.5Z'),
    pline(
      [
        [14, 16],
        [21, 16],
        [21, 19.5],
        [13, 19.5],
      ],
      [0, 1.5, 1.5, 0],
      p,
    ),
    round(9.5, 13.5, 1.5, p),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'croquet-hoop': P(3, ['roll'], on(2, [12, 16.5], pulse(1, { t: 0, w: 0.7, x: 1.5 }), wave(1, { n: 2, r: 6 }))),
  'squash-racket': P(3, ['swing'], swing([0, 1], [3, 21], 7)),
  'badminton-racket': P(
    6,
    ['rally'],
    swing([0, 1, 2, 3], [3, 20.5], 6),
    on([4, 5], [16.75, 18.94], pulse(1, { t: 0.3, w: 0.6, y: -1, r: 12 })),
  ),
  'padel-racket': P(7, ['swing'], swing(ALL, [12, 21.5], 8)),
  'pickleball-paddle': P(3, ['swing'], swing([0, 1], [10, 21.5], 8)),
  'netball-hoop': P(5, ['swish'], swing(3, [15, 6], 6)),
  'handball-goal': P(
    6,
    ['shot'],
    on(5, [12, 16], pulse(1, { t: 0, w: 0.6, y: -2, s: -0.15 })),
    on([0, 1, 2, 3, 4], [12, 20], pulse(1, { t: 0.5, w: 0.5, s: 0.03 })),
  ),
  'water-polo-goal': P(3, ['float'], lift(1, [12, 11], 1.5), on(2, [12, 18.5], wave(1, { n: 2, x: 1 }))),
  'football-goalpost': P(3, ['shake'], swing(0, [12, 12], 5)),
  'football-helmet': P(3, ['hit'], swing(ALL, [12, 19.5], 7)),
}
