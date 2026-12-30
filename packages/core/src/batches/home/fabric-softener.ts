// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import {
  ALL,
  lift,
  on,
  P,
  type PoseSpec,
  pop,
  pulse,
  ramp,
  rattle,
  stagger,
  swing,
  wave,
  withStates,
} from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'fabric-softener': 'home',
  'bleach-bottle': 'home',
  'spray-foam': 'home',
  'wipe-canister': 'home',
  'trash-bag': 'home',
  'pedal-bin': 'home',
  'swing-lid-bin': 'home',
  'ash-can': 'home',
  'wash-basin': 'home',
  washboard: 'home',
}

export const recipes: Record<string, Recipe> = {
  'fabric-softener': (p) => [
    path(
      'M5 19L5 11.5C5 9 8 8.5 9 6.5L15 6.5C16 8.5 19 9 19 11.5L19 19C19 20.5 18 21.5 16.5 21.5L7.5 21.5C6 21.5 5 20.5 5 19Z',
    ),
    rect(8.5, 2.5, 7, 4, R(1, p, 2)),
    path(
      'M12 12.2C12.8 10.4 15.8 11.4 14.5 13.7C16.8 14.9 15.3 17.7 13 16.5C12.7 18.7 9.5 18 10.5 16C8.3 16.5 7.5 13.2 10 13C9 11 11.2 10.2 12 12.2Z',
    ),
    dot(12, 14.5),
  ],
  'bleach-bottle': (p) => [
    path('M6 21.5L6 10C6 7.5 9 7.5 9.5 5L14.5 5C15 7.5 18 7.5 18 10L18 21.5Z'),
    rect(9, 2.5, 6, 2.5, R(1, p, 1.25)),
    poly(
      [
        [12, 11],
        [15.5, 17.5],
        [8.5, 17.5],
      ],
      [1, 1, 1],
      p,
    ),
  ],
  'spray-foam': (p) => [
    rect(12, 10, 8, 11.5, R(2, p, 4)),
    path('M12 12C12 5.5 20 5.5 20 12'),
    pline(
      [
        [16, 7.2],
        [16, 4.5],
        [10.26, 4.5],
      ],
      [0, 1, 0],
      p,
    ),
    path('M8.5 8C5.5 9.5 3 8 4 6C2.5 4 5 2.5 7 3.5C9 2 11 4 10 5.5C11.5 7 10 9 8.5 8Z'),
  ],
  'wipe-canister': (p) => [
    rect(6, 10.5, 12, 11, R(2, p, 5.5)),
    rect(5, 8, 14, 2.5, R(1, p, 1.25)),
    path('M10 8L8.5 3C10.5 4 12 2 13.5 2.5S15 4 16 3.5L14 8'),
    path('M6 14L18 14'),
    path('M6 18L18 18'),
  ],
  'trash-bag': () => [
    path(
      'M9 7.5C5.5 9.5 3.5 13 3.5 17C3.5 20 5.5 21.5 8 21.5L16 21.5C18.5 21.5 20.5 20 20.5 17C20.5 13 18.5 9.5 15 7.5Z',
    ),
    path('M9 7.5L7 2.5L12 5L17 2.5L15 7.5Z'),
    path('M9.5 11C8.5 12.5 8 14 8 15.5'),
  ],
  'pedal-bin': (p) => [
    poly(
      [
        [4, 8.5],
        [16, 8.5],
        [15, 20],
        [5, 20],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M3 8.5C3 3 17 3 17 8.5Z'),
    pline(
      [
        [15.2, 17.5],
        [18.5, 19.5],
        [21, 19.5],
      ],
      [0, 1, 0],
      p,
    ),
    path('M8 12L8.5 16.5'),
    path('M12 12L11.5 16.5'),
  ],
  'swing-lid-bin': (p) => [
    poly(
      [
        [5.5, 9.5],
        [18.5, 9.5],
        [17, 21.5],
        [7, 21.5],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M4.5 9.5C4.5 0 19.5 0 19.5 9.5Z'),
    rect(9, 5, 6, 3, R(1, p, 1.5)),
    path('M6 13.5L18 13.5'),
  ],
  'ash-can': (p) => [
    poly(
      [
        [5.5, 9],
        [18.5, 9],
        [17.5, 21.5],
        [6.5, 21.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M4 9c1-4 15-4 16 0z'),
    pline(
      [
        [9.5, 6.14],
        [9.5, 3],
        [14.5, 3],
        [14.5, 6.14],
      ],
      [0, 1.5, 1.5, 0],
      p,
    ),
    path('M9 12L9.3 18.5'),
    path('M12 12L12 18.5'),
    path('M15 12L14.7 18.5'),
  ],
  'wash-basin': (p) => [
    path('M3.5 11L20.5 11'),
    path('M3.5 11C4 17 7.5 20.5 12 20.5S20 17 20.5 11'),
    path('M7 15C8.7 13.7 10.3 13.7 12 15S15.3 16.3 17 15'),
    round(9, 6, 2.5, p),
    round(14.5, 4.5, 1.5, p),
    round(16.5, 8, 1, p),
  ],
  washboard: (p) => [
    rect(5, 2.5, 14, 16, R(2.5, p, 7)),
    path('M5 7L19 7'),
    path('M8 10.5C9.3 9.3 10.7 9.3 12 10.5S14.7 11.7 16 10.5'),
    path('M8 14.5C9.3 13.3 10.7 13.3 12 14.5S14.7 15.7 16 14.5'),
    path('M6.5 18.32L6.5 21.5'),
    path('M17.5 18.32L17.5 21.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'fabric-softener': P(4, ['rattle'], rattle(ALL, [12, 21.5], 0.8)),
  'bleach-bottle': P(3, ['rattle'], rattle(ALL, [12, 21.5], 0.8)),
  'spray-foam': P(4, ['pop'], pop(3, [10.5, 4.5], 0.15)),
  'wipe-canister': P(5, ['lift'], lift(2, [12.25, 8], 1)),
  'trash-bag': P(3, ['rattle'], rattle(ALL, [12, 21.5], 0.8)),
  'pedal-bin': withStates(P(5, ['press', 'open'], swing(2, [15.2, 17.5], 8), on(1, [17, 8.5], ramp(2, { r: 18 }))), [
    'open',
  ]),
  'swing-lid-bin': P(
    4,
    ['swing'],
    on(2, [12, 6.5], wave(1, { n: 2, v: 0.4 })),
    on(1, [12, 9.5], pulse(1, { t: 0.4, w: 0.6, y: -0.5 })),
  ),
  'ash-can': P(6, ['rattle'], rattle([1, 2], [12, 9], 1)),
  'wash-basin': P(6, ['lift'], ...stagger([3, 4, 5], { x: 0, y: -1.2 })),
  washboard: P(6, ['rattle'], rattle([2, 3], [12, 12.5], 1)),
}
