// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, flicker, lift, P, type PoseSpec, pop, swing } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'aroma-lamp': 'health',
  'salt-lamp': 'health',
  'bamboo-stalk': 'health',
  orchid: 'health',
  'hanging-egg-chair': 'health',
  'foot-reflexology': 'health',
  'hand-massage': 'health',
  'back-massage': 'health',
  'facial-massage': 'health',
  'cupping-cup': 'health',
}

export const recipes: Record<string, Recipe> = {
  'aroma-lamp': (p) => [
    path('M5.5 4L18.5 4C18.5 7 15.5 8.5 12 8.5S5.5 7 5.5 4Z'),
    pline(
      [
        [8.12, 7.74],
        [5.5, 20.5],
        [18.5, 20.5],
        [15.88, 7.74],
      ],
      [0, 1, 1, 0],
      p,
    ),
    path('M8.5 20.5L8.5 16C8.5 11.4 15.5 11.4 15.5 16L15.5 20.5'),
    path('M12 16C12.6 16.8 12.6 17.7 12 17.7S11.4 16.8 12 16Z'),
  ],
  'salt-lamp': (p) => [
    poly(
      [
        [11, 3],
        [16, 5],
        [18.5, 11],
        [17, 17],
        [7, 17],
        [5.5, 11.5],
        [7.5, 5.5],
      ],
      [1, 1, 1, 1, 1, 1, 1],
      p,
    ),
    rect(5.5, 17, 13, 4, R(1.5, p, 2)),
    pline(
      [
        [11.02, 3.14],
        [10, 9],
        [12.5, 13],
      ],
      [0, 1, 0],
      p,
    ),
    path('M10 9L5.5 11.5'),
  ],
  'bamboo-stalk': (p) => [
    rect(9.5, 2.5, 4.5, 6.5, R(1.5, p, 2.25)),
    rect(9.5, 9, 4.5, 6, R(1.5, p, 2.25)),
    rect(9.5, 15, 4.5, 6.5, R(1.5, p, 2.25)),
    path('M14 9C15 6.5 17 5 20 5.5C19.5 8 17 9.5 14 9Z'),
    path('M9.5 15C8.5 12.5 6.5 11 3.5 11.5C4 14 6.5 15.5 9.5 15Z'),
  ],
  orchid: () => [
    path(
      'M12 2.5C14 2.5 15 5 14.5 7.5C16.5 5.5 21 5.5 21 9S18 14 15 13.5C17 15 18.5 19.5 16.5 21S12.5 20 12 18C11.5 20 9.5 22.5 7.5 21S7 15 9 13.5C6 14 3 12.5 3 9S7.5 5.5 9.5 7.5C9 5 10 2.5 12 2.5Z',
    ),
    path('M9.5 11C9.5 13 10.5 14.5 12 14.5S14.5 13 14.5 11C13.5 10.7 13 9.5 12 9.5S10.5 10.7 9.5 11Z'),
  ],
  'hanging-egg-chair': () => [
    path('M2.5 21.5L10 21.5'),
    path('M5 21.5L5 9C5 5 7.5 2.5 10.5 2.5S15 4.5 15 7'),
    path('M15 7C18.5 7 21 11 21 14.5S18.5 19.5 15 19.5S9 18 9 14.5S11.5 7 15 7Z'),
    path('M11.79 14.8C11.8 12 13 10 15 10S18.2 12 18.21 14.8'),
    path('M9.02 13.99C10.2 15 12.2 14.8 15 14.8S19.8 15 20.98 13.99'),
  ],
  'foot-reflexology': (p) => [
    path(
      'M6.5 10C8.5 7.5 15 7.5 16.5 10.5S16 15 15.5 17S14.5 21.5 12 21.5S9 19.3 9 17.3S7.5 14.8 6.5 13S5.7 11 6.5 10Z',
    ),
    round(7.5, 5, 2, p),
    path('M12 4.5L12 3.5M15 4.2L15 4.2M17.5 6L17.5 6M19 8.8L19 8.8'),
    round(11.5, 12.5, 1.5, p),
    round(12.5, 17.5, 1, p),
  ],
  'hand-massage': () => [
    path(
      'M2.5 14L6 14C7.5 14 8.5 15 10 15L19 15C20.7 15 21.5 15.8 21.5 16.8S20.5 18.3 19.2 18.6L13 20.5C11.2 20.9 9.5 20.7 8 20L2.5 20',
    ),
    path(
      'M21.5 3.5L16.5 5C14.5 5.8 13.5 7.5 13 9.5L11.8 12.7C11.1 14.7 14 15.7 14.8 13.9L16.3 11C16.8 10 17.8 9.8 19 10L21.5 10.5',
    ),
    path('M7.5 8.5L9.5 10M6.5 11.5L9 11.5'),
  ],
  'back-massage': (p) => [
    path('M2.5 17.5L21.5 17.5'),
    path('M5 17.5L5 21'),
    path('M19 17.5L19 21'),
    round(5.5, 12.5, 2, p),
    path('M9 15C10.5 13.5 12.5 13 14.5 13.5S18.5 15 21 15'),
    path('M21 3L15 6C12 7 10 8.5 9.5 10.5C11 11.3 12.5 11 14 10.3C16 10.8 17.5 10.3 19 9L21 7.5'),
  ],
  'facial-massage': () => [
    path('M7 9C7 1.5 17 1.5 17 9L17 11C17 15 14.5 18 12 18S7 15 7 11Z'),
    path('M9 10C9.5 10.7 10.5 10.7 11 10M13 10C13.5 10.7 14.5 10.7 15 10'),
    path('M3 21L3 16C3 14.5 4 12 5 11C6 10 7.2 11 6.8 12.5L6 15C8 15.5 9 17.5 9 21'),
    path('M21 21L21 16C21 14.5 20 12 19 11C18 10 16.8 11 17.2 12.5L18 15C16 15.5 15 17.5 15 21'),
  ],
  'cupping-cup': (p) => [
    rect(10, 3.5, 4, 3, R(1, p, 1.5)),
    path('M7 17.5C5.2 16.3 4.2 14.5 4.2 12.2C4.2 8.5 7.5 6.5 12 6.5S19.8 8.5 19.8 12.2C19.8 14.5 18.8 16.3 17 17.5'),
    rect(5.5, 17.5, 13, 3, R(1.5, p, 1.5)),
    path('M8.5 17.5C8.5 13.5 15.5 13.5 15.5 17.5'),
    path('M2.5 20.5L5.94 20.5M18.5 20.5L21.5 20.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'aroma-lamp': P(4, ['glow'], flicker(3, [12, 17.5])),
  'salt-lamp': P(4, ['glow'], pop(ALL, [12, 21], 0.06)),
  'bamboo-stalk': P(5, ['sway'], swing(ALL, [11.75, 21.5], 5)),
  orchid: P(2, ['bloom'], pop(ALL, [12, 11.98], 0.08)),
  'hanging-egg-chair': P(5, ['swing'], swing([2, 3, 4], [15, 7], 7)),
  'foot-reflexology': P(5, ['press'], pop(3, [11.5, 12.5], 0.3), pop(4, [12.5, 17.5], 0.3)),
  'hand-massage': P(3, ['press'], lift([1, 2], [14, 14.84], -1)),
  'back-massage': P(6, ['press'], lift(5, [15.25, 10.98], -1)),
  'facial-massage': P(4, ['rub'], lift([2, 3], [12, 21], 1)),
  'cupping-cup': P(5, ['suck'], lift(3, [12, 17.5], 1)),
}
