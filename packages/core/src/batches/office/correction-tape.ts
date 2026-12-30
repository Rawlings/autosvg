// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, press, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'correction-tape': 'office',
  'correction-fluid': 'office',
  'tape-dispenser': 'office',
  'adhesive-tape-roll': 'office',
  'rubber-band': 'office',
  'binder-clip': 'office',
  'bulldog-clip': 'office',
  thumbtack: 'office',
  'push-pin-box': 'office',
  'paper-fastener': 'office',
}

export const recipes: Record<string, Recipe> = {
  'correction-tape': (p) => [
    path(
      'M9.5 3C13.5 3 16.5 6 16.5 10C16.5 12.5 18 14.5 21 18.5L18 21C14 18 12.5 17 9.5 17C5.5 17 2.5 14 2.5 10S5.5 3 9.5 3Z',
    ),
    round(9.5, 10, 3.5, p),
    dot(9.5, 10),
    path('M18 21L9 21'),
  ],
  'correction-fluid': (p) => [
    rect(3, 11, 11, 10.5, R(3, p, 5.25)),
    rect(5.5, 2.5, 6, 8.5, R(1.5, p, 3)),
    path('M3 15.5L14 15.5'),
    path('M16.5 20C18 18 19.5 21 21.5 19.5'),
  ],
  'tape-dispenser': (p) => [
    poly(
      [
        [2.5, 15.5],
        [14.5, 15.5],
        [18.5, 11.5],
        [21.5, 11.5],
        [21.5, 20.5],
        [2.5, 20.5],
      ],
      [1.5, 1.5, 1.5, 1.5, 1.5, 1.5],
      p,
    ),
    round(9, 8.5, 5, p),
    round(9, 8.5, 1.5, p),
    path('M9 3.5L20 11.5'),
  ],
  'adhesive-tape-roll': () => [
    path('M2.5 9C2.5 6 6.5 3.5 11.5 3.5S20.5 6 20.5 9S16.5 14.5 11.5 14.5S2.5 12 2.5 9Z'),
    path('M7.5 9C7.5 7.8 9.3 7 11.5 7S15.5 7.8 15.5 9S13.7 11 11.5 11S7.5 10.2 7.5 9Z'),
    path('M2.5 9L2.5 15C2.5 18 6.5 20.5 11.5 20.5L21.5 20.5L21.5 15.5C20.9 15.5 20.5 12.5 20.5 9'),
  ],
  'rubber-band': () => [
    path('M6.5 3.5C2.5 5 2.5 10 7 12S12.5 16 14 19S20 21.5 20.5 18S17 13.5 14.5 10.5S10.5 2 6.5 3.5Z'),
    path('M7.5 6.5C6 7.5 6.5 9 9 10.5S14.5 15 15.5 17.5S18 19 18 17.5S14.5 14 12 11S9 5.5 7.5 6.5Z'),
  ],
  'binder-clip': (p) => [
    poly(
      [
        [6, 12.5],
        [18, 12.5],
        [21, 21],
        [3, 21],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M9 12.5L6.5 5'),
    path('M6.5 5C5.5 1.5 17.5 1.5 17.5 5'),
    path('M17.5 5L15 12.5'),
  ],
  'bulldog-clip': (p) => [
    poly(
      [
        [4, 13],
        [20, 13],
        [21.5, 20.5],
        [2.5, 20.5],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path(
      'M8 13C8 11.5 9 10.5 9 9C8 8 7.5 7 7.5 6C7.5 4 9.5 2.5 12 2.5S16.5 4 16.5 6C16.5 7 16 8 15 9C15 10.5 16 11.5 16 13',
    ),
    round(12, 6.5, 1.5, p),
    path('M5 16.5L19 16.5'),
  ],
  thumbtack: (p) => [
    poly(
      [
        [7.5, 3],
        [16.5, 3],
        [16.5, 5.5],
        [15, 5.5],
        [15.5, 11],
        [18.5, 13.5],
        [18.5, 15.5],
        [5.5, 15.5],
        [5.5, 13.5],
        [8.5, 11],
        [9, 5.5],
        [7.5, 5.5],
      ],
      [0.75, 0.75, 0.75, 0.75, 0.75, 0.75, 0.75, 0.75, 0.75, 0.75, 0.75, 0.75],
      p,
    ),
    path('M12 15.5L12 21.5'),
  ],
  'push-pin-box': (p) => [
    rect(3, 12.5, 18, 9, R(2, p, 4.5)),
    path('M3 15.5L21 15.5'),
    round(8, 5, 2.5, p),
    path('M8 7.5L8 12.5'),
    round(16, 6.5, 2.5, p),
    path('M16 9L16 12.5'),
  ],
  'paper-fastener': (p) => [
    path('M5.5 9C5.5 5 8.5 2.5 12 2.5S18.5 5 18.5 9Z'),
    pline(
      [
        [10, 9],
        [10, 16],
        [6, 21.5],
      ],
      [0, 1, 0],
      p,
    ),
    pline(
      [
        [14, 9],
        [14, 16],
        [18, 21.5],
      ],
      [0, 1, 0],
      p,
    ),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'correction-tape': P(4, ['roll'], swing(1, [9.5, 10], 40)),
  'correction-fluid': P(4, ['twist'], lift(1, [8.5, 6.75], 1)),
  'tape-dispenser': P(4, ['pull'], swing([1, 2], [9, 8.5], 30)),
  'adhesive-tape-roll': P(3, ['unroll'], rattle(ALL, [12, 12], 0.8)),
  'rubber-band': P(2, ['snap'], pop(ALL, [12.05, 12.11], 0.1)),
  'binder-clip': P(4, ['squeeze'], swing([1, 2, 3], [12, 12.5], 8)),
  'bulldog-clip': P(4, ['squeeze'], press([1, 2], [12, 7.75], 1)),
  thumbtack: P(2, ['pin'], press(ALL, [12, 21.5], 1)),
  'push-pin-box': P(6, ['rattle'], rattle([2, 3, 4, 5], [12, 12.5], 0.8)),
  'paper-fastener': P(3, ['split'], swing(1, [10, 9], 8), swing(2, [14, 9], -8)),
}
