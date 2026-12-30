// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, on, P, type PoseSpec, pop, press, ramp, rattle, swing, withStates } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'seat-headrest': 'transport',
  'child-car-seat': 'transport',
  'hand-brake': 'transport',
  'clutch-pedal': 'transport',
  'gas-pedal': 'transport',
  'ignition-switch': 'transport',
  'turn-signal': 'transport',
  'brake-light': 'transport',
  'car-grille': 'transport',
  fender: 'transport',
}

export const recipes: Record<string, Recipe> = {
  'seat-headrest': (p) => [
    rect(6, 3, 12, 8, R(3.5, p, 4)),
    path('M9.5 11L9.5 16'),
    path('M14.5 11L14.5 16'),
    path('M3.5 21L3.5 19.5C3.5 17.5 5 16 7 16L17 16C19 16 20.5 17.5 20.5 19.5L20.5 21'),
  ],
  'child-car-seat': (p) => [
    path(
      'M8.5 2.5h7c1.5 0 2 1 2 2.5v4.5c1.5 0 2.5 1 2.5 2.5v6.5c0 2-1.5 3-3 3H7c-1.5 0-3-1-3-3V12c0-1.5 1-2.5 2.5-2.5V5c0-1.5.5-2.5 2-2.5z',
    ),
    path('M9.5 7L12 14L14.5 7'),
    rect(10.5, 14, 3, 3, R(0.5, p, 1.5)),
    path('M12 17L12 21.5'),
  ],
  'hand-brake': () => [
    path('M6 19L14.5 8.5'),
    path('M13 7L16 3.5C16.8 2.7 18 2.7 18.8 3.5S19.6 5.3 18.8 6.1L15.5 9.5Z'),
    path('M3 21.5C3 17.5 5 16 7.5 16S12 17.5 12 21.5Z'),
    path('M3 21.5L21.5 21.5'),
  ],
  'clutch-pedal': (p) => [
    rect(4, 15, 9, 6, R(2, p, 3)),
    path('M9 15L9 11.5C9 10.5 9.5 10 10.5 9.5L17.76 4.82'),
    path('M16 3.5L20 6.5'),
    path('M6.5 18L10.5 18'),
  ],
  'gas-pedal': (p) => [
    poly(
      [
        [8, 3.5],
        [15, 3.5],
        [17, 17],
        [7, 17],
      ],
      [2.5, 2.5, 2.5, 2.5],
      p,
    ),
    path('M10 7.5L13.5 7.5'),
    path('M9.5 11L14 11'),
    path('M9.5 14L14.5 14'),
    path('M3 20.5L21 20.5'),
    path('M12 17L12 20.5'),
  ],
  'ignition-switch': (p) => [
    round(12, 13.5, 7.5, p),
    rect(10.5, 9, 3, 9, R(1.5, p, 1.5)),
    dot(4, 6),
    dot(12, 3),
    dot(20, 6),
  ],
  'turn-signal': (p) => [
    poly(
      [
        [2.5, 12],
        [8.5, 5.5],
        [8.5, 9],
        [10.5, 9],
        [10.5, 15],
        [8.5, 15],
        [8.5, 18.5],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    poly(
      [
        [21.5, 12],
        [15.5, 5.5],
        [15.5, 9],
        [13.5, 9],
        [13.5, 15],
        [15.5, 15],
        [15.5, 18.5],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
  ],
  'brake-light': () => [
    path('M3.5 6.5h9c3.5 0 5 2.5 5 5.5s-1.5 5.5-5 5.5h-9z'),
    path('M3.5 12L17.5 12'),
    path('M19.5 7.5L21.5 6'),
    path('M20 12L21.5 12'),
    path('M19.5 16.5L21.5 18'),
  ],
  'car-grille': (p) => [
    path('M2.5 8C6 4.5 18 4.5 21.5 8'),
    round(5, 13, 2.5, p),
    round(19, 13, 2.5, p),
    rect(9.5, 10, 5, 6, R(1.5, p, 2.5)),
    path('M12 10L12 16'),
    path('M4 19L20 19'),
  ],
  fender: (p) => [
    path('M2.5 16C2.5 9 6.5 4.5 12 4.5S21.5 9 21.5 16L18 16C18 12 15.5 9.5 12 9.5S6 12 6 16Z'),
    round(12, 16.5, 3.5, p),
    dot(12, 16.5),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'seat-headrest': P(4, ['raise'], lift([0, 1, 2], [12, 16], 1)),
  'child-car-seat': P(4, ['buckle'], press([1, 2], [12, 7], 1)),
  'hand-brake': P(4, ['pull'], swing([0, 1], [6, 19], 8)),
  'clutch-pedal': P(4, ['press'], press([0, 1, 3], [17.76, 4.82], 1)),
  'gas-pedal': P(6, ['press'], press([0, 1, 2, 3], [11.9, 17], 1)),
  'ignition-switch': withStates(P(5, ['turn', 'on'], swing(1, [12, 13.5], 40), on(1, [12, 13.5], ramp(2, { r: 45 }))), [
    'on',
  ]),
  'turn-signal': P(2, ['blink'], pop(ALL, [12, 12], 0.12)),
  'brake-light': P(5, ['flash'], pop([0, 1], [10.5, 12], 0.1)),
  'car-grille': P(6, ['rev'], rattle(ALL, [12, 19], 0.8)),
  fender: P(3, ['roll'], rattle(ALL, [12, 20], 0.8)),
}
