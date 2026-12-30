// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { flicker, P, type PoseSpec, swing } from '../../poses/dsl.ts'
import { path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'pellet-stove': 'appliances',
  'unit-heater': 'appliances',
  'patio-heater': 'appliances',
  'kerosene-heater': 'appliances',
}

export const recipes: Record<string, Recipe> = {
  'pellet-stove': (p) => [
    poly(
      [
        [5.5, 2.5],
        [13.5, 2.5],
        [12, 7],
        [7, 7],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    rect(4.5, 7, 15, 12.5, R(2, p, 6.25)),
    rect(7, 9.5, 10, 7.5, R(1, p, 3.75)),
    path('M7 19.5v2M17 19.5v2'),
    path(
      'M12.5 11C12.5 11.9 14.25 12.4 14.25 13.5A2.25 1.3 0 0 1 9.75 13.5C9.75 12.7 10.65 12.3 11.05 12.2C11.35 12.6 11.55 12.7 11.95 12.4S12.15 11.5 12.5 11Z',
    ),
  ],
  'unit-heater': (p) => [
    path('M6 2.5L6 5.5'),
    path('M18 2.5L18 5.5'),
    rect(3, 5.5, 18, 12, R(2, p, 6)),
    round(12, 11.5, 4, p),
    path('M12 7.5v8M8 11.5h8'),
    path('M7 20v1.5M12 20v1.5M17 20v1.5'),
  ],
  'patio-heater': (p) => [
    path('M4 6.5C6 2.5 18 2.5 20 6.5z'),
    rect(9.5, 6.5, 5, 5, R(0.5, p, 2.5)),
    path('M12 11.5L12 18'),
    path('M9 18h6l1 3.5H8z'),
    path('M6 9l-2 2M18 9l2 2'),
  ],
  'kerosene-heater': (p) => [
    path('M8 7a4 4.5 0 0 1 8 0'),
    path('M5 7h14'),
    rect(7, 7, 10, 10, R(0.5, p, 5)),
    path('M7 10.33h10M7 13.67h10'),
    rect(4.5, 17, 15, 4.5, R(1.5, p, 2.25)),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'pellet-stove': P(5, ['flicker'], flicker(4, [12, 14.5])),
  'unit-heater': P(6, ['turn'], swing(4, [12, 11.5], 45)),
  'patio-heater': P(5, ['flicker'], flicker(4, [12, 9])),
  'kerosene-heater': P(5, ['flicker'], flicker(3, [12, 12])),
}
