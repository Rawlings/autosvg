// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, on, P, type PoseSpec, pop, press, pulse, rattle, stagger, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'crypto-wallet': 'office',
  'hardware-wallet': 'office',
  'mining-rig': 'office',
  'blockchain-blocks': 'office',
  'price-tag-stack': 'office',
  'shopping-receipt-long': 'office',
  'adding-machine': 'office',
  'accounting-ledger': 'office',
  'balance-scale': 'office',
  'piggy-hammer': 'office',
}

export const recipes: Record<string, Recipe> = {
  'crypto-wallet': (p) => [
    rect(3, 6.5, 18, 14.5, R(2.5, p, 7.25)),
    pline(
      [
        [6, 6.5],
        [15.5, 3],
        [17, 6.5],
      ],
      [0, 1, 0],
      p,
    ),
    path('M3 10L21 10'),
    poly(
      [
        [16, 12.5],
        [18.5, 15.5],
        [16, 18.5],
        [13.5, 15.5],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
  ],
  'hardware-wallet': (p) => [
    rect(2.5, 8, 15.5, 8, R(2.5, p, 4)),
    rect(5, 10.5, 7, 3, R(0.5, p, 1.5)),
    round(15, 12, 1, p),
    rect(18, 9.5, 3.5, 5, R(0.5, p, 1.75)),
  ],
  'mining-rig': (p) => [
    rect(2.5, 4, 19, 14, R(2, p, 7)),
    round(8, 11, 3.5, p),
    round(16, 11, 3.5, p),
    dot(8, 11),
    dot(16, 11),
    path('M6 18L6 20.5'),
    path('M18 18L18 20.5'),
  ],
  'blockchain-blocks': (p) => [
    rect(8.5, 2.5, 7, 7, R(1.5, p, 3.5)),
    rect(2.5, 14.5, 7, 7, R(1.5, p, 3.5)),
    rect(14.5, 14.5, 7, 7, R(1.5, p, 3.5)),
    path('M10.5 9.5L7 14.5'),
    path('M13.5 9.5L17 14.5'),
    path('M9.5 18L14.5 18'),
  ],
  'price-tag-stack': (p) => [
    poly(
      [
        [3, 6.5],
        [11, 6.5],
        [19, 13.5],
        [12, 20],
        [3, 12.5],
      ],
      [1.5, 1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M6.5 6.5L6.5 4L15.5 4L21.5 9.5L18.05 12.76'),
    round(7, 10.5, 1, p),
  ],
  'shopping-receipt-long': (p) => [
    poly(
      [
        [6.5, 2.5],
        [17.5, 2.5],
        [17.5, 21.5],
        [15.5, 20],
        [13.75, 21.5],
        [12, 20],
        [10.25, 21.5],
        [8.5, 20],
        [6.5, 21.5],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M9.5 6.5L14.5 6.5'),
    path('M9.5 10L14.5 10'),
    path('M9.5 13.5L14.5 13.5'),
    path('M12 16.5L14.5 16.5'),
  ],
  'adding-machine': (p) => [
    rect(4, 9, 16, 12.5, R(2, p, 6.25)),
    path('M8 9L8 2.5L16 2.5L16 9'),
    path('M10 5.5L14 5.5'),
    dot(8, 13),
    dot(12, 13),
    dot(16, 13),
    path('M7.5 17.5L16.5 17.5'),
  ],
  'accounting-ledger': (p) => [
    rect(4, 2.5, 16, 19, R(2, p, 8)),
    path('M7.5 2.5L7.5 21.5'),
    path('M7.5 8L20 8'),
    path('M13.8 8L13.8 21.5'),
    path('M10 12.5L11.5 12.5'),
    path('M16 12.5L17.5 12.5'),
    path('M10 16.5L11.5 16.5'),
    path('M16 16.5L17.5 16.5'),
  ],
  'balance-scale': () => [
    path('M12 3.5L12 20.5'),
    path('M8 20.5L16 20.5'),
    path('M5.5 6L18.5 6'),
    path('M2.5 13.5L5.5 6L8.5 13.5C7.5 16.3 3.5 16.3 2.5 13.5Z'),
    path('M15.5 13.5L18.5 6L21.5 13.5C20.5 16.3 16.5 16.3 15.5 13.5Z'),
  ],
  'piggy-hammer': (p) => [
    path(
      'M7 13C8.5 11.5 11 10.5 13.5 10.5C18 10.5 21.5 13 21.5 16C21.5 17.5 20.5 18.7 19 19.7L19 21.5L16 21.5L16 20.3L12 20.3L12 21.5L9 21.5L9 19.3C7.5 18.8 7 18 6.5 17.5L3.5 17.5L3.5 14L5.5 14Z',
    ),
    dot(9.5, 15),
    path('M13 13.5L16 13.5'),
    poly(
      [
        [4.66, 2.06],
        [10.41, 6.88],
        [7.84, 9.94],
        [2.09, 5.12],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M8 7L12.5 8.3'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'crypto-wallet': P(4, ['pop'], pop(3, [16, 15.5], 0.25)),
  'hardware-wallet': P(4, ['press'], press(2, [15, 12], 0.8), on(3, [18, 12], pulse(1, { t: 0.3, w: 0.6, x: -1 }))),
  'mining-rig': P(
    7,
    ['rattle'],
    rattle(ALL, [12, 20.5], 0.8),
    on([3, 4], [12, 11], pulse(1, { t: 0.2, w: 0.6, s: 0.2 })),
  ),
  'blockchain-blocks': P(6, ['pop'], ...stagger([0, 1, 2], { x: 0, y: -1 })),
  'price-tag-stack': P(3, ['swing'], swing(ALL, [3, 4], 6)),
  'shopping-receipt-long': P(5, ['swing'], swing(ALL, [12, 2.5], 6)),
  'adding-machine': P(
    7,
    ['press'],
    press([3, 4, 5], [12, 13], 0.8),
    on([1, 2], [12, 9], pulse(1, { t: 0.3, w: 0.6, y: -0.8 })),
  ),
  'accounting-ledger': P(8, ['swing'], swing(ALL, [4, 12], 5)),
  'balance-scale': P(5, ['swing'], swing([2, 3, 4], [12, 6], 8)),
  'piggy-hammer': P(5, ['swing'], swing([3, 4], [12.5, 8.3], -25)),
}
