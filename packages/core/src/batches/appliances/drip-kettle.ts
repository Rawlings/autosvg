// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, on, P, type PoseSpec, press, pulse, rattle, swing, wave } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'drip-kettle': 'appliances',
  'milk-frother': 'appliances',
  'citrus-juicer': 'appliances',
  'food-dehydrator': 'appliances',
  'pasta-maker': 'appliances',
  'electric-knife': 'appliances',
  'can-opener-machine': 'appliances',
  'trash-compactor': 'appliances',
  'washer-dryer-stack': 'appliances',
  'portable-washer': 'appliances',
}

export const recipes: Record<string, Recipe> = {
  'drip-kettle': () => [
    path('M9.5 19.5L10.5 9L17.5 9L18.5 19.5Z'),
    path('M9.79 16.48C4.5 16.5 8 5.5 3 7.5'),
    path('M17.8 11.5C22.5 10.5 22.5 16 18.2 16.5'),
    path('M11.5 9C11.5 6 16.5 6 16.5 9'),
    path('M14 6.7L14 4.5'),
  ],
  'milk-frother': (p) => [
    rect(9.5, 2.5, 5, 6.5, R(2.5, p, 2.5)),
    path('M12 9L12 17'),
    round(12, 18, 1, p),
    poly(
      [
        [5.5, 12.5],
        [7, 21.5],
        [17, 21.5],
        [18.5, 12.5],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M6.12 12.5C6.6 10.9 7.7 10.9 8.75 12.5S10.9 14.1 12 12.5S14.15 10.9 15.25 12.5S17.4 14.1 17.88 12.5'),
  ],
  'citrus-juicer': () => [
    path('M7.5 13.5C7.5 9 10 3.5 12 3.5s4.5 5.5 4.5 10'),
    path('M12 3.5v10'),
    path('M3 13.5L21 13.5'),
    path('M4.5 13.5l1.3 5.2c.3 1.1 1 1.8 2.2 1.8h8c1.2 0 1.9-.7 2.2-1.8l1.3-5.2'),
  ],
  'food-dehydrator': (p) => [
    rect(4, 2.5, 16, 19, R(2.5, p, 8)),
    path('M4 17L20 17'),
    path('M8 8.5L16 8.5'),
    path('M8 13.5L16 13.5'),
    path('M8 8.5C8 5.5 11.5 5.5 11.5 8.5M12.5 8.5C12.5 5.5 16 5.5 16 8.5'),
    path('M8 13.5C8 10.5 11.5 10.5 11.5 13.5M12.5 13.5C12.5 10.5 16 10.5 16 13.5'),
    dot(12, 19.5),
  ],
  'pasta-maker': (p) => [
    rect(3, 7, 14, 7, R(2, p, 3.5)),
    pline(
      [
        [6, 7],
        [6, 3],
        [14, 3],
        [14, 7],
      ],
      [0, 1, 1, 0],
      p,
    ),
    pline(
      [
        [17, 10.5],
        [20, 10.5],
        [20, 15.5],
      ],
      [0, 1, 0],
      p,
    ),
    path('M6.5 14L6.5 21'),
    path('M10 14L10 21'),
    path('M13.5 14L13.5 21'),
  ],
  'electric-knife': () => [
    path('M13 5.5L17.5 5.5C19.8 5.5 21.5 7.2 21.5 9.5S19.8 13.5 17.5 13.5L13 13.5Z'),
    path('M13 7L5.5 7C3.5 7 2.5 8.5 2.5 11L4.5 9.5L6.5 11L8.5 9.5L10.5 11L12.5 9.5L15 11'),
    path('M14 13.5L13.2 19L16.7 19L17.5 13.5'),
    path('M16 9L18.5 9'),
  ],
  'can-opener-machine': (p) => [
    rect(11.5, 3.5, 9.5, 18, R(2.5, p, 4.75)),
    path('M14 6L4 4'),
    round(11.5, 10.5, 1.5, p),
    path('M2.5 14C2.5 12 11.5 12 11.5 14S2.5 16 2.5 14Z'),
    path('M2.5 14L2.5 19.5C2.5 22 11.5 22 11.5 19.5L11.5 14'),
    round(16.5, 16.5, 2, p),
  ],
  'trash-compactor': (p) => [
    rect(4.5, 2.5, 15, 19, R(2, p, 7.5)),
    path('M4.5 6.5L19.5 6.5'),
    path('M12 6.5L12 12.5'),
    path('M8 12.5L16 12.5'),
    path('M7.5 18.5l2.5-2.5 2 2 2.5-2.5 2 3'),
  ],
  'washer-dryer-stack': (p) => [
    rect(5, 2.5, 14, 19, R(2, p, 7)),
    path('M5 12L19 12'),
    round(12, 7.5, 2.5, p),
    round(12, 17, 2.5, p),
  ],
  'portable-washer': (p) => [
    rect(3.5, 6, 14, 15, R(3, p, 7)),
    path('M3.5 10L17.5 10'),
    round(10.5, 15.5, 3, p),
    path('M8 3.5L13 3.5'),
    path('M10.5 3.5L10.5 6'),
    path('M17.5 8.5L19 8.5C20.5 8.5 21 9.3 21 11L21 21'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'drip-kettle': P(5, ['pour'], swing(ALL, [12.19, 19.5], -8)),
  'milk-frother': P(5, ['spin'], on([1, 2], [12, 9], wave(1, { n: 3, r: 6 })), on(0, [12, 9], pulse(1, { y: 0.6 }))),
  'citrus-juicer': P(4, ['press'], press([0, 1], [12, 13.5], 1)),
  'food-dehydrator': P(7, ['rattle'], rattle([4, 5], [12, 9.88], 0.8)),
  'pasta-maker': P(6, ['swing'], swing(2, [17, 10.5], 25)),
  'electric-knife': P(4, ['rattle'], rattle(1, [8.75, 9], 1)),
  'can-opener-machine': P(6, ['press'], swing(1, [14, 6], -12)),
  'trash-compactor': P(5, ['press'], press([2, 3], [12, 6.5], 1.5)),
  'washer-dryer-stack': P(4, ['rattle'], rattle(ALL, [12, 21.5], 0.8)),
  'portable-washer': P(6, ['rattle'], rattle(ALL, [12.25, 21], 0.8)),
}
