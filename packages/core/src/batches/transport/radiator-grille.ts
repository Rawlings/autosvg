// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, flicker, lift, P, type PoseSpec, pop, rattle, swing } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'radiator-grille': 'transport',
  headlight: 'transport',
  'windshield-wiper': 'transport',
  'car-door': 'transport',
  'car-seat': 'transport',
  'seat-belt': 'transport',
  airbag: 'transport',
  dashboard: 'transport',
  speedometer: 'transport',
}

export const recipes: Record<string, Recipe> = {
  'radiator-grille': (p) => [
    poly(
      [
        [2.5, 7],
        [21.5, 7],
        [18.5, 17],
        [5.5, 17],
      ],
      [2.5, 2.5, 2.5, 2.5],
      p,
    ),
    path('M8 7L8 17'),
    path('M12 7L12 17'),
    path('M16 7L16 17'),
  ],
  headlight: () => [
    path('M13 5C17.5 5 21 8 21 12S17.5 19 13 19C12 19 11.5 18.5 11.5 17.5L11.5 6.5C11.5 5.5 12 5 13 5Z'),
    path('M3 7.5L8 7.5'),
    path('M3 12L8 12'),
    path('M3 16.5L8 16.5'),
  ],
  'windshield-wiper': () => [
    path('M2.5 17L5 6C9.5 4.5 14.5 4.5 19 6L21.5 17C15.5 19.5 8.5 19.5 2.5 17Z'),
    path('M12 18.88L7 9.5'),
    path('M13 10C15 10.5 16.5 11.5 17.5 13'),
  ],
  'car-door': (p) => [
    poly(
      [
        [5, 21.5],
        [5, 11.5],
        [12, 3],
        [21, 3],
        [21, 21.5],
      ],
      [2, 2, 2, 2, 2],
      p,
    ),
    poly(
      [
        [8.5, 11],
        [12.8, 6],
        [18, 6],
        [18, 11],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M14.5 15L17.5 15'),
    path('M5.12 11.5L4 11.5C2.3 11.5 2.3 9 4 9L7.06 9'),
  ],
  'car-seat': () => [
    path(
      'M4.5 3.5C6.5 2.5 8.5 3 9 5L11 12C11.2 12.8 11.8 13.2 12.6 13L17.6 11.8C19.3 11.4 20.6 12.4 20.6 14C20.6 15.7 19.4 16.6 17.8 17L11 18.5C8.7 19 7 17.9 6.4 15.9L3.5 6C3.2 4.8 3.5 4 4.5 3.5z',
    ),
    path('M8.16 18.2L7 21.5L18 21.5L16.5 17.3'),
    path('M9.5 7L14.04 12.66'),
    path('M4 8L9.5 6.5'),
  ],
  'seat-belt': (p) => [
    round(12, 5.5, 3, p),
    path('M5 21L5 16.5C5 13.5 8 11.5 12 11.5S19 13.5 19 16.5L19 21'),
    path('M6.94 12.92L16 21'),
    rect(13, 17.5, 4, 3.5, R(1, p, 1.75)),
  ],
  airbag: (p) => [
    round(6.5, 6, 2.5, p),
    pline(
      [
        [6.5, 10.5],
        [6, 17],
        [12, 17],
        [14, 21.5],
      ],
      [0, 1, 1, 0],
      p,
    ),
    path('M3 8L3 21.5'),
    round(16, 10, 5.5, p),
    path('M6.35 12.5L10.99 12.5'),
  ],
  dashboard: (p) => [
    path(
      'M2.5 18.5L2.5 12C2.5 8.5 4.8 5.5 7.5 5.5C9.5 5.5 11 6.3 12 7.5C13 6.3 14.5 5.5 16.5 5.5C19.2 5.5 21.5 8.5 21.5 12L21.5 18.5Z',
    ),
    round(7.5, 13, 3, p),
    round(16.5, 13, 3, p),
    path('M7.5 13L9.62 10.88'),
    path('M16.5 13L14.38 10.88'),
  ],
  speedometer: (p) => [
    path('M4.5 19C3 17.5 2.5 15.5 2.5 13.5C2.5 8.5 6.5 4.5 12 4.5S21.5 8.5 21.5 13.5C21.5 15.5 21 17.5 19.5 19'),
    round(12, 14, 1.5, p),
    path('M13 13L16.5 9'),
    path('M5 13.5L7 13.5'),
    path('M12 7L12 9'),
    path('M17 13.5L19 13.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'radiator-grille': P(4, ['bounce'], lift(ALL, [12, 17], 1)),
  headlight: P(4, ['flicker'], flicker([1, 2, 3], [8, 12])),
  'windshield-wiper': P(3, ['swing'], swing(1, [9.5, 18.88], 25)),
  'car-door': P(4, ['swing'], swing(ALL, [21, 12.25], 6)),
  'car-seat': P(4, ['bounce'], lift(ALL, [11.99, 21.5], 1)),
  'seat-belt': P(4, ['rattle'], rattle(ALL, [12, 21], 0.8)),
  airbag: P(5, ['pop'], pop(3, [21.5, 10], 0.12)),
  dashboard: P(5, ['rumble'], rattle(ALL, [12, 18.5], 0.8)),
  speedometer: P(6, ['swing'], swing(2, [12, 14], 45)),
}
