// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, flicker, lift, P, type PoseSpec, pop, rattle, swing } from '../../poses/dsl.ts'
import { path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'dates-bowl': 'holidays',
  minaret: 'holidays',
  kaaba: 'holidays',
  taqiyah: 'holidays',
  rosary: 'holidays',
  crucifix: 'holidays',
  chalice: 'holidays',
  'communion-wafer': 'holidays',
  'paschal-candle': 'holidays',
  censer: 'holidays',
}

export const recipes: Record<string, Recipe> = {
  'dates-bowl': () => [
    path('M3 11L21 11C20 16 16.5 19 12 19S4 16 3 11Z'),
    path('M5 11C4 8 6 6 8 7S10 10 9 11'),
    path('M10 11C9 7.5 10 5 12 5S15 7.5 14 11'),
    path('M15 11C14 8 15 6.5 17 7S20 9 19 11'),
  ],
  minaret: () => [
    path('M12 2L12 3.5'),
    path('M9 9C9 6 11 5.5 12 3.5C13 5.5 15 6 15 9Z'),
    path('M10 9L10 12'),
    path('M14 9L14 12'),
    path('M7.5 12L16.5 12'),
    path('M9 12L9 21.5M15 12L15 21.5'),
    path('M11 21.5L11 18A1 1 0 0 1 13 18L13 21.5'),
    path('M6 21.5L18 21.5'),
  ],
  kaaba: (p) => [
    poly(
      [
        [3, 7],
        [12, 3],
        [21, 7],
        [21, 17],
        [12, 21.5],
        [3, 17],
      ],
      [1, 1, 1, 1, 1, 1],
      p,
    ),
    path('M3.16 7.11L12 11L20.84 7.11'),
    path('M12 11L12 21.39'),
    path('M3 10.5L12 14.5L21 10.5'),
  ],
  taqiyah: () => [
    path('M4 17C4 10 7.5 6 12 6S20 10 20 17Z'),
    path('M4.23 14L19.77 14'),
    path('M5 17L7 14L9.5 17L12 14L14.5 17L17 14L19 17'),
  ],
  rosary: (p) => [
    round(12, 3.5, 1.5, p),
    round(16.5, 5, 1.5, p),
    round(18, 9, 1.5, p),
    round(15.5, 12.5, 1.5, p),
    round(8.5, 12.5, 1.5, p),
    round(6, 9, 1.5, p),
    round(7.5, 5, 1.5, p),
    path('M12 13L12 22M9.5 17L14.5 17'),
  ],
  crucifix: (p) => [
    poly(
      [
        [10, 2.5],
        [14, 2.5],
        [14, 7],
        [20, 7],
        [20, 11],
        [14, 11],
        [14, 21.5],
        [10, 21.5],
        [10, 11],
        [4, 11],
        [4, 7],
        [10, 7],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    round(12, 9, 1, p),
    path('M7 9L12 12.5L17 9M12 12.5L12 17'),
  ],
  chalice: () => [
    path('M5 3L19 3C19 9 16 12.5 12 12.5S5 9 5 3Z'),
    path('M12 12.5L12 18.5'),
    path('M9.5 15.5L14.5 15.5'),
    path('M6.5 21.5C7.5 19.5 9.5 18.5 12 18.5S16.5 19.5 17.5 21.5Z'),
    path('M12 5.5L12 9.5'),
    path('M10 7L14 7'),
  ],
  'communion-wafer': (p) => [
    round(12, 12, 8, p),
    path('M12 7.5L12 16.5'),
    path('M8.5 10.5L15.5 10.5'),
    path('M12 2.5L12 1.8M12 21.5L12 21.5M1.8 12L1.8 12M21.5 12L21.5 12'),
  ],
  'paschal-candle': (p) => [
    rect(8.5, 8, 7, 13.5, R(1.5, p, 3.5)),
    path('M12 2C14 4 14.5 5 14.5 6A2.5 2 0 0 1 9.5 6C9.5 5 10 4 12 2Z'),
    path('M12 11L12 18'),
    path('M9.8 13.5L14.2 13.5'),
    path('M6 21.5L18 21.5'),
  ],
  censer: (p) => [
    round(12, 3, 1, p),
    path('M12 4L6.5 13'),
    path('M12 4L17.5 13'),
    path('M12 4L12 9'),
    path('M6 13L18 13C18 17 15.5 19 12 19S6 17 6 13Z'),
    path('M8 13C8 10.5 10 9 12 9S16 10.5 16 13'),
    path('M9 21.5L15 21.5M12 19L12 21.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'dates-bowl': P(4, ['rattle'], rattle(ALL, [12, 12], 0.8)),
  minaret: P(8, ['bounce'], lift(ALL, [12, 21.5], 1)),
  kaaba: P(4, ['pop'], pop(ALL, [12, 12.24], 0.08)),
  taqiyah: P(3, ['bounce'], lift(ALL, [12, 17], 1)),
  rosary: P(8, ['swing'], swing(ALL, [12, 2], 6)),
  crucifix: P(3, ['pop'], pop(ALL, [12, 12], 0.08)),
  chalice: P(6, ['bounce'], lift(ALL, [12, 21.5], 1)),
  'communion-wafer': P(4, ['pop'], pop(ALL, [11.65, 11.65], 0.08)),
  'paschal-candle': P(5, ['flicker'], flicker(1, [12, 8])),
  censer: P(7, ['swing'], swing(ALL, [12, 2], 10)),
}
