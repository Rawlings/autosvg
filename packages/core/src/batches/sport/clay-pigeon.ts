// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, press, swing } from '../../poses/dsl.ts'
import { path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'clay-pigeon': 'sport',
  'clay-thrower': 'sport',
  'biathlon-rifle': 'sport',
  'air-pistol': 'sport',
  'rifle-scope': 'sport',
  'throwing-knife': 'sport',
  'throwing-axe': 'sport',
  slingshot: 'sport',
}

export const recipes: Record<string, Recipe> = {
  'clay-pigeon': (p) => [
    path('M7.5 12C8.5 8.5 11 6.5 14.25 6.5S20 8.5 21 12Z'),
    rect(7, 12, 14.5, 2.5, R(1, p, 1.25)),
    path('M2.5 7L5.5 7'),
    path('M2.5 10.5L4.5 10.5'),
    path('M2.5 17.5L8 17.5'),
  ],
  'clay-thrower': (p) => [
    rect(3, 15, 10, 4, R(1, p, 2)),
    path('M5 19L3.5 21'),
    path('M11 19L12.5 21'),
    path('M8 15L15.5 9.5'),
    path('M13.5 6C13.5 4.8 15.3 3.5 17.5 3.5S21.5 4.8 21.5 6S19.7 8 17.5 8S13.5 7.2 13.5 6Z'),
  ],
  'biathlon-rifle': (p) => [
    poly(
      [
        [2.5, 13.5],
        [14.5, 13.5],
        [14.5, 16.5],
        [10.5, 16.5],
        [9.5, 20],
        [7, 20],
        [7.5, 17],
        [2.5, 20.5],
      ],
      [0.8, 0.8, 0.8, 0.8, 0.8, 0.8, 0.8, 0.8],
      p,
    ),
    path('M14.5 15L21.5 15'),
    path('M19.5 15L19.5 12.5'),
    path('M7 4L7 10'),
    path('M4.4 5.5L9.6 8.5'),
    path('M9.6 5.5L4.4 8.5'),
  ],
  'air-pistol': (p) => [
    poly(
      [
        [3, 6],
        [21, 6],
        [21, 10],
        [11.5, 10],
        [12.5, 20],
        [6.5, 20],
        [5, 11],
        [3, 9.5],
      ],
      [1, 1, 1, 1, 1, 1, 1, 1],
      p,
    ),
    path('M11.8 13.5C13.8 13.8 15 12.7 15 10'),
    rect(15, 10, 6, 3.5, R(1.5, p, 1.75)),
    path('M5 6L5 4'),
    path('M19 6L19 4'),
  ],
  'rifle-scope': (p) => [
    poly(
      [
        [2.5, 8],
        [7, 8],
        [8.5, 9.5],
        [14.5, 9.5],
        [16, 7],
        [21.5, 7],
        [21.5, 15],
        [16, 15],
        [14.5, 13],
        [8.5, 13],
        [7, 14.5],
        [2.5, 14.5],
      ],
      [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
      p,
    ),
    rect(10, 6, 3.5, 3.5, R(1, p, 1.75)),
    path('M9.5 13L9.5 18'),
    path('M13.5 13L13.5 18'),
    path('M5 18L18 18'),
  ],
  'throwing-knife': (p) => [
    path('M21.5 2.5C20.7 7.5 17.5 11.5 13 14L10 11C12.5 6.5 16.5 3.3 21.5 2.5Z'),
    path('M17 7L11.5 12.5'),
    path('M11.5 12.5L6.41 17.59'),
    round(5, 19, 2, p),
  ],
  'throwing-axe': () => [
    path('M6 21.5L15.43 7.73'),
    path('M14 10.7C16 11.5 17.5 12.5 17.5 14.5C20 13.7 21.5 10.7 21.5 7C19.5 7 18 6.5 16.5 5.5Z'),
    path('M3 13.5C2.5 8 6 4 11 3'),
    path('M8 2.5L11 3L9.8 5.8'),
  ],
  slingshot: (p) => [
    path('M5.5 3.5L5.5 8C5.5 12 8.5 14 12 14S18.5 12 18.5 8L18.5 3.5'),
    rect(10.5, 14, 3, 7.5, R(1.2, p, 1.5)),
    path('M10.5 17.5L13.5 17.5'),
    path('M5.5 5L12 9L18.5 5'),
    rect(10, 7.5, 4, 3, R(1, p, 1.5)),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'clay-pigeon': P(5, ['lift'], lift(ALL, [12, 12], 0.8)),
  'clay-thrower': P(5, ['swing'], swing(3, [8, 15], -10)),
  'biathlon-rifle': P(6, ['press'], press([0, 1, 2], [12, 16.25], 1)),
  'air-pistol': P(5, ['press'], press(ALL, [12, 12], 1)),
  'rifle-scope': P(5, ['press'], press(ALL, [12, 18], 0.8)),
  'throwing-knife': P(4, ['swing'], swing(ALL, [12.25, 11.75], 12)),
  'throwing-axe': P(4, ['swing'], swing(ALL, [12.23, 12], 14)),
  slingshot: P(5, ['press'], press([3, 4], [12, 5], 1.2)),
}
