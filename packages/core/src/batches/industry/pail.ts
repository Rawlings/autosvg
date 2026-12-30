// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, press, rattle, swing } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  pail: 'industry',
  'beverage-can-pack': 'industry',
  'six-pack-carrier': 'industry',
  'tray-pack': 'industry',
  'shrink-wrapped-bundle': 'industry',
  'paper-bag': 'industry',
  'mesh-produce-bag': 'industry',
  'burlap-sack': 'industry',
  'kraft-envelope': 'industry',
  'bubble-mailer': 'industry',
}

export const recipes: Record<string, Recipe> = {
  pail: (p) => [
    rect(3.5, 9.5, 17, 3, R(1, p, 1.5)),
    pline(
      [
        [5, 12.5],
        [6.5, 21.5],
        [17.5, 21.5],
        [19, 12.5],
      ],
      [0, 1.5, 1.5, 0],
      p,
    ),
    path('M5 9.5C6 1 18 1 19 9.5'),
    path('M5.67 16.5L18.33 16.5'),
  ],
  'beverage-can-pack': (p) => [
    rect(3, 5.5, 7.5, 15.5, R(2.5, p, 3.75)),
    rect(13.5, 5.5, 7.5, 15.5, R(2.5, p, 3.75)),
    path('M3 9L10.5 9'),
    path('M13.5 9L21 9'),
    path('M5 3L8.5 3'),
    path('M15.5 3L19 3'),
  ],
  'six-pack-carrier': (p) => [
    rect(3, 11, 18, 9.5, R(2, p, 4.75)),
    pline(
      [
        [9, 11],
        [9, 4],
        [15, 4],
        [15, 11],
      ],
      [0, 2.5, 2.5, 0],
      p,
    ),
    path('M10.5 7.5L13.5 7.5'),
    path('M4.5 11L4.5 8.5L5.5 7L5.5 5L7 5L7 7L9 8.5'),
    path('M15 8.5L17 7L17 5L18.5 5L18.5 7L19.5 8.5L19.5 11'),
  ],
  'tray-pack': (p) => [
    poly(
      [
        [2.5, 14.5],
        [21.5, 14.5],
        [20, 21],
        [4, 21],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    rect(4, 4, 4, 10.5, R(1.5, p, 2)),
    rect(10, 4, 4, 10.5, R(1.5, p, 2)),
    rect(16, 4, 4, 10.5, R(1.5, p, 2)),
    path('M9.5 18L14.5 18'),
  ],
  'shrink-wrapped-bundle': (p) => [
    rect(2.5, 11, 19, 10.5, R(1, p, 5.25)),
    path('M4 11L4 9.5L5 7.5L5 3L7 3L7 7.5L8 9.5L8 11'),
    path('M10 11L10 9.5L11 7.5L11 3L13 3L13 7.5L14 9.5L14 11'),
    path('M16 11L16 9.5L17 7.5L17 3L19 3L19 7.5L20 9.5L20 11'),
    path('M7 18L10.5 14.5'),
    path('M12 18.5L14 16.5'),
  ],
  'paper-bag': (p) => [
    poly(
      [
        [5, 5],
        [5, 3],
        [7.3, 4.5],
        [9.7, 3],
        [12, 4.5],
        [14.3, 3],
        [16.7, 4.5],
        [19, 3],
        [20, 21.5],
        [4, 21.5],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M8 8L8 18'),
    path('M8 18L4.17 21.34'),
    path('M8 18L19.81 18'),
  ],
  'mesh-produce-bag': () => [
    path('M9.5 6.5C6 9 3.5 12 3.5 15.5S7 21.5 12 21.5S20.5 19 20.5 15.5S18 9 14.5 6.5Z'),
    path('M9.5 6.5L8 2.5L16 2.5L14.5 6.5'),
    path('M6.5 12L14.13 21.34'),
    path('M10 9L19.29 18.75'),
    path('M17.5 12L9.87 21.34'),
    path('M14 9L4.71 18.75'),
  ],
  'burlap-sack': () => [
    path('M9 7C5 10 3.5 14 4 18.5C4.5 21 6 21.5 8 21.5L16 21.5C18 21.5 19.5 21 20 18.5C20.5 14 19 10 15 7Z'),
    path('M9 7L7 3C9 4 10.5 2.5 12 2.5S15 4 17 3L15 7'),
    path('M8 11L16 11'),
    path('M10 16L14 16'),
  ],
  'kraft-envelope': (p) => [
    rect(4.5, 2.5, 15, 19, R(2, p, 7.5)),
    path('M4.5 6L19.5 6'),
    round(12, 10, 1.5, p),
    round(12, 16, 1.5, p),
    path('M12 11.5L12 14.5'),
  ],
  'bubble-mailer': (p) => [
    rect(4, 2.5, 16, 19, R(2.5, p, 8)),
    path('M4 6.5L20 6.5'),
    round(9, 11, 2, p),
    round(15, 14, 2, p),
    round(9.5, 17, 2, p),
  ],
}

export const poses: Record<string, PoseSpec> = {
  pail: P(4, ['swing'], press([0, 1, 3], [12, 21.5], 1), swing(2, [12, 9.5], 5)),
  'beverage-can-pack': P(6, ['bounce'], lift([1, 3, 5], [17.25, 21], 1.2)),
  'six-pack-carrier': P(5, ['lift'], lift(ALL, [12, 20.5], 1.2)),
  'tray-pack': P(5, ['jostle'], rattle([1, 2, 3], [12, 9.25], 0.9)),
  'shrink-wrapped-bundle': P(6, ['wrap'], press(ALL, [12, 21.5], 0.9)),
  'paper-bag': P(4, ['rustle'], swing(ALL, [12, 21.5], 5)),
  'mesh-produce-bag': P(6, ['swing'], swing(ALL, [12, 2.5], 7)),
  'burlap-sack': P(4, ['settle'], press(ALL, [12, 21.5], 1)),
  'kraft-envelope': P(5, ['open'], swing(1, [4.5, 6], -5)),
  'bubble-mailer': P(5, ['pop'], pop([2, 3, 4], [12, 14], 0.12)),
}
