// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'wall-box-charger': 'energy',
  'utility-pole-transformer': 'energy',
  'substation-gantry': 'energy',
  'wind-farm': 'energy',
  'hydroelectric-dam': 'energy',
  'geothermal-vent': 'energy',
  'biogas-dome': 'energy',
  'propane-cylinder': 'energy',
  'coal-cart': 'energy',
}

export const recipes: Record<string, Recipe> = {
  'wall-box-charger': (p) => [
    rect(4, 3, 11, 14, R(2.5, p, 5.5)),
    path('M10.5 6.5L8 10.5L11 10.5L9 14'),
    path('M9.5 17L9.5 18C9.5 20 11 21 13 21L15 21C17.5 21 19 19.5 19 17L19 13'),
    rect(17, 8.5, 4, 4.5, R(1, p, 2)),
  ],
  'utility-pole-transformer': (p) => [
    path('M9 2.5L9 21.5'),
    path('M4 5.5L16 5.5'),
    dot(5.5, 3.5),
    dot(12.5, 3.5),
    rect(12.5, 10, 8, 9, R(2, p, 4)),
    path('M16 5.5C16.5 7 16.5 8.5 16.5 10'),
    path('M9 14.5L12.5 14.5'),
  ],
  'substation-gantry': () => [
    path('M2.5 3.5L21.5 3.5'),
    path('M3.5 8L20.5 8M3.5 8L7 3.5L9.5 8L12 3.5L14.5 8L17 3.5L20.5 8'),
    path('M3 21.5L4.5 8L6 21.5M18 21.5L19.5 8L21 21.5'),
    path('M9.5 8L9.5 15M8 11L11 11M8 13.5L11 13.5'),
    path('M14.5 8L14.5 15M13 11L16 11M13 13.5L16 13.5'),
  ],
  'wind-farm': () => [
    path('M8 9L8 2.8M8 9L2.7 12.1M8 9L13.3 12.1'),
    path('M8 9L8 21.5'),
    path('M17.5 14L17.5 9.8M17.5 14L13.9 16.1M17.5 14L21.1 16.1'),
    path('M17.5 14L17.5 21.5'),
  ],
  'hydroelectric-dam': (p) => [
    poly(
      [
        [9, 6],
        [12.5, 6],
        [19, 20.5],
        [9, 20.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M2.5 10C3.6 11.2 4.6 11.2 5.75 10S7.9 8.8 9 10'),
    path('M2.5 15C3.6 16.2 4.6 16.2 5.75 15S7.9 13.8 9 15'),
    poly(
      [
        [19, 2.5],
        [15.5, 8],
        [18, 8],
        [17, 12],
        [21, 6.5],
        [18.5, 6.5],
      ],
      [0.3, 0.3, 0.3, 0.3, 0.3, 0.3],
      p,
    ),
  ],
  'geothermal-vent': () => [
    path('M2.5 20.5L6 20.5L9 14L15 14L18 20.5L21.5 20.5'),
    path('M12 11C10.5 9.5 13.5 8.5 12 6.5S13 3.5 12 2.5'),
    path('M7.5 10C6.5 8.5 8.5 7.5 7.5 6'),
    path('M16.5 10C15.5 8.5 17.5 7.5 16.5 6'),
  ],
  'biogas-dome': (p) => [
    path('M3.05 16.11C3 10 7 5.5 12 5.5S21 10 20.95 16.11'),
    rect(2.5, 16, 19, 4.5, R(1, p, 2.25)),
    path('M9 13C9 10.5 11.5 9 15 9C15 12 13 14 10.5 14C9.5 14 9 13.5 9 13Z'),
    path('M12 5.5L12 3'),
  ],
  'propane-cylinder': (p) => [
    rect(5.5, 8.5, 13, 13, R(4, p, 6.5)),
    path('M8.5 8.62L8.5 4A1 1 0 0 1 9.5 3L14.5 3A1 1 0 0 1 15.5 4L15.5 8.62'),
    path('M12 6L12 8.5'),
    path('M5.5 15L18.5 15'),
  ],
  'coal-cart': (p) => [
    poly(
      [
        [3, 9.5],
        [21, 9.5],
        [18, 16],
        [6, 16],
      ],
      [1, 1, 1, 1],
      p,
    ),
    pline(
      [
        [5, 9.5],
        [7.5, 5.5],
        [10, 7],
        [12.5, 3.5],
        [15, 7],
        [17, 5.5],
        [19, 9.5],
      ],
      [0, 0.5, 0.5, 0.5, 0.5, 0.5, 0],
      p,
    ),
    round(8, 18.5, 2, p),
    round(16, 18.5, 2, p),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'wall-box-charger': P(4, ['pop'], pop(1, [9.5, 10.25], 0.15)),
  'utility-pole-transformer': P(7, ['rattle'], rattle(4, [16.5, 14.5], 0.8)),
  'substation-gantry': P(5, ['swing'], swing(3, [9.5, 8], 8), swing(4, [14.5, 8], 8)),
  'wind-farm': P(4, ['swing'], swing(0, [8, 9], 60), swing(2, [17.5, 14], 60)),
  'hydroelectric-dam': P(4, ['rattle'], rattle([1, 2], [5.75, 12.5], 1)),
  'geothermal-vent': P(4, ['lift'], lift([1, 2, 3], [12, 6.75], 1)),
  'biogas-dome': P(4, ['pop'], pop(2, [12, 11.5], 0.15)),
  'propane-cylinder': P(4, ['rattle'], rattle(ALL, [12, 21.5], 0.8)),
  'coal-cart': P(4, ['rattle'], rattle(ALL, [12, 12.18], 1)),
}
