// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, flicker, lift, on, P, type PoseSpec, pop, pulse, rattle, swing, wave } from '../../poses/dsl.ts'
import { dot, path, pline, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'portable-air-conditioner': 'appliances',
  'evaporative-cooler': 'appliances',
  dehumidifier: 'appliances',
  'gas-boiler-flame': 'appliances',
  'oil-heater': 'appliances',
  'panel-heater': 'appliances',
  convector: 'appliances',
  'towel-radiator': 'appliances',
  'baseboard-heater': 'appliances',
  'wood-stove': 'appliances',
}

export const recipes: Record<string, Recipe> = {
  'portable-air-conditioner': (p) => [
    rect(3.5, 3, 12, 15.5, R(3, p, 6)),
    path('M6.5 6.5L12.5 6.5M6.5 9.25L12.5 9.25'),
    path('M15.5 7.5L17 7.5C19.5 7.5 20.5 9 20.5 11.5L20.5 21'),
    round(6, 20.5, 1, p),
    round(13, 20.5, 1, p),
  ],
  'evaporative-cooler': (p) => [
    rect(4, 2.5, 16, 17, R(2, p, 8)),
    path('M7 6.5h10M7 9.5h10'),
    path('M7 14.5c1.5-1.75 3.5-1.75 5 0s3.5 1.75 5 0'),
    path('M7 19.5v2M17 19.5v2'),
  ],
  dehumidifier: (p) => [
    rect(5, 2.5, 14, 19, R(3, p, 7)),
    path('M8 6h8M8 8.75h8'),
    path('M12 11.5S8.5 15 8.5 17.25A3.5 3.5 0 0 0 15.5 17.25C15.5 15 12 11.5 12 11.5Z'),
  ],
  'gas-boiler-flame': (p) => [
    rect(4.5, 2.5, 15, 16, R(2.5, p, 7.5)),
    path('M12 6c1 2 3.5 3 3.5 6a3.5 3.5 0 0 1-7 0c0-1.5 1-2.5 1.5-3 .5 1 1 1.5 1.5 1.5 1 0 0-2.5.5-4.5z'),
    path('M8 18.5v3M12 18.5v3M16 18.5v3'),
  ],
  'oil-heater': (p) => [
    rect(3, 3.5, 4, 15, R(2, p, 2)),
    rect(7, 3.5, 4, 15, R(2, p, 2)),
    rect(11, 3.5, 4, 15, R(2, p, 2)),
    rect(15, 3.5, 6, 15, R(2, p, 3)),
    path('M5 18.5L5 21M19 18.5L19 21'),
    dot(18, 7.5),
  ],
  'panel-heater': (p) => [
    rect(2.5, 7, 19, 11, R(2, p, 5.5)),
    path('M6 11v3.5M9 11v3.5M12 11v3.5M15 11v3.5M18 11v3.5'),
    path('M6 18v3M18 18v3'),
    path('M8 4.5V2.5M12 4.5V2.5M16 4.5V2.5'),
  ],
  convector: (p) => [
    rect(3, 8, 18, 11, R(2, p, 5.5)),
    path('M6 11.5h12'),
    path('M8 5.5c-1-1 1-2 0-3M12 5.5c-1-1 1-2 0-3M16 5.5c-1-1 1-2 0-3'),
    path('M6 19v2.5M18 19v2.5'),
  ],
  'towel-radiator': (p) => [
    path('M5.5 2.5L5.5 21M18.5 2.5L18.5 21'),
    path('M5.5 5h13M5.5 8h13'),
    path('M5.5 18h13M5.5 21h13'),
    pline(
      [
        [9, 8],
        [9, 14.5],
        [15, 14.5],
        [15, 8],
      ],
      [0, 1.5, 1.5, 0],
      p,
    ),
  ],
  'baseboard-heater': (p) => [
    rect(2.5, 12, 19, 7, R(1.5, p, 3.5)),
    path('M5.5 16h13'),
    path('M7 9c-1-1.5 1-3 0-4.5M12 9c-1-1.5 1-3 0-4.5M17 9c-1-1.5 1-3 0-4.5'),
  ],
  'wood-stove': (p) => [
    rect(4, 5.5, 16, 14, R(2, p, 7)),
    rect(6.5, 8, 11, 9, R(1, p, 4.5)),
    path('M14 5.5v-3M17 5.5v-3'),
    path('M7 19.5v2M17 19.5v2'),
    path(
      'M12.5 9.75C12.5 10.85 14.75 11.55 14.75 12.95A2.75 2 0 0 1 9.25 12.95C9.25 12.15 9.65 11.55 10.25 11.25C10.45 11.75 10.75 12.05 11.25 12.05C12.05 12.05 11.45 10.85 12.5 9.75Z',
    ),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'portable-air-conditioner': P(5, ['hum'], rattle(ALL, [12, 21.5], 0.8)),
  'evaporative-cooler': P(
    4,
    ['flow'],
    on(2, [12, 14.5], wave(1, { n: 2, x: 1 })),
    on(1, [12, 8], pulse(1, { t: 0, w: 0.6, x: 0, y: 1 })),
  ),
  dehumidifier: P(3, ['pulse'], pop(2, [12, 17], 0.15)),
  'gas-boiler-flame': P(3, ['flicker'], flicker(1, [12, 15])),
  'oil-heater': P(6, ['pulse'], pop(5, [18, 7.5], 0.3)),
  'panel-heater': P(4, ['rise'], lift(3, [12, 4.5], 1)),
  convector: P(4, ['rise'], lift(2, [12, 5.5], 1)),
  'towel-radiator': P(4, ['sway'], swing(3, [12, 8], 6)),
  'baseboard-heater': P(3, ['rise'], lift(2, [12, 9], 1)),
  'wood-stove': P(5, ['flicker'], flicker(4, [12, 15])),
}
