// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import {
  ALL,
  lift,
  on,
  P,
  type PoseSpec,
  pop,
  press,
  ramp,
  rattle,
  stagger,
  swing,
  withStates,
} from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  microprocessor: 'computing',
  'push-switch': 'computing',
  'slide-switch': 'computing',
  'reed-switch': 'computing',
  'relay-module': 'computing',
  'inductor-coil': 'computing',
  'ferrite-bead': 'computing',
  'variable-resistor': 'computing',
  'potentiometer-knob': 'computing',
  'trimmer-screw': 'computing',
  photoresistor: 'computing',
  thermistor: 'computing',
  'zener-diode': 'computing',
  'bridge-rectifier': 'computing',
  'voltage-regulator': 'computing',
}

export const recipes: Record<string, Recipe> = {
  microprocessor: (p) => [
    rect(6, 6, 12, 12, R(2, p, 6)),
    rect(9.5, 9.5, 5, 5, R(1, p, 2.5)),
    path('M9.5 3v3M14.5 3v3M9.5 18v3M14.5 18v3'),
    path('M3 9.5h3M3 14.5h3M18 9.5h3M18 14.5h3'),
  ],
  'push-switch': (p) => [
    path('M3 17h4M17 17h4'),
    round(8.5, 17, 1.5, p),
    round(15.5, 17, 1.5, p),
    path('M6.5 11h11M12 11V5.5M8.5 5.5h7'),
  ],
  'slide-switch': (p) => [
    rect(4.5, 4, 5, 7.5, R(1, p, 2.5)),
    rect(2.5, 11.5, 19, 5, R(1.5, p, 2.5)),
    path('M12.5 7L20 7M14 5.5L12.5 7L14 8.5M18.5 5.5L20 7L18.5 8.5'),
    path('M7 16.5L7 20M12 16.5L12 20M17 16.5L17 20'),
  ],
  'reed-switch': (p) => [
    rect(4.5, 6.5, 15, 11, R(5.5, p, 5.5)),
    path('M2.5 12H6M18 12h3.5'),
    pline(
      [
        [6, 12],
        [8, 10.25],
        [14.5, 10.25],
      ],
      [0, 1, 0],
      p,
    ),
    pline(
      [
        [18, 12],
        [16, 13.75],
        [9.5, 13.75],
      ],
      [0, 1, 0],
      p,
    ),
  ],
  'relay-module': (p) => [
    rect(4.5, 9, 7, 6, R(1, p, 3)),
    path('M8 9L8 4M8 15L8 20'),
    path('M19.5 20L19.5 15.5M19.5 4L19.5 8.5'),
    path('M19.5 15.5L15.5 8.5'),
    path('M11.5 12L13 12M14.5 12L16 12'),
  ],
  'inductor-coil': () => [path('M2.5 14.5H5c0-6.5 4.67-6.5 4.67 0 0-6.5 4.66-6.5 4.66 0 0-6.5 4.67-6.5 4.67 0h2.5')],
  'ferrite-bead': (p) => [
    path('M7.5 5h9c1.65 0 3 3.1 3 7s-1.35 7-3 7h-9'),
    path('M7.5 5c-1.65 0-3 3.1-3 7s1.35 7 3 7 3-3.1 3-7-1.35-7-3-7z'),
    path('M2.5 12h5M19.5 12h2'),
    path('M10.5 12h9'),
    rect(13.5, 10, 3, 4, R(0.5, p, 1.5)),
  ],
  'variable-resistor': (p) => [
    rect(6.5, 9, 11, 6, R(1, p, 3)),
    path('M2.5 12L6.5 12'),
    path('M17.5 12L21.5 12'),
    path('M5 20L18.35 4.65'),
    pline(
      [
        [14.5, 4.5],
        [18.5, 4.5],
        [18.5, 8.5],
      ],
      [0, 0.5, 0],
      p,
    ),
  ],
  'potentiometer-knob': (p) => [
    round(12, 10, 7.5, p),
    round(12, 10, 3, p),
    path('M9.9 12.1L14.1 7.9'),
    path('M8.5 16.6v4.9M12 17.5v4M15.5 16.6v4.9'),
  ],
  'trimmer-screw': (p) => [
    rect(4, 3.5, 16, 14, R(2, p, 7)),
    round(12, 10.5, 4.5, p),
    path('M8.82 13.68L15.18 7.32'),
    path('M8 17.5L8 21'),
    path('M16 17.5L16 21'),
  ],
  photoresistor: (p) => [
    rect(14, 6.5, 6, 11, R(1, p, 3)),
    path('M17 2.5L17 6.5M17 17.5L17 21.5'),
    path('M4 4.5L10 10'),
    path('M10 6.5L10 10L6.5 10.5'),
    path('M4 12L10 17.5'),
    path('M10 14L10 17.5L6.5 18'),
  ],
  thermistor: (p) => [
    rect(10.5, 6.5, 6, 11, R(1, p, 3)),
    path('M13.5 2.5L13.5 6.5M13.5 17.5L13.5 21.5'),
    pline(
      [
        [4.5, 19],
        [8.5, 19],
        [19.5, 4.5],
      ],
      [0, 1, 0],
      p,
    ),
  ],
  'zener-diode': (p) => [
    poly(
      [
        [7.5, 6.5],
        [16, 12],
        [7.5, 17.5],
      ],
      [1, 1, 1],
      p,
    ),
    pline(
      [
        [18.5, 5],
        [16, 6.5],
        [16, 17.5],
        [13.5, 19],
      ],
      [0, 0.5, 0.5, 0],
      p,
    ),
    path('M2.5 12L7.5 12'),
    path('M16 12L21.5 12'),
  ],
  'bridge-rectifier': (p) => [
    poly(
      [
        [12, 2.5],
        [21.5, 12],
        [12, 21.5],
        [2.5, 12],
      ],
      [1, 1, 1, 1],
      p,
    ),
    poly(
      [
        [9, 8.75],
        [14.5, 12],
        [9, 15.25],
      ],
      [0.5, 0.5, 0.5],
      p,
    ),
    path('M14.5 8.75L14.5 15.25'),
  ],
  'voltage-regulator': (p) => [
    rect(6.5, 3, 11, 7, R(1, p, 3.5)),
    round(12, 6.5, 1.5, p),
    rect(5.5, 10, 13, 6.5, R(1, p, 3.25)),
    path('M8 16.5L8 21'),
    path('M12 16.5L12 21'),
    path('M16 16.5L16 21'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  microprocessor: P(4, ['pop'], pop(1, [12, 12], 0.14)),
  'push-switch': withStates(P(4, ['press', 'on'], press(3, [12, 11], 1.2), on(3, ramp(2, { x: 0, y: 3 }))), ['on']),
  'slide-switch': withStates(
    P(4, ['rattle', 'on'], rattle(0, [7, 7.75], 1), on(0, ramp(2, { x: 9, y: 0 })), on(2, ramp(2, { a: -1 }))),
    ['on'],
  ),
  'reed-switch': withStates(
    P(
      4,
      ['press', 'closed'],
      swing(2, [6, 12], 5),
      on(2, [6, 12], ramp(2, { r: 10 })),
      on(3, [18, 12], ramp(2, { r: 10 })),
    ),
    ['closed'],
  ),
  'relay-module': withStates(
    P(5, ['swing', 'on'], swing(3, [19.5, 15.5], 10), on(3, [19.5, 15.5], ramp(2, { r: 30 }))),
    ['on'],
  ),
  'inductor-coil': P(1, ['stagger'], lift(0, [12, 12.06], 1)),
  'ferrite-bead': P(5, ['rattle'], rattle(ALL, [12, 12], 0.8)),
  'variable-resistor': P(5, ['swing'], lift([3, 4], [11.75, 12.25], 0.8)),
  'potentiometer-knob': P(4, ['turn'], swing(2, [12, 10], 60)),
  'trimmer-screw': P(5, ['turn'], swing(2, [12, 10.5], 60)),
  photoresistor: P(6, ['stagger'], ...stagger([2, 4], { x: 0.9, y: 0.9 })),
  thermistor: P(3, ['rattle'], lift(2, [12, 11.75], 0.9)),
  'zener-diode': P(4, ['press'], lift(0, [11.33, 12], 0.9)),
  'bridge-rectifier': P(3, ['pop'], pop([1, 2], [12, 12], 0.12)),
  'voltage-regulator': P(6, ['press'], press(ALL, [12, 21], 1)),
}
