// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, on, P, type PoseSpec, pulse, rattle, swing, wave } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'mine-headquarters': 'buildings',
  'quonset-hut': 'buildings',
  'sawtooth-roof-factory': 'buildings',
  'salt-works': 'buildings',
  'grain-elevator': 'buildings',
  shipyard: 'buildings',
  'aluminum-smelter': 'buildings',
  'paint-factory': 'buildings',
  'garment-factory': 'buildings',
  'gas-works': 'buildings',
}

export const recipes: Record<string, Recipe> = {
  'mine-headquarters': (p) => [
    round(8, 6.5, 4, p),
    dot(8, 6.5),
    path('M3 21.5L8 6.5L13.29 21.21M5 15.5L11 15.5'),
    path('M11.5 4.5L17.5 12'),
    rect(13, 12, 8.5, 9.5, R(1, p, 4.25)),
    path('M16 15.5L16 17.5M19 15.5L19 17.5'),
  ],
  'quonset-hut': (p) => [
    path('M3 19L3 14C3 9 7 5 12 5S21 9 21 14L21 19'),
    rect(9.5, 12.5, 5, 6.5, R(1, p, 2.5)),
    path('M6 13L6 16'),
    path('M18 13L18 16'),
    path('M3 19L21 19'),
  ],
  'sawtooth-roof-factory': (p) => [
    poly(
      [
        [3, 19],
        [3, 4],
        [9, 9],
        [9, 4],
        [15, 9],
        [15, 4],
        [21, 9],
        [21, 19],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M6.5 14.5L9.5 14.5'),
    path('M14.5 14.5L17.5 14.5'),
  ],
  'salt-works': (p) => [
    pline(
      [
        [3.56, 17.12],
        [7, 9],
        [11, 17],
      ],
      [0, 1, 0],
      p,
    ),
    pline(
      [
        [9.3, 13.6],
        [12, 10.5],
        [15, 17],
      ],
      [0, 1, 0],
      p,
    ),
    poly(
      [
        [2.5, 17],
        [21.5, 17],
        [19.5, 21.5],
        [4.5, 21.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M19 2.5L19 11.5'),
    path('M16.5 14L16.5 11.5L21.5 11.5L21.5 14M19 11.5L19 14'),
  ],
  'grain-elevator': (p) => [
    path('M3 21L3 11C3 8.3 8 8.3 8 11L8 21'),
    path('M8 21L8 11C8 8.3 13 8.3 13 11L13 21'),
    poly(
      [
        [13, 21],
        [13, 6],
        [17, 3],
        [21, 6],
        [21, 21],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M17 9.5L17 11.5'),
    path('M3 21L20.95 21'),
  ],
  shipyard: (p) => [
    pline(
      [
        [2.5, 21.5],
        [2.5, 3],
        [21.5, 3],
        [21.5, 21.5],
      ],
      [0, 1, 1, 0],
      p,
    ),
    path('M12 3L12 6'),
    poly(
      [
        [5, 12],
        [19.5, 11],
        [15.5, 18],
        [7, 18],
      ],
      [1, 1, 1, 1],
      p,
    ),
    rect(7.5, 9, 5, 3, R(0.5, p, 1.5)),
    path('M8.5 18L8.5 21.5M14 18L14 21.5'),
  ],
  'aluminum-smelter': (p) => [
    poly(
      [
        [2.5, 21.5],
        [4, 17],
        [10.5, 17],
        [12, 21.5],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    poly(
      [
        [12, 21.5],
        [13.5, 17],
        [20, 17],
        [21.5, 21.5],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    poly(
      [
        [7.25, 17],
        [8.75, 12.5],
        [15.25, 12.5],
        [16.75, 17],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    pline(
      [
        [2.5, 13.5],
        [2.5, 3],
        [6, 3],
        [6, 8.5],
        [11.5, 5.5],
        [11.5, 8.5],
        [17, 5.5],
        [17, 8.5],
        [21.5, 8.5],
        [21.5, 13.5],
      ],
      [0, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0],
      p,
    ),
  ],
  'paint-factory': (p) => [
    poly(
      [
        [3, 21],
        [3, 3.5],
        [6.5, 3.5],
        [6.5, 11],
        [12, 8],
        [12, 11],
        [17.5, 8],
        [21, 11],
        [21, 21],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M12 12.5C13.8 14.7 15 16.1 15 17.5A3 3 0 0 1 9 17.5C9 16.1 10.2 14.7 12 12.5Z'),
  ],
  'garment-factory': (p) => [
    pline(
      [
        [3, 21],
        [3, 9],
        [12, 3],
        [21, 9],
        [21, 21],
      ],
      [0, 1.5, 1.5, 1.5, 0],
      p,
    ),
    path(
      'M9.5 10.5L6.5 12.5L8 15L9.5 14.2L9.5 18.5L14.5 18.5L14.5 14.2L16 15L17.5 12.5L14.5 10.5C14 12.5 10 12.5 9.5 10.5Z',
    ),
    path('M3 21L21 21'),
  ],
  'gas-works': () => [
    path('M2.5 21.5L2.5 2.5M21.5 21.5L21.5 2.5M12 2.5L12 9'),
    path('M2.5 5L21.5 5'),
    path('M5.5 21.5L5.5 12.5C5.5 10.5 8.5 9 12 9S18.5 10.5 18.5 12.5L18.5 21.5'),
    path('M5.5 15.5L18.5 15.5'),
    path('M2.5 21.5L21.5 21.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'mine-headquarters': P(
    6,
    ['spin'],
    on(0, [8, 6.5], wave(1, { n: 1, r: 30 })),
    on([4, 5], [17.25, 21.5], pulse(1, { t: 0.2, w: 0.7, y: -0.5 })),
  ),
  'quonset-hut': P(5, ['rattle'], rattle(ALL, [12, 19], 0.8)),
  'sawtooth-roof-factory': P(3, ['rattle'], rattle(ALL, [12, 19], 0.8)),
  'salt-works': P(
    5,
    ['rattle'],
    rattle([3, 4], [19, 12], 1),
    on([0, 1], [9.28, 17.12], pulse(1, { t: 0.3, w: 0.6, y: -0.6 })),
  ),
  'grain-elevator': P(5, ['rattle'], rattle(ALL, [12, 21], 0.8)),
  shipyard: P(5, ['swing'], swing(1, [12, 3], 8), on([2, 3], [12.03, 13.5], pulse(1, { t: 0.2, w: 0.7, y: -0.6 }))),
  'aluminum-smelter': P(4, ['lift'], lift(2, [12, 17], 1)),
  'paint-factory': P(2, ['drip'], lift(1, [12, 12.5], 1), on(0, [12, 21], pulse(1, { t: 0.2, w: 0.7, y: -0.4 }))),
  'garment-factory': P(3, ['swing'], swing(1, [12, 10], 8)),
  'gas-works': P(5, ['lift'], lift([2, 3], [12, 21.5], 1)),
}
