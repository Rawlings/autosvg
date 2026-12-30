// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { flicker, on, P, type PoseSpec, pop, pulse, rattle, stagger, swing, wave } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'spin-dryer': 'appliances',
  'garment-steamer': 'appliances',
  'steam-press': 'appliances',
  'clothes-airer': 'appliances',
  'electric-blanket': 'appliances',
  'wall-heater': 'appliances',
  'mini-split': 'appliances',
  'thermostat-valve': 'appliances',
  'bidet-seat': 'appliances',
  'hand-dryer': 'appliances',
}

export const recipes: Record<string, Recipe> = {
  'spin-dryer': (p) => [
    path('M4 6C4 2 18 2 18 6S4 10 4 6Z'),
    path('M4 6L4 18.5C4 22.5 18 22.5 18 18.5L18 6'),
    path('M8 14.5C8 10.5 14 10.5 14 14.5S10 18 10 15'),
    pline(
      [
        [18, 18],
        [20.5, 18],
        [20.5, 21.5],
      ],
      [0, 1, 0],
      p,
    ),
  ],
  'garment-steamer': (p) => [
    poly(
      [
        [2.5, 7],
        [5.5, 4.5],
        [9, 4.5],
        [12, 7],
        [10.8, 9.5],
        [10, 9],
        [10, 19.5],
        [4.5, 19.5],
        [4.5, 9],
        [3.7, 9.5],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    rect(16, 8, 5.5, 6, R(2, p, 2.75)),
    path('M18.8 14L18.8 21.5'),
    path('M13.5 8C12.3 9.2 14.7 10.3 13.5 11.5'),
    path('M7.25 4.5L7.25 3C7.25 2 9.25 2 9.25 2.5'),
  ],
  'steam-press': (p) => [
    rect(3, 15, 18, 3.5, R(1.5, p, 1.75)),
    path('M6 18.5L6 21.5'),
    path('M18 18.5L18 21.5'),
    poly(
      [
        [5.32, 3.18],
        [21.29, 8.99],
        [20.1, 12.28],
        [4.12, 6.47],
      ],
      [1.7, 1.7, 1.7, 1.7],
      p,
    ),
    path('M19.5 11.76L19.5 15'),
    path('M7 5.5C6 4.5 8 3.7 7 2.5'),
    path('M11 5.27C10 4.5 12 3.7 11 2.5'),
  ],
  'clothes-airer': (p) => [
    pline(
      [
        [2.5, 3.5],
        [8, 8.5],
        [16, 8.5],
        [21.5, 3.5],
      ],
      [0, 1, 1, 0],
      p,
    ),
    path('M8.5 8.5L18 20.5'),
    path('M15.5 8.5L6 20.5'),
    path('M4 4.93L4 10.5L6.5 10.5L6.5 7.21'),
    path('M20 4.93L20 12L17 12L17 7.69'),
    path('M9.2 16.5L14.8 16.5'),
  ],
  'electric-blanket': (p) => [
    rect(2.5, 2.5, 16, 14, R(2, p, 7)),
    path('M2.5 6.5L18.5 6.5'),
    path('M12 8L7.8 12L10.5 12L9.5 14.8L14 11L11.2 11Z'),
    path('M5 16.5L5 19.5M9 16.5L9 19.5M13 16.5L13 19.5'),
    path('M18.5 9.5C21 9.5 20.5 12.5 20.5 15.5'),
    rect(18, 15.5, 3.5, 6, R(1.5, p, 1.75)),
  ],
  'wall-heater': (p) => [
    rect(3, 11, 18, 10, R(2, p, 5)),
    path('M7 14L7 18'),
    path('M10.3 14L10.3 18'),
    path('M13.7 14L13.7 18'),
    path('M17 14L17 18'),
    path('M7.5 8c-1.3-1.3 1.3-3 0-4.5'),
    path('M12 8c-1.3-1.3 1.3-3 0-4.5'),
    path('M16.5 8c-1.3-1.3 1.3-3 0-4.5'),
  ],
  'mini-split': (p) => [
    rect(2.5, 3, 13, 6, R(2, p, 3)),
    path('M5.5 7L12.5 7'),
    rect(9, 13.5, 12.5, 8, R(2, p, 4)),
    round(14, 17.5, 2, p),
    pline(
      [
        [15.5, 5],
        [19, 5],
        [19, 13.5],
      ],
      [0, 1, 0],
      p,
    ),
  ],
  'thermostat-valve': (p) => [
    path('M7.5 12L7.5 5C7.5 1.5 16.5 1.5 16.5 5L16.5 12Z'),
    path('M10.5 7.5L10.5 12'),
    path('M13.5 7.5L13.5 12'),
    rect(8.5, 14.5, 7, 6.5, R(1.5, p, 3.25)),
    path('M12 12L12 14.5'),
    path('M2.5 18L8.5 18'),
    path('M15.5 18L21.5 18'),
  ],
  'bidet-seat': (p) => [
    rect(17, 4, 4.5, 9, R(1.5, p, 2.25)),
    path('M2.5 13L21.06 13'),
    path('M4 13C4 16 6.5 17.5 9 17.5L8.5 21.5L16.5 21.5L16 13'),
    path('M10.5 10L10.5 3.5'),
    path('M7.8 10L6 5.5'),
    path('M13.2 10L15 5.5'),
  ],
  'hand-dryer': (p) => [
    rect(6.5, 2.5, 14, 8.5, R(3.5, p, 4.25)),
    path('M11.5 8L15.5 8'),
    path('M10 13L9 15.5'),
    path('M13.5 13L13.5 15.5'),
    path('M17 13L18 15.5'),
    path('M4 19C6.5 17.5 9 17.8 12 17.8L19 17.8C21 17.8 21 20.6 19 20.6L12 20.6C9 20.6 6.5 21.4 4 21'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'spin-dryer': P(4, ['rattle'], rattle([0, 1, 2], [11, 21.5], 0.8)),
  'garment-steamer': P(
    5,
    ['lift'],
    ...stagger([3], { x: -1.2, y: 0 }),
    on([1, 2], [18.8, 21.5], pulse(1, { y: -1.5 })),
  ),
  'steam-press': P(7, ['press'], swing(3, [19.5, 11], -10)),
  'clothes-airer': P(6, ['swing'], swing(3, [4, 5], 8), swing(4, [20, 5], -8)),
  'electric-blanket': P(6, ['flicker'], flicker(2, [10.9, 11.4])),
  'wall-heater': P(8, ['lift'], ...stagger([5, 6, 7], { x: 0, y: -1 })),
  'mini-split': P(5, ['rattle'], rattle([2, 3], [15.25, 21.5], 0.8)),
  'thermostat-valve': P(
    7,
    ['swing'],
    on([1, 2], [12, 9], wave(1, { n: 2, x: 1.5 })),
    on(0, [12, 12], pulse(1, { t: 0.5, w: 0.5, s: 0.06 })),
  ),
  'bidet-seat': P(6, ['pop'], pop([3, 4, 5], [10.5, 11], 0.12)),
  'hand-dryer': P(6, ['lift'], ...stagger([2, 3, 4], { x: 0, y: 1 })),
}
