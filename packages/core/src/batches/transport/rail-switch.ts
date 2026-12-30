// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, flicker, lift, on, P, type PoseSpec, pop, ramp, rattle, swing, withStates } from '../../poses/dsl.ts'
import { path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'rail-switch': 'transport',
  'switch-lever': 'transport',
  'railroad-crossing': 'transport',
  'crossing-gate': 'transport',
  'rail-signal': 'transport',
  'semaphore-signal': 'transport',
  'signal-box': 'transport',
  'water-crane': 'transport',
  'coal-tender': 'transport',
  'turntable-rail': 'transport',
}

export const recipes: Record<string, Recipe> = {
  'rail-switch': () => [
    path('M6.5 2.5L6.5 21.5'),
    path('M12 2.5L12 21.5'),
    path('M6.5 14C6.5 8 15 9 15 2.5'),
    path('M12 18C12 11 20.5 11 20.5 2.5'),
    path('M3.5 18L15 18'),
  ],
  'switch-lever': (p) => [
    path('M12 18L17.52 6.74'),
    round(18.5, 5, 2, p),
    path('M7 18C7 11.5 17 11.5 17 18'),
    rect(4, 18, 16, 3, R(0.5, p, 1.5)),
  ],
  'railroad-crossing': (p) => [
    path('M4 3.5L20 13.5'),
    path('M20 3.5L4 13.5'),
    path('M12 8.5L12 21.5'),
    round(6, 18, 2, p),
    round(18, 18, 2, p),
    path('M8 18L16 18'),
  ],
  'crossing-gate': (p) => [
    rect(4, 9.5, 4, 10, R(1, p, 2)),
    round(6, 7, 2.5, p),
    path('M8 12L21 12'),
    path('M8 15L21 15'),
    path('M21 12L21 15'),
    path('M11.5 15L13.5 12'),
    path('M16 15L18 12'),
  ],
  'rail-signal': (p) => [
    rect(7.5, 2.5, 9, 14, R(4.5, p, 4.5)),
    round(12, 7, 2, p),
    round(12, 12, 2, p),
    path('M12 16.5L12 21.5'),
    path('M8 21.5L16 21.5'),
  ],
  'semaphore-signal': (p) => [
    path('M6 3L6 21.5'),
    path('M3 21.5L9 21.5'),
    poly(
      [
        [6, 4.5],
        [20, 4.5],
        [20, 9.5],
        [6, 9.5],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M16 4.5L16 9.5'),
    round(6, 13.5, 2, p),
  ],
  'signal-box': (p) => [
    poly(
      [
        [2.5, 8],
        [12, 3],
        [21.5, 8],
      ],
      [1, 1, 1],
      p,
    ),
    rect(4.5, 8, 15, 6.5, R(0.5, p, 3.25)),
    path('M9.5 8L9.5 14.5'),
    path('M14.5 8L14.5 14.5'),
    path('M7 14.5L7 21.5'),
    path('M17 14.5L17 21.5'),
    path('M2.5 21.5L21.5 21.5'),
  ],
  'water-crane': (p) => [
    rect(4, 7, 3.5, 14.5, R(0.5, p, 1.75)),
    path('M5.75 7V5.5C5.75 3.5 7 3 9 3H16.5C18.5 3 19.5 4 19.5 6V11'),
    path('M17.5 11L21.5 11'),
    path('M19.5 14.5C18.5 16 18 16.8 18 17.6C18 18.5 18.7 19.2 19.5 19.2S21 18.5 21 17.6C21 16.8 20.5 16 19.5 14.5z'),
    path('M2.5 21.5L10 21.5'),
  ],
  'coal-tender': (p) => [
    path('M3 15L3 9L21 9L21 15Z'),
    path('M4.5 9C5 6 7 5 8.5 6.5C9.5 3.5 14 3.5 15 6.5C17 5 19 6 19.5 9'),
    round(6.5, 17.5, 2.5, p),
    round(17.5, 17.5, 2.5, p),
  ],
  'turntable-rail': (p) => [
    round(12, 12, 9.5, p),
    path('M16.74 3.73L3.73 16.74'),
    path('M20.27 7.26L7.26 20.27'),
    path('M13.06 7.4L16.6 10.94'),
    path('M10.23 10.23L13.77 13.77'),
    path('M7.4 13.06L10.94 16.6'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'rail-switch': P(5, ['rattle'], rattle([2, 3], [13.5, 10.25], 0.8)),
  'switch-lever': withStates(
    P(4, ['swing', 'on'], swing([0, 1], [12, 17], -20), on([0, 1], [12, 17], ramp(2, { r: -57 }))),
    ['on'],
  ),
  'railroad-crossing': P(6, ['flicker'], flicker(3, [6, 18]), flicker(4, [18, 18])),
  'crossing-gate': withStates(
    P(
      7,
      ['swing', 'open'],
      swing([2, 3, 4, 5, 6], [8, 13.5], -12),
      on([2, 3, 4, 5, 6], [8, 13.5], ramp(2, { r: -55 })),
    ),
    ['open'],
  ),
  'rail-signal': P(5, ['flicker'], flicker([1, 2], [12, 9.5])),
  'semaphore-signal': withStates(
    P(5, ['swing', 'lowered'], swing([2, 3], [6, 7], 30), on([2, 3], [6, 7], ramp(2, { r: 40 }))),
    ['lowered'],
  ),
  'signal-box': P(7, ['pop'], pop(ALL, [12, 21.5], 0.08)),
  'water-crane': P(5, ['lift'], lift(3, [19.5, 14.5], -1)),
  'coal-tender': P(4, ['rattle'], rattle(ALL, [12, 20], 0.8)),
  'turntable-rail': P(6, ['swing'], swing([1, 2, 3, 4, 5], [12, 12], 45)),
}
