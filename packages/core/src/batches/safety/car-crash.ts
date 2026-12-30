// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, flicker, on, P, type PoseSpec, pop, press, pulse, rattle, stagger, swing, wave } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'car-crash': 'safety',
  'house-fire': 'safety',
  'flooded-house': 'safety',
  'fallen-tree-on-house': 'safety',
  'broken-window': 'safety',
  'burst-pipe': 'safety',
  'leaking-roof': 'safety',
  'hail-damage': 'safety',
  'cracked-windshield': 'safety',
  'flat-tire': 'safety',
  'stolen-bag': 'safety',
}

export const recipes: Record<string, Recipe> = {
  'car-crash': (p) => [
    poly(
      [
        [2.5, 17.5],
        [2.5, 13],
        [4, 12.5],
        [5.5, 9],
        [9.5, 9],
        [11.5, 13],
        [10, 14.5],
        [11.5, 16],
        [10.5, 17.5],
      ],
      [1, 1, 1, 1, 1, 1, 1, 1, 1],
      p,
    ),
    round(6, 19, 2, p),
    poly(
      [
        [21.5, 17.5],
        [21.5, 13],
        [20, 12.5],
        [18.5, 9],
        [14.5, 9],
        [12.5, 13],
        [14, 14.5],
        [12.5, 16],
        [13.5, 17.5],
      ],
      [1, 1, 1, 1, 1, 1, 1, 1, 1],
      p,
    ),
    round(18, 19, 2, p),
    path('M12 2.5L12 6'),
    path('M7.5 3.5L9 6.5'),
    path('M16.5 3.5L15 6.5'),
  ],
  'house-fire': () => [
    path('M3 11l9-8 9 8v10H3z'),
    path(
      'M12 8.5C12.5 11 15.5 11.8 15.5 14.5A3.5 3.5 0 0 1 8.5 14.5C8.5 13 9.3 12.2 10 11.5C10 12.5 10.5 13 11 13C11 11 11.2 10 12 8.5Z',
    ),
  ],
  'flooded-house': (p) => [
    path('M5 15.88L5 8.84M19 15.5L19 8.84'),
    path('M3 10.5L12 2.5L21 10.5'),
    rect(9.5, 10.5, 5, 5, R(1, p, 2.5)),
    path('M2.5 17C4.1 15.5 5.7 15.5 7.25 17S10.4 18.5 12 17S15.2 15.5 16.75 17S19.9 18.5 21.5 17'),
    path('M2.5 20.5C4.1 19 5.7 19 7.25 20.5S10.4 22 12 20.5S15.2 19 16.75 20.5S19.9 22 21.5 20.5'),
  ],
  'fallen-tree-on-house': (p) => [
    poly(
      [
        [3, 21.5],
        [3, 15.5],
        [8.5, 11.5],
        [14, 15.5],
        [14, 21.5],
      ],
      [1, 1, 1, 1, 1],
      p,
    ),
    pline(
      [
        [7, 21.5],
        [7, 17.5],
        [10, 17.5],
        [10, 21.5],
      ],
      [0, 0.5, 0.5, 0],
      p,
    ),
    path(
      'M7 10.5C4 11 3 8 5 6.5C4.5 3.5 8 2 10 3.5C12 2 15 3.5 14.5 6C16.5 7.5 15 10.5 12.5 10C11.5 11.5 8.5 12 7 10.5Z',
    ),
    path('M12.5 10L21 21'),
  ],
  'broken-window': (p) => [
    rect(3, 3, 18, 18, R(2.5, p, 9)),
    path('M12 12L9 9.5L12.5 9L11 6L15 9L17.5 8.5L16 11.5L18 14L14.5 13.5L13.5 17L12 14L9 15.5L10 13L7 11Z'),
    path('M7 11L3 10M15 9L18 3M14 17L16 21M9 15.5L4.57 20.82'),
  ],
  'burst-pipe': () => [
    path('M2.5 13L10 13L8.5 15.5L10 18.5L2.5 18.5'),
    path('M21.5 13L14 13L15.5 15.5L14 18.5L21.5 18.5'),
    path('M12 12.5L12 7.5'),
    path('M12 7.5C12 3.5 8.5 1.5 6 4.5'),
    path('M12 7.5C12 3.5 15.5 1.5 18 4.5'),
    dot(12, 20.5),
  ],
  'leaking-roof': () => [
    path('M2.5 11.5L12 3.5L21.5 11.5'),
    path('M12 9C13.3 11 14.2 12 14.2 13.3A2.2 2.2 0 0 1 9.8 13.3C9.8 12 10.7 11 12 9Z'),
    path('M5 17.5L19 17.5L17.5 21.5L6.5 21.5Z'),
    path('M17 7.8L17 4L19 4L19 9.5'),
  ],
  'hail-damage': (p) => [
    path(
      'M6.5 12.5C4.2 12.5 2.5 11 2.5 9S4.2 5.5 6.5 5.5C7 3.7 9 2.5 11.5 2.5C14.5 2.5 16.7 4.5 17 7C19.5 7 21.5 8 21.5 9.8S19.7 12.5 17.5 12.5Z',
    ),
    round(7, 16.5, 1.5, p),
    round(13, 18, 1.5, p),
    round(18.5, 16, 1.5, p),
    round(8, 20.5, 1, p),
  ],
  'cracked-windshield': () => [
    path('M6 5L18 5L21.5 17.5C15.5 19.5 8.5 19.5 2.5 17.5Z'),
    path('M13 11L10 9M13 11L16.5 9.5M13 11L14 15M13 11L9 14M13 11L14 7'),
  ],
  'flat-tire': (p) => [
    path(
      'M12 4C16.7 4 20.5 7.5 20.5 12C20.5 15 19.3 16.5 18.5 17.5C18 18.5 17.5 20 16.5 20L7.5 20C6.5 20 6 18.5 5.5 17.5C4.7 16.5 3.5 15 3.5 12C3.5 7.5 7.3 4 12 4Z',
    ),
    round(12, 12, 4, p),
    dot(12, 12),
    path('M2.5 20L21.5 20'),
  ],
  'stolen-bag': (p) => [
    round(16, 4.5, 2, p),
    path('M14.5 8.5L13 14L17 16.5L16 21.5'),
    path('M13 14L11 18.5L7.5 19.5'),
    path('M14.5 8.5L11 11L7 10.5M14.5 8.5L17 12.5L21 13'),
    rect(2.5, 10.5, 7, 5.5, R(1.5, p, 2.75)),
    path('M4.5 10.5L4.5 9.5A1.5 1.5 0 0 1 7.5 9.5L7.5 10.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'car-crash': P(
    7,
    ['rattle'],
    rattle(ALL, [12, 21], 0.9),
    on([4, 5, 6], [12, 6.5], pulse(1, { t: 0.2, w: 0.6, y: -1 })),
  ),
  'house-fire': P(2, ['rattle'], flicker(1, [12, 18])),
  'flooded-house': P(
    5,
    ['rattle'],
    on(3, [12, 17], wave(1, { n: 2, x: 0.8 })),
    on(4, [12, 20.5], pulse(1, { t: 0.3, w: 0.6, x: -0.8 })),
  ),
  'fallen-tree-on-house': P(4, ['swing'], swing([2, 3], [21, 21], 6)),
  'broken-window': P(
    3,
    ['rattle'],
    rattle(ALL, [12, 12], 0.9),
    on(1, [12.5, 11.5], pulse(1, { t: 0.2, w: 0.6, s: 0.1 })),
  ),
  'burst-pipe': P(
    6,
    ['rattle'],
    rattle([0, 1], [12, 15.75], 0.8),
    on([2, 3, 4], [12, 12.5], pulse(1, { t: 0.2, w: 0.6, y: -1 })),
  ),
  'leaking-roof': P(
    4,
    ['lift'],
    ...stagger([1], { x: 0, y: 2 }),
    on(2, [12, 21.5], pulse(1, { t: 0.5, w: 0.4, y: 0.6 })),
  ),
  'hail-damage': P(5, ['pop'], pop(ALL, [12, 12], 0.1)),
  'cracked-windshield': P(
    2,
    ['rattle'],
    rattle(ALL, [12, 12], 0.9),
    on(1, [12.75, 11], pulse(1, { t: 0.2, w: 0.6, s: 0.1 })),
  ),
  'flat-tire': P(4, ['press'], press(ALL, [12, 20], 1), on([1, 2], [12, 12], pulse(1, { t: 0.3, w: 0.6, y: 1 }))),
  'stolen-bag': P(
    6,
    ['rattle'],
    rattle(ALL, [11.75, 21.5], 0.9),
    on([4, 5], [6, 8], pulse(1, { t: 0.3, w: 0.6, r: 10 })),
  ),
}
