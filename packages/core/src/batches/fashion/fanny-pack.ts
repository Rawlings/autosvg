// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'fanny-pack': 'fashion',
  'drawstring-bag': 'fashion',
  wristlet: 'fashion',
  'coin-purse': 'fashion',
  'camera-bag': 'fashion',
  'laptop-sleeve': 'fashion',
  'beach-bag': 'fashion',
}

export const recipes: Record<string, Recipe> = {
  'fanny-pack': () => [
    path('M5 7L19 7C20 7 20 8 20 10C20 15 16.5 17.5 12 17.5S4 15 4 10C4 8 4 7 5 7Z'),
    path('M4 9.5L2.5 7.5'),
    path('M20 9.5L21.5 7.5'),
    path('M7.5 10.5L16.5 10.5'),
  ],
  'drawstring-bag': (p) => [
    path('M8.5 9C5.5 11 4 14 4 16.5C4 19.5 7 21 12 21S20 19.5 20 16.5C20 14 18.5 11 15.5 9'),
    path('M8.5 9L7 3.5C8.5 4.5 10 4.5 12 3.5C14 4.5 15.5 4.5 17 3.5L15.5 9Z'),
    pline(
      [
        [8.5, 14.5],
        [12, 9],
        [15.5, 14.5],
      ],
      [0, 1, 0],
      p,
    ),
  ],
  wristlet: (p) => [
    rect(7, 10, 14, 10, R(2.5, p, 5)),
    path('M7 13.5L21 13.5'),
    path('M9 10C9 6 6.5 3.5 4.8 4.5S3.5 9 7 12'),
  ],
  'coin-purse': (p) => [
    path(
      'M6 9C3.8 11 3 13.5 3 15.5C3 19.5 7 21 12 21S21 19.5 21 15.5C21 13.5 20.2 11 18 9C16.5 7.6 14 7.5 12 7.5S7.5 7.6 6 9Z',
    ),
    path('M6 9C8 11 10 11.5 12 11.5S16 11 18 9'),
    round(10, 5.5, 2, p),
    round(14, 5.5, 2, p),
  ],
  'camera-bag': (p) => [
    rect(3, 8, 18, 13, R(2.5, p, 6.5)),
    path('M7 8C7 1.8 17 1.8 17 8'),
    path('M3 11.5L21 11.5'),
    round(12, 16.5, 2.5, p),
  ],
  'laptop-sleeve': (p) => [
    path('M3 11H8.5C9 13 10.3 14 12 14S15 13 15.5 11H21V19C21 20.1 20.1 21 19 21H5C3.9 21 3 20.1 3 19Z'),
    pline(
      [
        [4.5, 11],
        [4.5, 3.5],
        [19.5, 3.5],
        [19.5, 11],
      ],
      [0, 1.5, 1.5, 0],
      p,
    ),
    dot(12, 6.5),
  ],
  'beach-bag': (p) => [
    poly(
      [
        [3, 9],
        [21, 9],
        [19, 21],
        [5, 21],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M8 9C8 1.8 16 1.8 16 9'),
    path('M4.01 15C5.6 13.8 6.9 13.8 8.15 15S10.7 16.2 12 15S14.6 13.8 15.85 15S18.4 16.2 19.99 15'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'fanny-pack': P(4, ['bounce'], lift(ALL, [12, 17.5], 1)),
  'drawstring-bag': P(3, ['swing'], swing(ALL, [12, 3.5], 4)),
  wristlet: P(3, ['swing'], swing(ALL, [3.83, 4.28], 4)),
  'coin-purse': P(4, ['pop'], pop(ALL, [12, 21], 0.1)),
  'camera-bag': P(4, ['pop'], pop(3, [12, 16.3], 0.15)),
  'laptop-sleeve': P(3, ['lift'], lift([1, 2], [12, 7.25], 1)),
  'beach-bag': P(3, ['swing'], swing(ALL, [12, 3.6], 4)),
}
