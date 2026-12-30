// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, flicker, on, P, type PoseSpec, pop, rattle, swing, wave } from '../../poses/dsl.ts'
import { path, pline, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'prismatic-cell': 'energy',
  'battery-module': 'energy',
  'lead-acid-cell': 'energy',
  'battery-tester': 'energy',
  'ups-unit': 'energy',
  'diesel-genset': 'energy',
  'inverter-welder': 'energy',
  'jump-starter': 'energy',
  'power-inverter': 'energy',
  'battery-holder': 'energy',
}

export const recipes: Record<string, Recipe> = {
  'prismatic-cell': (p) => [
    rect(3.5, 8, 12, 13, R(1.5, p, 6)),
    pline(
      [
        [3.94, 8.44],
        [8.5, 3.5],
        [20.5, 3.5],
        [15.06, 8.44],
      ],
      [0, 0.5, 0.5, 0],
      p,
    ),
    pline(
      [
        [20.5, 3.82],
        [20.5, 16],
        [15.06, 20.56],
      ],
      [0, 0.5, 0],
      p,
    ),
    path('M8 6L10 6M14 5.5L16 5.5'),
    path('M7.5 14.5L11.5 14.5M9.5 12.5L9.5 16.5'),
  ],
  'battery-module': (p) => [
    rect(2.5, 7.5, 19, 13, R(1.5, p, 6.5)),
    path('M8.8 7.5L8.8 20.5'),
    path('M15.2 7.5L15.2 20.5'),
    path('M5.65 7.5v-3M12 7.5v-3M18.35 7.5v-3'),
    path('M5.65 4.5L18.35 4.5'),
  ],
  'lead-acid-cell': (p) => [
    rect(4.5, 6, 15, 15.5, R(2, p, 7.5)),
    path('M8 6V3h2v3M14 6V3h2v3'),
    path('M4.5 10L19.5 10'),
    path('M8.5 10v8M12 13v8.5M15.5 10v8'),
  ],
  'battery-tester': (p) => [
    rect(4.5, 2.5, 15, 12.5, R(2, p, 6.25)),
    path('M8 10.5c0-5.3 8-5.3 8 0'),
    path('M12 11L14.59 7.39'),
    path('M8.5 15v2c0 1-3 1-3 2.5'),
    path('M15.5 15v2c0 1 3 1 3 2.5'),
    path('M3.5 21.5l2-2 2 2M16.5 21.5l2-2 2 2'),
  ],
  'ups-unit': (p) => [
    rect(6, 2.5, 12, 19, R(2, p, 6)),
    rect(9, 5.5, 6, 4, R(1, p, 2)),
    round(12, 13, 1.5, p),
    path('M9 17h6M9 19h6'),
    path('M2.5 8.5v5M21.5 8.5v5'),
  ],
  'diesel-genset': (p) => [
    rect(2.5, 7, 19, 12, R(2, p, 6)),
    round(8, 13, 3.5, p),
    rect(14, 10, 4.5, 4, R(1, p, 2)),
    pline(
      [
        [15, 7],
        [15, 3.5],
        [19, 3.5],
      ],
      [0, 1, 0],
      p,
    ),
    path('M5.5 19v2.5M18.5 19v2.5'),
    path('M8.5 11l-1.5 2h2l-1.5 2'),
  ],
  'inverter-welder': (p) => [
    rect(2.5, 8.5, 11.5, 12, R(2, p, 5.75)),
    path('M5 8.5v-2a1.5 1.5 0 0 1 1.5-1.5H10a1.5 1.5 0 0 1 1.5 1.5v2'),
    round(8.5, 13, 2, p),
    path('M14 17.5C17 17.5 16.5 13.5 17.88 11.42'),
    path('M17.5 12.39L19.5 9'),
    path('M19 4v2.5M21.5 6.5l-1 1M16 5.5l1.5 2'),
  ],
  'jump-starter': (p) => [
    rect(6, 2.5, 12, 10, R(2, p, 5)),
    path('M13 4.5L10.5 8h3L11 10.5'),
    path('M9 12.5v2c0 1.5-3.5 1-3.5 3'),
    path('M15 12.5v2c0 1.5 3.5 1 3.5 3'),
    path('M3.5 21.5l1-4h2l1 4'),
    path('M16.5 21.5l1-4h2l1 4'),
  ],
  'power-inverter': (p) => [
    rect(3, 3, 18, 18, R(2, p, 9)),
    path('M3.59 20.41L20.41 3.59'),
    path('M6 7L11 7'),
    path('M6 10L11 10'),
    path('M12.5 16.5c1-2.2 2.2-2.2 3 0s2 2.2 3 0'),
  ],
  'battery-holder': (p) => [
    pline(
      [
        [4.5, 5.5],
        [4.5, 18.5],
        [19.5, 18.5],
        [19.5, 5.5],
      ],
      [0, 2, 2, 0],
      p,
    ),
    pline(
      [
        [4.5, 11.5],
        [6.5, 9],
        [8.5, 14],
        [10.5, 9],
        [12.5, 11.5],
      ],
      [0, 0.5, 0.5, 0.5, 0],
      p,
    ),
    path('M19.5 11.5L17 11.5'),
    path('M2.5 9h2M2.5 14h2M19.5 9h2M19.5 14h2'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'prismatic-cell': P(5, ['pop'], pop(4, [9.5, 14.5], 0.12)),
  'battery-module': P(5, ['pop'], pop([3, 4], [12, 7.5], 0.12)),
  'lead-acid-cell': P(4, ['flow'], on(2, [12, 10], wave(1, { n: 2, y: 0.8 }))),
  'battery-tester': P(6, ['swing'], swing(2, [12, 11], 25)),
  'ups-unit': P(5, ['pop'], pop(2, [12, 13], 0.15)),
  'diesel-genset': P(6, ['rattle'], rattle(ALL, [12, 21.5], 0.8)),
  'inverter-welder': P(6, ['flicker'], flicker(5, [20, 8.5])),
  'jump-starter': P(6, ['pop'], pop(1, [12, 7.5], 0.15)),
  'power-inverter': P(5, ['flow'], on(4, [15.5, 16.5], wave(1, { n: 2, x: 0.8 }))),
  'battery-holder': P(4, ['rattle'], rattle(1, [4.5, 11.31], 0.8)),
}
