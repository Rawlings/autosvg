// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, flicker, lift, P, type PoseSpec, pop, rattle, stagger, swing } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'corrosive-placard': 'safety',
  'toxic-placard': 'safety',
  'explosive-placard': 'safety',
  'oxidizer-placard': 'safety',
  'radiation-badge': 'safety',
  'hazmat-suit': 'safety',
  'chemical-glove': 'safety',
  'emergency-shower-pull': 'safety',
}

export const recipes: Record<string, Recipe> = {
  'corrosive-placard': (p) => [
    poly(
      [
        [12, 2.5],
        [21.5, 12],
        [12, 21.5],
        [2.5, 12],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    poly(
      [
        [14.06, 5.32],
        [16.18, 7.44],
        [11.94, 11.68],
        [9.82, 9.56],
      ],
      [1, 1, 1, 1],
      p,
    ),
    dot(10, 12),
    path('M8.5 15L10 15C10 17.5 14 17.5 14 15L15.5 15'),
  ],
  'toxic-placard': (p) => [
    poly(
      [
        [12, 2.5],
        [21.5, 12],
        [12, 21.5],
        [2.5, 12],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M10 15.5L10 14C8.8 13.5 8 12.4 8 11C8 8.8 9.8 7.5 12 7.5S16 8.8 16 11C16 12.4 15.2 13.5 14 14L14 15.5Z'),
    dot(10.5, 11),
    dot(13.5, 11),
  ],
  'explosive-placard': (p) => [
    poly(
      [
        [12, 2.5],
        [21.5, 12],
        [12, 21.5],
        [2.5, 12],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    poly(
      [
        [12, 6.5],
        [13.3, 9.8],
        [16.5, 8.5],
        [15.2, 11.5],
        [17.5, 13.2],
        [14.2, 13.8],
        [14.8, 17],
        [12, 15],
        [9.2, 17],
        [9.8, 13.8],
        [6.5, 13.2],
        [8.8, 11.5],
        [7.5, 8.5],
        [10.7, 9.8],
      ],
      [0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3],
      p,
    ),
  ],
  'oxidizer-placard': (p) => [
    poly(
      [
        [12, 2.5],
        [21.5, 12],
        [12, 21.5],
        [2.5, 12],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    round(12, 14.5, 2.5, p),
    path('M8 12.5C7.8 10 11 9 11.2 6C12.3 6.8 13 7.9 13 8.9C13.5 8.6 13.8 8.2 14 7.7C15.2 8.9 16.2 10.5 16 12.5'),
  ],
  'radiation-badge': (p) => [
    rect(4.5, 5.5, 15, 16, R(2.5, p, 7.5)),
    rect(10, 2.5, 4, 3, R(1, p, 1.5)),
    path('M9.2 9.2C11 8 13 8 14.8 9.2L13.2 11.6C12.5 11.2 11.5 11.2 10.8 11.6Z'),
    path('M17.8 14C17.7 16.1 16.7 18 15 18.9L13.7 16.3C14.4 15.8 14.9 15 14.9 14.2Z'),
    path('M6.2 14C6.3 16.1 7.3 18 9 18.9L10.3 16.3C9.6 15.8 9.1 15 9.1 14.2Z'),
    dot(12, 14),
  ],
  'hazmat-suit': (p) => [
    path(
      'M9 9.5C7 8.5 7.5 2.5 12 2.5S17 8.5 15 9.5L19 11.5L19 17.5L16.5 17.5L16.5 15L16.5 21.5L13 21.5L13 17L11 17L11 21.5L7.5 21.5L7.5 15L7.5 17.5L5 17.5L5 11.5Z',
    ),
    rect(10, 5, 4, 3.5, R(1.5, p, 1.75)),
  ],
  'chemical-glove': () => [
    path(
      'M8.5 21.5L8.5 15.5L5 11.5C4.1 10.4 5.6 8.8 6.8 9.8L9 12L9 5.5C9 3.8 11.5 3.8 11.5 5.5L11.5 10.5L11.5 4C11.5 2.3 14 2.3 14 4L14 10.5L14 5.5C14 3.8 16.5 3.8 16.5 5.5L16.5 11L16.5 8C16.5 6.3 19 6.3 19 8L19 15C19 16.7 18.5 17.7 17.5 18.5L17.5 21.5Z',
    ),
    path('M8.5 18.5L17.5 18.5'),
  ],
  'emergency-shower-pull': (p) => [
    path('M8.5 6.5L8.5 4L17.5 4L17.5 13.84'),
    path('M3.5 10C3.5 8 5.7 6.5 8.5 6.5S13.5 8 13.5 10Z'),
    path('M5 13L4.3 15M8.5 13L8.5 15.5M12 13L12.7 15'),
    poly(
      [
        [17.5, 13.5],
        [21, 20],
        [14, 20],
      ],
      [0.3, 0.3, 0.3],
      p,
    ),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'corrosive-placard': P(4, ['drip'], swing(1, [13, 8.5], 10), ...stagger([2], { x: 0, y: 1.5 })),
  'toxic-placard': P(4, ['shudder'], rattle([1, 2, 3], [12, 11.5], 0.8)),
  'explosive-placard': P(2, ['burst'], pop(1, [12, 12], 0.15)),
  'oxidizer-placard': P(3, ['flicker'], flicker(2, [12, 12])),
  'radiation-badge': P(6, ['swing'], swing(ALL, [12, 2.5], 8)),
  'hazmat-suit': P(2, ['lean'], swing(ALL, [12, 21.5], 5)),
  'chemical-glove': P(2, ['wave'], swing(ALL, [11.86, 21.5], 8)),
  'emergency-shower-pull': P(4, ['pull'], lift(3, [17.5, 16.92], 1.2), ...stagger([2], { x: 0, y: 2 })),
}
