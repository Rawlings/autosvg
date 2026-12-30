// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, flicker, lift, P, type PoseSpec, pop, rattle } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  resistor: 'computing',
  capacitor: 'computing',
  transistor: 'computing',
  'led-diode': 'computing',
  breadboard: 'computing',
  antenna: 'computing',
  'walkie-talkie': 'computing',
  pager: 'computing',
  'fax-machine': 'computing',
  'landline-phone': 'computing',
}

export const recipes: Record<string, Recipe> = {
  resistor: (p) => [
    rect(6, 8.5, 12, 7, R(2.5, p, 3.5)),
    path('M2.5 12L6 12'),
    path('M18 12L21.5 12'),
    path('M10 8.5L10 15.5'),
    path('M14 8.5L14 15.5'),
  ],
  capacitor: (p) => [
    rect(6.5, 3, 11, 12.5, R(2.5, p, 5.5)),
    path('M14 3L14 15.5'),
    path('M9.5 15.5L9.5 21'),
    path('M14.5 15.5L14.5 21'),
  ],
  transistor: () => [
    path('M6 13V9a6 6 0 0 1 12 0v4z'),
    path('M8.5 13L8.5 21'),
    path('M12 13L12 21'),
    path('M15.5 13L15.5 21'),
  ],
  'led-diode': () => [
    path('M8 13C8 13 8 8 8 8C8 2.7 16 2.7 16 8L16 13Z'),
    path('M6 13L18 13'),
    path('M10 13L10 20'),
    path('M14 13L14 17'),
    path('M18.5 5.5L20.5 4M5.5 5.5L3.5 4'),
  ],
  breadboard: (p) => [
    rect(2.5, 3, 19, 18, R(2, p, 9)),
    path('M5.5 6.5L18.5 6.5M5.5 17.5L18.5 17.5'),
    path('M2.5 12L21.5 12'),
    path(
      'M6.5 9.3L7 9.3ZM10 9.3L10.5 9.3ZM13.5 9.3L14 9.3ZM17 9.3L17.5 9.3ZM6.5 14.7L7 14.7ZM10 14.7L10.5 14.7ZM13.5 14.7L14 14.7ZM17 14.7L17.5 14.7Z',
    ),
  ],
  antenna: () => [
    path('M12 9L12 21'),
    path('M7 21L17 21'),
    dot(12, 7),
    path('M8.5 10.5a5 5 0 0 1 0-7'),
    path('M15.5 3.5a5 5 0 0 1 0 7'),
  ],
  'walkie-talkie': (p) => [
    rect(6.5, 8, 11, 13.5, R(2.5, p, 5.5)),
    path('M9 8L9 2.5'),
    path('M9.5 11.5L14.5 11.5'),
    path('M9.5 14.5L14.5 14.5'),
    dot(12, 18),
  ],
  pager: (p) => [
    rect(2.5, 8, 14.5, 13, R(3, p, 6.5)),
    rect(5, 10.5, 9.5, 4.5, R(1, p, 2.25)),
    path('M6 18L8.5 18M11 18L13.5 18'),
    rect(5.5, 5.5, 5, 2.5, R(1, p, 1.25)),
    path('M16 5C17.5 5 18.7 6.2 18.7 7.7M17 2.5C19.5 2.8 21.2 4.5 21.5 7'),
  ],
  'fax-machine': (p) => [
    path('M9 10V4.5a1 1 0 0 1 1-1h7a1 1 0 0 1 1 1V10'),
    rect(3, 10, 18, 10, R(2.5, p, 5)),
    rect(5.5, 7.5, 3.5, 10, R(1.5, p, 1.75)),
    path('M12 13.5L18 13.5'),
    path('M12 16.5L18 16.5'),
  ],
  'landline-phone': (p) => [
    path('M4 7.5C4 2.5 20 2.5 20 7.5C20 7.5 20 9.5 20 9.5L16 9.5L16 7L8 7L8 9.5L4 9.5Z'),
    poly(
      [
        [7, 12],
        [17, 12],
        [19.5, 20],
        [4.5, 20],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    round(12, 16, 2, p),
  ],
}

export const poses: Record<string, PoseSpec> = {
  resistor: P(5, ['rattle'], rattle(ALL, [12, 12], 0.9)),
  capacitor: P(4, ['pop'], pop(ALL, [12, 21], 0.08)),
  transistor: P(4, ['lift'], lift(ALL, [12, 21], 1)),
  'led-diode': P(5, ['lift'], lift(ALL, [12, 20], 1)),
  breadboard: P(4, ['flicker'], flicker(3, [12, 12])),
  antenna: P(5, ['flicker'], flicker([3, 4], [12, 7])),
  'walkie-talkie': P(5, ['rattle'], rattle(ALL, [12, 21.5], 1)),
  pager: P(5, ['rattle'], rattle(ALL, [12, 11.75], 1)),
  'fax-machine': P(5, ['lift'], lift(0, [13.5, 10], 1.2)),
  'landline-phone': P(3, ['rattle'], rattle(0, [12, 7], 1.2)),
}
