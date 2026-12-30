// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, rattle, swing } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'shelving-rack': 'shopping',
  mailbox: 'shopping',
  'post-box': 'shopping',
  'envelope-open': 'shopping',
  'postage-stamp': 'shopping',
  'courier-bag': 'shopping',
  'delivery-drone': 'shopping',
  'cargo-ship': 'shopping',
}

export const recipes: Record<string, Recipe> = {
  'shelving-rack': (p) => [
    path('M4 3L4 21'),
    path('M20 3L20 21'),
    path('M4 11L20 11'),
    path('M4 18L20 18'),
    rect(7, 5, 6, 6, R(0.5, p, 3)),
    rect(11, 12, 6, 6, R(0.5, p, 3)),
  ],
  mailbox: (p) => [
    path('M7.5 7C10 7 11.5 8.8 11.5 11v7h-8v-7c0-2.2 1.6-4 4-4z'),
    path('M7.5 7h9c2.5 0 4 1.8 4 4v7h-9'),
    pline(
      [
        [16, 11],
        [16, 3.5],
        [19, 3.5],
      ],
      [0, 0.5, 0],
      p,
    ),
    path('M9 18L9 21.5'),
  ],
  'post-box': (p) => [
    path('M5.5 21V8c0-3 3-5 6.5-5s6.5 2 6.5 5v13'),
    path('M4 21L20 21'),
    path('M9 9L15 9'),
    rect(9, 12.5, 6, 4.5, R(1, p, 2.25)),
  ],
  'envelope-open': (p) => [
    poly(
      [
        [3, 10],
        [12, 3.5],
        [21, 10],
        [21, 20],
        [3, 20],
      ],
      [1.5, 1.5, 1.5, 1.5, 1.5],
      p,
    ),
    pline(
      [
        [3.16, 10.08],
        [12, 15.5],
        [20.84, 10.08],
      ],
      [0, 1, 0],
      p,
    ),
  ],
  'postage-stamp': (p) => [
    path(
      'M4 3L5 3Q6 5 7 3L9 3Q10 5 11 3L13 3Q14 5 15 3L17 3Q18 5 19 3L20 3L20 4.5Q18 5.5 20 6.5L20 8.83Q18 9.83 20 10.83L20 13.17Q18 14.17 20 15.17L20 17.5Q18 18.5 20 19.5L20 21L19 21Q18 19 17 21L15 21Q14 19 13 21L11 21Q10 19 9 21L7 21Q6 19 5 21L4 21L4 19.5Q6 18.5 4 17.5L4 15.17Q6 14.17 4 13.17L4 10.83Q6 9.83 4 8.83L4 8.5Q6 7.5 4 6.5L4 4.5L4 3Z',
    ),
    pline(
      [
        [7.5, 16.5],
        [10.5, 11.5],
        [12.5, 14.5],
        [14, 13],
        [16.5, 16.5],
      ],
      [0, 1, 1, 1, 0],
      p,
    ),
    round(14.5, 8.5, 1.5, p),
  ],
  'courier-bag': (p) => [
    path('M6 10C6 1.5 18 1.5 18 10'),
    rect(3.5, 10, 17, 10.5, R(2.5, p, 5.25)),
    pline(
      [
        [3.86, 11.21],
        [8, 15.5],
        [16, 15.5],
        [20.14, 11.21],
      ],
      [0, 1, 1, 0],
      p,
    ),
  ],
  'delivery-drone': (p) => [
    path(
      'M2.5 4.5C2.5 3.7 4.1 3 6 3S9.5 3.7 9.5 4.5S7.9 6 6 6S2.5 5.3 2.5 4.5ZM14.5 4.5C14.5 3.7 16.1 3 18 3S21.5 3.7 21.5 4.5S19.9 6 18 6S14.5 5.3 14.5 4.5Z',
    ),
    path('M6 6L8.5 9.5M18 6L15.5 9.5'),
    rect(8.5, 8, 7, 4, R(1.5, p, 2)),
    path('M10.5 12L8 15.5M13.5 12L16 15.5'),
    rect(6.5, 15.5, 11, 6, R(1, p, 3)),
    path('M12 15.5L12 18'),
  ],
  'cargo-ship': (p) => [
    path('M3 13.5L21 13.5L18.5 20L5.5 20Z'),
    rect(5, 8, 5, 5.5, R(0.5, p, 2.5)),
    rect(10, 8, 5, 5.5, R(0.5, p, 2.5)),
    pline(
      [
        [17, 13.5],
        [17, 4.5],
        [19.5, 4.5],
      ],
      [0, 0.5, 0],
      p,
    ),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'shelving-rack': P(6, ['lift'], lift(4, [10, 11], 1)),
  mailbox: P(4, ['swing'], swing(2, [16, 11], 12)),
  'post-box': P(4, ['rattle'], rattle(ALL, [12, 21], 0.8)),
  'envelope-open': P(2, ['lift'], lift(ALL, [12, 20], 1)),
  'postage-stamp': P(3, ['rattle'], rattle(ALL, [12, 12], 0.8)),
  'courier-bag': P(3, ['swing'], swing(ALL, [12, 3.5], 6)),
  'delivery-drone': P(6, ['lift'], lift(ALL, [12, 21.5], 1.2)),
  'cargo-ship': P(4, ['swing'], swing(ALL, [12, 17.5], 5)),
}
