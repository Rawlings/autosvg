// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, on, P, type PoseSpec, pulse, rattle, swing } from '../../poses/dsl.ts'
import { path, pline, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  medal: 'health',
  podium: 'health',
  'goal-net': 'health',
  'basketball-hoop': 'health',
  skateboard: 'health',
  'roller-skate': 'health',
  'ice-skate': 'health',
  snowboard: 'health',
  sled: 'health',
}

export const recipes: Record<string, Recipe> = {
  medal: (p) => [
    path('M7 3L10.28 9.25M17 3L13.72 9.25M7 3L17 3'),
    round(12, 15, 6, p),
    path('M12 12.5L12 17.5M10.8 13.5L12 12.5Z'),
  ],
  podium: (p) => [
    path('M2.5 21L2.5 14L8.5 14L8.5 9L15.5 9L15.5 16L21.5 16L21.5 21'),
    path('M8.5 14L8.5 21'),
    path('M15.5 16L15.5 21'),
    path('M2.5 21L21.5 21'),
    round(12, 5, 2, p),
  ],
  'goal-net': (p) => [
    pline(
      [
        [3, 20],
        [3, 5],
        [21, 5],
        [21, 20],
      ],
      [0, 1.5, 1.5, 0],
      p,
    ),
    path('M7.5 5L7.5 16.5M12 5L12 16.5M16.5 5L16.5 16.5M3 10.5L21 10.5M3 16.5L21 16.5'),
  ],
  'basketball-hoop': (p) => [
    pline(
      [
        [7, 12.5],
        [3, 12.5],
        [3, 3],
        [21, 3],
        [21, 12.5],
        [17, 12.5],
      ],
      [0, 2, 2, 2, 2, 0],
      p,
    ),
    rect(9.5, 5.5, 5, 3.5, R(0.5, p, 1.75)),
    path('M7 12.5C7 11.7 9.2 11 12 11S17 11.7 17 12.5S14.8 14 12 14S7 13.3 7 12.5Z'),
    pline(
      [
        [7, 12.5],
        [9.5, 20.5],
        [14.5, 20.5],
        [17, 12.5],
      ],
      [0, 0.5, 0.5, 0],
      p,
    ),
    path('M9.82 13.85L14.43 20.4'),
    path('M14.18 13.85L9.57 20.4'),
  ],
  skateboard: (p) => [
    path('M2.5 7.5C4 10 5 11 7 11L17 11C19 11 20 10 21.5 7.5'),
    round(8, 15, 2, p),
    round(16, 15, 2, p),
  ],
  'roller-skate': (p) => [
    path('M4.5 3L11.5 3L11.5 9.5L17 11.5C19 12.2 20 13.5 20 15.5L20 16.5L4.5 16.5Z'),
    round(7.5, 19.5, 1.5, p),
    round(16.5, 19.5, 1.5, p),
    path('M4.5 7.5L7.5 7.5'),
  ],
  'ice-skate': () => [
    path('M5 3.5L12 3.5L12 10L17.5 12C19.5 12.7 20.5 13.5 20.5 15.5L5 15.5Z'),
    path('M7.5 15.5L7.5 20M16.5 15.5L16.5 20'),
    path('M3.5 20L19.5 20C20.5 20 21.5 19.5 21.5 18.5'),
    path('M5 8h3'),
  ],
  snowboard: () => [
    path(
      'M19.42 4.58C21.19 6.34 20.84 8.11 19.42 9.53S15.89 11.65 13.77 13.77S10.94 18.01 9.53 19.42S6.34 21.19 4.58 19.42S3.16 15.89 4.58 14.47S8.11 12.35 10.23 10.23S13.06 5.99 14.47 4.58S17.66 2.81 19.42 4.58Z',
    ),
    path('M13.17 6.26L17.74 10.83'),
    path('M11.65 8.57L15.43 12.35'),
    path('M8.57 11.65L12.35 15.43'),
    path('M6.26 13.17L10.83 17.74'),
  ],
  sled: (p) => [
    rect(2.5, 10, 12, 3, R(1, p, 1.5)),
    path('M5 13L5 18.5'),
    path('M11.5 13L11.5 18.5'),
    path('M2.5 18.5L16 18.5C19.5 18.5 21.5 15.5 21.5 11.5S20 5.5 18 5.5S15.5 7 16 9'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  medal: P(3, ['swing'], swing(ALL, [12, 3], 10)),
  podium: P(5, ['win'], lift(4, [12, 7], 1.5)),
  'goal-net': P(2, ['shake'], rattle(1, [12, 10.75], 0.8)),
  'basketball-hoop': P(
    6,
    ['swish'],
    on([3, 4, 5], [12, 12.5], pulse(1, { t: 0, w: 0.6, y: 1 })),
    on(1, [12, 7.25], pulse(1, { t: 0.3, w: 0.5, y: 0.8 })),
  ),
  skateboard: P(3, ['roll'], rattle(ALL, [12, 17], 1), lift(0, [2.5, 9.25], 1)),
  'roller-skate': P(4, ['roll'], rattle(ALL, [12.25, 21], 1.5)),
  'ice-skate': P(4, ['glide'], rattle(ALL, [12.5, 20], 1.5)),
  snowboard: P(5, ['carve'], swing(ALL, [12, 12], 12)),
  sled: P(4, ['slide'], rattle(ALL, [2.5, 12], 1.5)),
}
