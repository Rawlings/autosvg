// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, flicker, lift, P, type PoseSpec, pop, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'magnetic-field': 'science',
  electromagnet: 'science',
  'solenoid-coil': 'science',
  'tesla-coil': 'science',
  'van-de-graaff': 'science',
  'jacobs-ladder': 'science',
  'leyden-jar': 'science',
  electroscope: 'science',
  galvanometer: 'science',
  ammeter: 'science',
}

export const recipes: Record<string, Recipe> = {
  'magnetic-field': (p) => [
    rect(7.5, 10.5, 9, 3, R(1, p, 1.5)),
    path('M12 10.5L12 13.5'),
    path('M9 10.5C2 1.5 22 1.5 15 10.5'),
    path('M9 13.5C2 22.5 22 22.5 15 13.5'),
    path('M2.5 12L5 12'),
    path('M19 12L21.5 12'),
  ],
  electromagnet: (p) => [
    rect(2.5, 6, 19, 5, R(1.5, p, 2.5)),
    path('M7 4.5L9 12.5M11 4.5L13 12.5M15 4.5L17 12.5'),
    path('M7 4.5C5 5 6 16 5 20'),
    path('M17 12.5C18 14.5 19 16.5 19 20'),
  ],
  'solenoid-coil': () => [
    path(
      'M2.5 17L5 17L5 9A2 2 0 0 1 9 9L9 15A1 1 0 0 0 11 15L11 9A2 2 0 0 1 15 9L15 15A1 1 0 0 0 17 15L17 9A2 2 0 0 1 21 9L21 17L21.5 17',
    ),
  ],
  'tesla-coil': (p) => [
    rect(5.5, 3.5, 13, 4, R(2, p, 2)),
    rect(9.5, 7.5, 5, 10, R(0.5, p, 2.5)),
    rect(6, 17.5, 12, 3.5, R(1, p, 1.75)),
    path('M9.5 11L14.5 11'),
    path('M9.5 14L14.5 14'),
    path('M5.5 8L3.5 10.5L6 11.5L3.5 14.5'),
    path('M18.5 8L20.5 10.5L18 11.5L20.5 14.5'),
  ],
  'van-de-graaff': (p) => [
    round(12, 8, 5, p),
    path('M10 12.64L10 18'),
    path('M14 12.64L14 18'),
    rect(5.5, 18, 13, 3.5, R(1, p, 1.75)),
    path('M3.5 5L5 7.5L3.5 8.3L5 11'),
    path('M20.5 5L19 7.5L20.5 8.3L19 11'),
  ],
  'jacobs-ladder': (p) => [
    path('M10 18L5 3'),
    path('M14 18L19 3'),
    rect(6, 18, 12, 3.5, R(1, p, 1.75)),
    path('M8.85 14.55L11 13L13 14.5L15.6 13.2'),
    path('M6.88 8.64L10.3 6.5L13.3 8.5L16.7 6.5'),
  ],
  'leyden-jar': (p) => [
    path('M7 9L17 9L17 19.5A2 2 0 0 1 15 21.5L9 21.5A2 2 0 0 1 7 19.5Z'),
    path('M9 6.5L15 6.5'),
    path('M9 6.5L9 9'),
    path('M15 6.5L15 9'),
    path('M12 5.5L12 17'),
    round(12, 4, 1.5, p),
    path('M7 14L17 14'),
  ],
  electroscope: (p) => [
    round(12, 14.5, 7, p),
    round(12, 4, 1.5, p),
    path('M12 5.5L12 13'),
    path('M12 13L8.5 17.5'),
    path('M12 13L15.5 17.5'),
    path('M9.4 8L14.6 8'),
  ],
  galvanometer: (p) => [
    rect(3, 4, 18, 16, R(2.5, p, 8)),
    path('M6.5 12.5C8 9.5 10 8.5 12 8.5S16 9.5 17.5 12.5'),
    path('M12 16.5L13.5 11'),
    dot(7, 17),
    dot(17, 17),
  ],
  ammeter: (p) => [
    round(12, 12, 7, p),
    path('M2.5 12L5 12'),
    path('M19 12L21.5 12'),
    path('M9 15.5L12 8.5L15 15.5'),
    path('M10.09 13L13.91 13'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'magnetic-field': P(6, ['pulse'], pop([2, 3], [12, 12], 0.08)),
  electromagnet: P(4, ['rattle'], rattle(ALL, [12, 12.25], 0.8)),
  'solenoid-coil': P(1, ['flicker'], pop(ALL, [12, 12], 0.08)),
  'tesla-coil': P(7, ['flicker'], flicker([5, 6], [12, 8])),
  'van-de-graaff': P(6, ['flicker'], flicker([4, 5], [12, 8])),
  'jacobs-ladder': P(5, ['rise'], lift([3, 4], [11.79, 10.53], 1.5)),
  'leyden-jar': P(7, ['flicker'], pop([4, 5], [12, 17], 0.1)),
  electroscope: P(6, ['swing'], swing(3, [12, 13], -8), swing(4, [12, 13], 8)),
  galvanometer: P(5, ['swing'], swing(2, [12, 16.5], 25)),
  ammeter: P(5, ['pop'], pop(ALL, [12, 12], 0.1)),
}
