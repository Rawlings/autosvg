// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, press, rattle, swing } from '../../poses/dsl.ts'
import { path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'delivery-robot': 'industry',
  'agv-cart': 'industry',
  'pick-and-place-head': 'industry',
  'cnc-router': 'industry',
  'extruder-nozzle': 'industry',
  'resin-printer': 'industry',
  'vacuum-former': 'industry',
  'hydraulic-pump': 'industry',
  'gearbox-housing': 'industry',
  'roller-chain': 'industry',
}

export const recipes: Record<string, Recipe> = {
  'delivery-robot': (p) => [
    rect(3.5, 8.5, 17, 8.5, R(3, p, 4.25)),
    round(7.5, 18.5, 2.5, p),
    round(16.5, 18.5, 2.5, p),
    path('M17 8.5L17 3.31'),
    poly(
      [
        [17, 3],
        [21, 4.5],
        [17, 6],
      ],
      [0.5, 0.5, 0.5],
      p,
    ),
    path('M6.5 12L13.5 12'),
  ],
  'agv-cart': (p) => [
    rect(2.5, 13, 19, 4.5, R(2, p, 2.25)),
    rect(5.5, 4, 13, 9, R(1.5, p, 4.5)),
    path('M12 4L12 7.5'),
    round(6.5, 19, 1.5, p),
    round(17.5, 19, 1.5, p),
  ],
  'pick-and-place-head': (p) => [
    path('M2.5 3.5L21.5 3.5'),
    rect(8, 3.5, 8, 7, R(1.5, p, 3.5)),
    path('M12 10.5L12 14.5'),
    path('M9.5 16.5L10.5 14.5L13.5 14.5L14.5 16.5'),
    rect(7.5, 18, 9, 3, R(1, p, 1.5)),
  ],
  'cnc-router': (p) => [
    rect(9, 2.5, 6, 9, R(1.5, p, 3)),
    path('M12 11.5L12 16'),
    path('M10.5 14L13.5 14'),
    rect(3, 16, 18, 3.5, R(1, p, 1.75)),
    path('M5 19.5L5 21.5'),
    path('M19 19.5L19 21.5'),
  ],
  'extruder-nozzle': (p) => [
    rect(9, 2.5, 6, 4, R(1, p, 2)),
    rect(6.5, 6.5, 11, 6, R(1.5, p, 3)),
    poly(
      [
        [8.5, 12.5],
        [15.5, 12.5],
        [13, 17],
        [11, 17],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M12 17L12 20.5'),
    path('M7 20.5L17 20.5'),
  ],
  'resin-printer': (p) => [
    path('M6 13L6 5.5C6 4 7 3 8.5 3L15.5 3C17 3 18 4 18 5.5L18 13'),
    rect(4, 13, 16, 8, R(2, p, 4)),
    path('M12 3L12 7'),
    rect(9, 7, 6, 3, R(0.5, p, 1.5)),
    round(12, 17, 1.5, p),
  ],
  'vacuum-former': () => [
    path('M2.5 12L7 12C7 5 8 3.5 12 3.5S17 5 17 12L21.5 12'),
    path('M3 15.5L21 15.5'),
    path('M8 17.5L8 21M6.5 19.5L8 21L9.5 19.5'),
    path('M16 17.5L16 21M14.5 19.5L16 21L17.5 19.5'),
  ],
  'hydraulic-pump': (p) => [
    rect(6, 5, 12, 11, R(3, p, 5.5)),
    path('M2.5 8L2.5 13M2.5 10.5L6 10.5M21.5 8L21.5 13M18 10.5L21.5 10.5'),
    path(
      'M12 7.5C13.6 9.3 14.4 10.5 14.4 11.5C14.4 12.9 13.3 13.9 12 13.9S9.6 12.9 9.6 11.5C9.6 10.5 10.4 9.3 12 7.5Z',
    ),
    path('M8.5 16L7.5 19L16.5 19L15.5 16'),
  ],
  'gearbox-housing': (p) => [
    rect(5, 4, 14, 16, R(3, p, 7)),
    round(12, 12, 3, p),
    path(
      'M12 9L12 7M12 15L12 17M9 12L7 12M15 12L17 12M9.9 9.9L8.5 8.5M14.1 9.9L15.5 8.5M9.9 14.1L8.5 15.5M14.1 14.1L15.5 15.5',
    ),
    path('M2.5 12L5 12M19 12L21.5 12'),
  ],
  'roller-chain': (p) => [
    path(
      'M6.5 8C9.5 8 9.8 10 12 10S14.5 8 17.5 8C19.7 8 21.5 9.8 21.5 12S19.7 16 17.5 16C14.5 16 14.2 14 12 14S9.5 16 6.5 16C4.3 16 2.5 14.2 2.5 12S4.3 8 6.5 8Z',
    ),
    round(6.5, 12, 1.5, p),
    round(17.5, 12, 1.5, p),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'delivery-robot': P(6, ['rattle'], rattle(ALL, [12, 21], 1)),
  'agv-cart': P(5, ['rattle'], rattle(ALL, [12, 20.5], 1)),
  'pick-and-place-head': P(5, ['press'], press([1, 2, 3], [12, 10], 1)),
  'cnc-router': P(6, ['rattle'], rattle([0, 1, 2], [12, 9.25], 1)),
  'extruder-nozzle': P(5, ['press'], press([0, 1, 2], [12, 9.75], 1)),
  'resin-printer': P(5, ['lift'], lift([2, 3], [12, 6.5], 1.5)),
  'vacuum-former': P(4, ['press'], press(0, [12, 7.75], 1)),
  'hydraulic-pump': P(4, ['rattle'], rattle(ALL, [12, 12], 0.8)),
  'gearbox-housing': P(4, ['swing'], swing([1, 2], [12, 12], 45)),
  'roller-chain': P(3, ['rattle'], rattle(ALL, [12, 12], 1)),
}
