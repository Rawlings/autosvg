// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, swing } from '../../poses/dsl.ts'
import { path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'fingerless-glove': 'fashion',
  'arm-warmer': 'fashion',
  'leg-warmer': 'fashion',
  'knee-sock': 'fashion',
  tights: 'fashion',
  'keychain-charm': 'fashion',
  'hand-fan': 'fashion',
  parasol: 'fashion',
  'walking-cane': 'fashion',
}

export const recipes: Record<string, Recipe> = {
  'fingerless-glove': () => [
    path('M8 19.5L8 13.5L5 10C4 8.5 6 7 7.5 8.5L9 10L9 4.5L19.5 4.5L19.5 14.5L18 19.5Z'),
    path('M12.5 4.5L12.5 10'),
    path('M16 4.5L16 10'),
    path('M8 16.5L18.88 16.5'),
  ],
  'arm-warmer': (p) => [
    path(
      'M10 10.5L10 4.5C10 3.3 11.8 3.3 11.8 4.5L11.8 3.5C11.8 2.2 13.8 2.2 13.8 3.5L13.8 4.5C13.8 3.4 15.7 3.4 15.7 4.7L15.7 10.5',
    ),
    path('M10 9L7.8 7.3C6.8 6.5 5.8 7.7 6.6 8.7L8.69 11.08'),
    poly(
      [
        [8.5, 10.5],
        [17.5, 10.5],
        [16.5, 21],
        [9.5, 21],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M8.9 14L17.1 14'),
    path('M9.2 17.5L16.8 17.5'),
  ],
  'leg-warmer': (p) => [
    path('M8.5 2.5L8.5 6'),
    path('M13.5 2.5L13.5 6'),
    poly(
      [
        [6, 6],
        [16, 6],
        [15, 16],
        [7, 16],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M6.3 9L15.7 9'),
    path('M6.7 13L15.3 13'),
    path('M9 16L9 18.5C9 20.3 10.3 21.5 12 21.5L16 21.5C18 21.5 18 18.8 16 18.5L13 17.8L13 16'),
  ],
  'knee-sock': () => [
    path(
      'M5.5 3L13 3L13 13L17.5 16.5C19.5 18.5 17.5 21.5 15 21C13.5 21 12 20 10.5 19L7 16.5C6 15.8 5.5 14.8 5.5 13.5Z',
    ),
    path('M5.5 6.5L13 6.5'),
    path('M5.5 9.5L13 9.5'),
  ],
  tights: () => [
    path('M6.5 3H17.5C18.5 8 17.5 11 16.5 14L16.5 19L19 20V21H14L12 11L10 21H5V20L7.5 19L7.5 14C6.5 11 5.5 8 6.5 3Z'),
    path('M6.11 6L17.89 6'),
  ],
  'keychain-charm': (p) => [
    round(8, 8, 5.5, p),
    round(8, 8, 3, p),
    path('M11.89 11.89L13.86 13.96'),
    path(
      'M17 21.5C13.5 19.5 12.5 18 12.5 16C12.5 13.5 15.8 13 17 15.2C18.2 13 21.5 13.5 21.5 16C21.5 18 20.5 19.5 17 21.5Z',
    ),
  ],
  'hand-fan': (p) => [
    path('M12 18L2.5 8.5C8 2 16 2 21.5 8.5Z'),
    path('M12 18L6.94 4.88'),
    path('M12 18L12 3.7'),
    path('M12 18L17.06 4.88'),
    round(12, 18.5, 1.5, p),
  ],
  parasol: () => [
    path(
      'M2.5 11C3.5 6.5 7.5 4 12 4S20.5 6.5 21.5 11Q19.1 9.2 16.75 11Q14.4 9.2 12 11Q9.6 9.2 7.25 11Q4.9 9.2 2.5 11Z',
    ),
    path('M12 4L12 2.5'),
    path('M12 11L12 21.5'),
    path('M8 21.5L16 21.5'),
  ],
  'walking-cane': (p) => [path('M15 19V7C15 4.5 13.3 3 11 3S7 4.5 7 7V9'), rect(13.5, 19, 3.5, 2.5, R(0.5, p, 1.25))],
}

export const poses: Record<string, PoseSpec> = {
  'fingerless-glove': P(4, ['swing'], swing(ALL, [12.12, 19.5], 4)),
  'arm-warmer': P(5, ['swing'], swing(ALL, [11.86, 21], 4)),
  'leg-warmer': P(6, ['bounce'], lift(ALL, [11.83, 21.5], 1)),
  'knee-sock': P(3, ['swing'], swing(ALL, [11.91, 3], 4)),
  tights: P(2, ['bounce'], lift(ALL, [12, 21], 1)),
  'keychain-charm': P(4, ['swing'], swing([2, 3], [11.8, 11.8], 8)),
  'hand-fan': P(5, ['swing'], swing(ALL, [12, 20], 8)),
  parasol: P(4, ['swing'], swing(ALL, [12, 21.5], 5)),
  'walking-cane': P(2, ['swing'], swing(ALL, [12, 21.5], 5)),
}
