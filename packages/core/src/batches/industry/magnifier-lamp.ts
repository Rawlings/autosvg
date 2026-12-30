// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, flicker, lift, on, P, type PoseSpec, pop, press, pulse } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'magnifier-lamp': 'industry',
  'tweezer-probe': 'industry',
  'bare-pcb': 'industry',
  'smd-resistor': 'industry',
  'chip-socket': 'industry',
  'pin-header': 'industry',
  'dip-switch': 'industry',
  'ic-extractor': 'industry',
  'pcb-vise': 'industry',
}

export const recipes: Record<string, Recipe> = {
  'magnifier-lamp': (p) => [
    rect(2.5, 18, 9, 2.5, R(1, p, 1.25)),
    pline(
      [
        [6, 18],
        [3, 3.5],
        [10.32, 4.72],
      ],
      [0, 1, 0],
      p,
    ),
    path('M8.5 7.5C8.5 5.3 11.4 3.5 15 3.5S21.5 5.3 21.5 7.5S18.6 11.5 15 11.5S8.5 9.7 8.5 7.5Z'),
    path('M11.5 7.5C11.5 6.7 13.1 6 15 6S18.5 6.7 18.5 7.5S16.9 9 15 9S11.5 8.3 11.5 7.5Z'),
    path('M11 14L10 16.5M15 14.5L15 17.5M19 14L20 16.5'),
  ],
  'tweezer-probe': (p) => [
    rect(8, 5, 5, 4, R(1.5, p, 2)),
    pline(
      [
        [8.67, 8.75],
        [4.5, 14],
        [7.5, 19],
      ],
      [0, 2, 0],
      p,
    ),
    pline(
      [
        [12.33, 8.75],
        [16.5, 14],
        [13.5, 19],
      ],
      [0, 2, 0],
      p,
    ),
    rect(7.5, 17, 6, 4.5, R(0.5, p, 2.25)),
    path('M9.5 17L9.5 21.5M11.5 17L11.5 21.5'),
    path('M10.5 5C10.5 1.5 15.5 1 19 4'),
  ],
  'bare-pcb': (p) => [
    rect(2.5, 4, 19, 16, R(2.5, p, 8)),
    round(7.5, 9, 1.5, p),
    round(16.5, 15, 1.5, p),
    path('M9 9L12.5 9L16.5 13.5'),
    path('M6 15.5L13 15.5'),
    path('M15 8.5L18 8.5'),
  ],
  'smd-resistor': (p) => [
    rect(2.5, 7, 19, 10, R(1.5, p, 5)),
    path('M6.5 7L6.5 17'),
    path('M17.5 7L17.5 17'),
    path('M9 12L10 10L12 14L14 10L15 12'),
  ],
  'chip-socket': (p) => [
    rect(2.5, 2.5, 19, 19, R(2.5, p, 9.5)),
    poly(
      [
        [9, 11],
        [11, 9],
        [15, 9],
        [15, 15],
        [9, 15],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M5 10L6.5 10'),
    path('M5 14L6.5 14'),
    path('M17.5 10L19 10'),
    path('M17.5 14L19 14'),
  ],
  'pin-header': (p) => [
    rect(2.5, 10.5, 19, 5.5, R(1, p, 2.75)),
    path('M5.5 10.5L5.5 3.5'),
    path('M10 10.5L10 3.5'),
    path('M14 10.5L14 3.5'),
    path('M18.5 10.5L18.5 3.5'),
    path('M5.5 16L5.5 20.5M10 16L10 20.5M14 16L14 20.5M18.5 16L18.5 20.5'),
  ],
  'dip-switch': (p) => [
    rect(2.5, 4, 19, 16, R(2.5, p, 8)),
    rect(5.5, 7, 3, 10, R(1, p, 1.5)),
    rect(10.5, 7, 3, 10, R(1, p, 1.5)),
    rect(15.5, 7, 3, 10, R(1, p, 1.5)),
    path('M5.5 10.5L8.5 10.5M10.5 13.5L13.5 13.5M15.5 10.5L18.5 10.5'),
  ],
  'ic-extractor': (p) => [
    path('M7.5 21L3.5 21L3.5 10C3.5 -0.5 20.5 -0.5 20.5 10L20.5 21L16.5 21'),
    rect(8.5, 13.5, 7, 5.5, R(0.5, p, 2.75)),
    path('M6.5 15L8.5 15M6.5 17.5L8.5 17.5M15.5 15L17.5 15M15.5 17.5L17.5 17.5'),
  ],
  'pcb-vise': (p) => [
    rect(2.5, 4, 3, 14.5, R(1, p, 1.5)),
    rect(15.5, 4, 3, 14.5, R(1, p, 1.5)),
    rect(5.5, 5.5, 10, 8.5, R(0.5, p, 4.25)),
    path('M8 11.5L9.5 11.5L11.5 8L13 8'),
    path('M2.79 18.5L19.5 18.5'),
    rect(19.5, 16.5, 2, 4, R(0.5, p, 1)),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'magnifier-lamp': P(5, ['flicker'], flicker(4, [15, 14])),
  'tweezer-probe': P(
    6,
    ['press'],
    on(1, [8.5, 9], pulse(1, { t: 0, w: 0.6, r: -4 })),
    on(2, [12.5, 9], pulse(1, { t: 0, w: 0.6, r: 4 })),
  ),
  'bare-pcb': P(6, ['flicker'], flicker([1, 2], [12, 12])),
  'smd-resistor': P(4, ['pop'], pop(ALL, [12, 12], 0.1)),
  'chip-socket': P(6, ['press'], press(1, [12, 12], 1)),
  'pin-header': P(
    6,
    ['lift'],
    on([0, 1, 2, 3, 4, 5], pulse(1, { t: 0, w: 0.6, y: 1 })),
    on([1, 2, 3, 4], pulse(1, { t: 0.2, w: 0.6, y: -0.8 })),
  ),
  'dip-switch': P(5, ['press'], press(4, [12, 12], 1)),
  'ic-extractor': P(3, ['lift'], lift(ALL, [12, 11.56], -1.2)),
  'pcb-vise': P(
    6,
    ['press'],
    on(1, [15.5, 11], pulse(1, { t: 0, w: 0.6, x: 0.8 })),
    on([4, 5], [19.5, 18.5], pulse(1, { t: 0.2, w: 0.6, x: 0.8 })),
  ),
}
