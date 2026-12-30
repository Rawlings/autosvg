// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, press, rattle } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'pot-of-gold': 'holidays',
  cupid: 'holidays',
  'heart-arrow': 'holidays',
  'love-letter': 'holidays',
  'thanksgiving-turkey': 'holidays',
  cornucopia: 'holidays',
  'pumpkin-pie': 'holidays',
  'pilgrim-hat': 'holidays',
  firecracker: 'holidays',
  'roman-candle': 'holidays',
}

export const recipes: Record<string, Recipe> = {
  'pot-of-gold': () => [
    path('M3 12.5L20 12.5'),
    path('M5 12.5C4 13.5 3.5 14.5 3.5 15.8C3.5 18.7 7 20.5 11.5 20.5S19.5 18.7 19.5 15.8C19.5 14.5 19 13.5 18 12.5'),
    path('M6.65 19.64L5.5 21.5'),
    path('M16.35 19.64L17.5 21.5'),
    path('M5.5 12.5C4 10 6 7.5 8.5 8.5C8.5 4.5 14.5 4.5 14.5 8.5C17 7.5 19 10 17.5 12.5'),
    path('M8.5 8.5C8.5 10.5 10 11 11.5 10.5C13 11 14.5 10.5 14.5 8.5'),
    path('M19 2.5Q19.5 4.5 21.5 5Q19.5 5.5 19 7.5Q18.5 5.5 16.5 5Q18.5 4.5 19 2.5Z'),
  ],
  cupid: () => [
    path('M5 4C14 4 20 10 20 19'),
    path('M5 4L20 19'),
    path('M3 21L16 8'),
    path(
      'M16 8C14.5 6.5 14.5 4.5 16 3.8C17 3.3 18.2 3.8 18.5 5C19 3.8 20.2 3.8 20.8 4.8C21.5 6.5 19 8 18 9.5C17.5 9 16.5 8.5 16 8Z',
    ),
    path('M3 18L6 18L6 21'),
  ],
  'heart-arrow': () => [
    path('M12 7.5C13.5 4 20 4 20 9C20 13.5 12 18.5 12 18.5S4 13.5 4 9C4 4 10.5 4 12 7.5Z'),
    path('M2.5 19L7.5 14.97'),
    path('M16 8.5L21 4'),
    path('M17 4L21.5 4L21.5 8.5'),
    path('M3 15.5L5 17.5L3 20.5'),
  ],
  'love-letter': (p) => [
    rect(3, 5, 18, 14, R(2.5, p, 7)),
    path('M3 7L7.53 10.06'),
    path('M21 7L16.47 10.06'),
    path('M12 16C9.5 14.5 7.5 12.5 7.5 10.5C7.5 7.5 11 7 12 9.5C13 7 16.5 7.5 16.5 10.5C16.5 12.5 14.5 14.5 12 16Z'),
  ],
  'thanksgiving-turkey': (p) => [
    path(
      'M8.2 16.76C4 17 2 14 3.5 11.5C2 8.5 5 6 7 7C7 4 10 2.5 12 4C14 2.5 17 4 17 7C19 6 22 8.5 20.5 11.5C22 14 20 17 15.8 16.76',
    ),
    round(12, 10, 2.5, p),
    path('M9.5 10C9.5 12 8 13 8 15.5C8 18 10 19 12 19S16 18 16 15.5C16 13 14.5 12 14.5 10'),
    path('M12 11v3'),
    path('M10.13 18.67L9.5 21.5'),
    path('M13.87 18.67L14.5 21.5'),
  ],
  cornucopia: (p) => [
    path('M12.5 3.5C15.5 3 20 10.5 18 12.5C16 14 10.5 6.5 12.5 3.5Z'),
    path('M12.5 3.5C6.5 4.5 8.5 10.5 6 12.5C4 14.5 2 13 3 11'),
    path('M18 12.5C15.5 16.5 9.5 20 5.5 18.5C3 17.5 2 14 3 11'),
    path('M9 8.5C9.5 12.5 11.5 15 14.51 16.19'),
    round(18.5, 17, 2.5, p),
    round(13, 19, 2, p),
  ],
  'pumpkin-pie': () => [
    path('M3 15L18 10C20 11 21 13 21 15L21 20L3 20Z'),
    path('M3 15L21 15'),
    path('M10 12.6C9 10 11 8.5 12.5 9C12.5 6.5 14.5 5.5 15.5 4.5C15.5 7 17 8 17 10.4'),
    path('M3 17.8L21 17.8'),
  ],
  'pilgrim-hat': (p) => [
    poly(
      [
        [8, 4],
        [16, 4],
        [18, 17],
        [6, 17],
      ],
      [1, 1, 1, 1],
      p,
    ),
    pline(
      [
        [3, 17],
        [21, 17],
        [21, 20],
        [3, 20],
      ],
      [0, 1.5, 1.5, 0],
      p,
    ),
    path('M6.9 11.5L9.5 11.5'),
    path('M14.5 11.5L17.1 11.5'),
    rect(9.5, 9.5, 5, 4, R(1, p, 2)),
  ],
  firecracker: (p) => [
    poly(
      [
        [11.29, 7.83],
        [17.42, 12.97],
        [9.71, 22.17],
        [3.58, 17.03],
      ],
      [2, 2, 2, 2],
      p,
    ),
    path('M14.3 10.4C15 8.5 13.5 7 15.5 6'),
    path('M15 3.5L15 2.5'),
    path('M18 7L20 7'),
    path('M18 4.3L19.3 3'),
    path('M6.77 13.22L12.91 18.35'),
  ],
  'roman-candle': (p) => [
    rect(8.5, 12.5, 7, 9, R(1.5, p, 3.5)),
    path('M8.5 15.5L15.5 19'),
    path('M12 12.5L12 10'),
    round(12, 7.5, 2.5, p),
    path('M7.5 8L4.5 6'),
    path('M16.5 8L19.5 6'),
    path('M9 4L8 2.5'),
    path('M15 4L16 2.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'pot-of-gold': P(7, ['pop'], pop([4, 5, 6], [13.24, 12.5], 0.08)),
  cupid: P(5, ['press'], press([2, 3, 4], [20.92, 3.61], 1.2)),
  'heart-arrow': P(5, ['pop'], pop(ALL, [12, 12.25], 0.1)),
  'love-letter': P(4, ['pop'], pop(3, [12, 11.95], 0.14)),
  'thanksgiving-turkey': P(6, ['rattle'], rattle(0, [12, 10.09], 0.8)),
  cornucopia: P(6, ['pop'], pop([4, 5], [16, 17.75], 0.14)),
  'pumpkin-pie': P(4, ['bounce'], lift(ALL, [12, 20], 1)),
  'pilgrim-hat': P(5, ['bounce'], lift(ALL, [12, 20], 1)),
  firecracker: P(6, ['shake'], rattle(ALL, [12.2, 11.92], 0.8)),
  'roman-candle': P(8, ['pop'], pop([3, 4, 5, 6, 7], [12, 10], 0.12)),
}
