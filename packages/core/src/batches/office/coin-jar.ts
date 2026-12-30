// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, on, P, type PoseSpec, pop, press, pulse, rattle, stagger, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'coin-jar': 'office',
  'treasure-bag': 'office',
  'gold-coin': 'office',
  'silver-ingot': 'office',
  'mint-press': 'office',
  'counting-machine': 'office',
  'coin-sorter': 'office',
  'check-scanner': 'office',
  'security-briefcase': 'office',
  'cash-envelope': 'office',
}

export const recipes: Record<string, Recipe> = {
  'coin-jar': (p) => [
    rect(7.5, 2.5, 9, 3, R(1, p, 1.5)),
    path(
      'M8.05 5.39C8 8 5 8 5 11L5 18.5C5 20.5 6 21.5 8 21.5L16 21.5C18 21.5 19 20.5 19 18.5L19 11C19 8 16 8 15.95 5.39',
    ),
    round(10, 17.5, 2, p),
    round(14.5, 16.5, 2, p),
    path('M10 9.5L14 9.5'),
  ],
  'treasure-bag': () => [
    path('M9 7.5C5.5 10 3.5 13 3.5 16.5C3.5 20 6.5 21.5 12 21.5S20.5 20 20.5 16.5C20.5 13 18.5 10 15 7.5'),
    path('M9 7.5L7.5 2.5L16.5 2.5L15 7.5Z'),
    path('M14.5 12C13.5 11 9.5 11 9.5 13S14.5 14.2 14.5 16.2S10.5 18.2 9.5 17.2M12 10L12 19'),
  ],
  'gold-coin': (p) => [
    round(12, 12, 9.5, p),
    round(12, 12, 6.5, p),
    path('M12 8.5L13 11L15.5 11.2L13.6 12.9L14.2 15.5L12 14L9.8 15.5L10.4 12.9L8.5 11.2L11 11Z'),
  ],
  'silver-ingot': (p) => [
    poly(
      [
        [6, 11],
        [18, 11],
        [21.5, 20],
        [2.5, 20],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M8 15.5L16 15.5'),
    path('M12 3L12 7'),
    path('M5.5 4.5L7.5 7.5'),
    path('M18.5 4.5L16.5 7.5'),
  ],
  'mint-press': (p) => [
    path('M2.5 21L21.5 21'),
    pline(
      [
        [4, 21],
        [4, 5.5],
        [20, 5.5],
        [20, 21],
      ],
      [0, 3, 3, 0],
      p,
    ),
    path('M12 2.5v6M8.5 2.5h7'),
    rect(8.5, 8.5, 7, 3, R(1, p, 1.5)),
    round(12, 17.5, 3.5, p),
    dot(12, 17.5),
  ],
  'counting-machine': (p) => [
    rect(3, 12, 18, 9.5, R(2.5, p, 4.75)),
    poly(
      [
        [5.5, 12],
        [8, 4.5],
        [17, 4.5],
        [14.5, 12],
      ],
      [1, 1, 1, 1],
      p,
    ),
    pline(
      [
        [9.5, 4.5],
        [10, 2.5],
        [20, 2.5],
        [17, 12],
      ],
      [0, 1, 1, 0],
      p,
    ),
    round(11.5, 8.5, 1.5, p),
    rect(6, 15, 7, 3.5, R(0.5, p, 1.75)),
    dot(17, 17),
  ],
  'coin-sorter': (p) => [
    poly(
      [
        [4, 3],
        [20, 3],
        [14.5, 9],
        [14.5, 11.5],
        [9.5, 11.5],
        [9.5, 9],
      ],
      [1, 1, 1, 1, 1, 1],
      p,
    ),
    round(6, 18, 3.5, p),
    round(14, 19, 2.5, p),
    round(20, 20, 1.5, p),
  ],
  'check-scanner': (p) => [
    pline(
      [
        [4.5, 13.2],
        [4.5, 3.5],
        [19.5, 3.5],
        [19.5, 13.2],
      ],
      [0, 1.5, 1.5, 0],
      p,
    ),
    path('M13 7L16.5 7'),
    path('M7.5 10.5c1-3 2.5-3 2.5-1s1.5 2 3 0'),
    path('M2.5 12C6 15 18 15 21.5 12v6.5c0 1.8-1.2 3-3 3h-13c-1.8 0-3-1.2-3-3z'),
    dot(17.5, 18),
  ],
  'security-briefcase': (p) => [
    rect(2.5, 7, 19, 14, R(2.5, p, 7)),
    path('M8.5 7L8.5 5A2 2 0 0 1 10.5 3L13.5 3A2 2 0 0 1 15.5 5L15.5 7'),
    rect(9, 13, 6, 5, R(1, p, 2.5)),
    path('M10 13v-1c0-3 4-3 4 0v1'),
  ],
  'cash-envelope': (p) => [
    rect(5.5, 3, 13, 11, R(1, p, 5.5)),
    round(12, 8, 2, p),
    poly(
      [
        [3, 9.5],
        [12, 15.5],
        [21, 9.5],
        [21, 21],
        [3, 21],
      ],
      [1.5, 1.5, 1.5, 1.5, 1.5],
      p,
    ),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'coin-jar': P(
    5,
    ['rattle'],
    rattle(ALL, [12, 21.5], 0.8),
    on([2, 3], [12.25, 17], pulse(1, { t: 0.3, w: 0.6, y: -1 })),
  ),
  'treasure-bag': P(
    3,
    ['rattle'],
    rattle(ALL, [12, 21.5], 0.9),
    on(2, [12, 14.5], pulse(1, { t: 0.3, w: 0.6, s: 0.1 })),
  ),
  'gold-coin': P(3, ['pop'], pop(ALL, [12, 12], 0.1), on(2, [12, 12], pulse(1, { t: 0.3, w: 0.6, r: 72 }))),
  'silver-ingot': P(5, ['pop'], pop([2, 3, 4], [12, 7.5], 0.2)),
  'mint-press': P(6, ['press'], press([2, 3], [12, 2.5], 1.5)),
  'counting-machine': P(
    6,
    ['rattle'],
    rattle(ALL, [12, 21.5], 0.8),
    on([1, 2, 3], [12.76, 12], pulse(1, { t: 0.3, w: 0.6, y: 1 })),
  ),
  'coin-sorter': P(4, ['lift'], ...stagger([1, 2, 3], { x: 0, y: -1.5 })),
  'check-scanner': P(5, ['lift'], ...stagger([0, 1, 2], { x: 0, y: 2 })),
  'security-briefcase': P(4, ['swing'], swing(ALL, [12, 3], 6)),
  'cash-envelope': P(3, ['lift'], lift([0, 1], [12, 8.5], 1.5)),
}
