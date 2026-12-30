// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, flicker, lift, on, P, type PoseSpec, press, pulse, stagger, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'specimen-bag': 'medical',
  'biohazard-bin': 'medical',
  'glove-dispenser': 'medical',
  'sanitizer-dispenser': 'medical',
  'medical-chart': 'medical',
  'fob-watch': 'medical',
  'infusion-bag': 'medical',
  'ear-thermometer': 'medical',
  'forehead-thermometer': 'medical',
  penlight: 'medical',
}

export const recipes: Record<string, Recipe> = {
  'specimen-bag': (p) => [
    rect(4.5, 3, 15, 18, R(2, p, 7.5)),
    path('M4.5 7L19.5 7'),
    path('M10 10.5V16C10 17.2 10.9 18 12 18S14 17.2 14 16V10.5'),
    path('M8.5 10.5L15.5 10.5'),
  ],
  'biohazard-bin': (p) => [
    path('M3 3L21 3'),
    poly(
      [
        [4, 3],
        [20, 3],
        [19, 20.5],
        [5, 20.5],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M13.6 6.8A3 3 0 1 1 10.4 6.8'),
    path('M6.3 14.2A3 3 0 1 1 7.9 17'),
    path('M16.1 17A3 3 0 1 1 17.7 14.2'),
  ],
  'glove-dispenser': (p) => [
    rect(3, 12, 18, 9, R(2, p, 4.5)),
    rect(7.5, 15, 9, 3, R(1.5, p, 1.5)),
    path(
      'M9.5 12V9.5L7 7C6 5.8 7.5 4.3 8.7 5.3L10 6.5V4C10 2.8 12 2.8 12 4V3.8C12 2.3 14.2 2.3 14.2 3.8V4.8C14.2 3.5 16.5 3.5 16.5 5V12',
    ),
  ],
  'sanitizer-dispenser': (p) => [
    rect(6, 2.5, 12, 12.5, R(3, p, 6)),
    path('M12 5.5C13.5 7.5 14.5 8.8 14.5 10C14.5 11.4 13.4 12.3 12 12.3S9.5 11.4 9.5 10C9.5 8.8 10.5 7.5 12 5.5z'),
    pline(
      [
        [9.5, 15],
        [9.5, 17.5],
        [14.5, 17.5],
        [14.5, 15],
      ],
      [0, 1, 1, 0],
      p,
    ),
    dot(12, 21),
  ],
  'medical-chart': (p) => [
    rect(5, 4.5, 14, 17, R(2, p, 7)),
    rect(9, 2.5, 6, 4, R(1, p, 2)),
    path('M12 9.5L12 13.5'),
    path('M10 11.5L14 11.5'),
    path('M7.5 17.5L9.5 17.5L11 15.5L13 19L14.5 17.5L16.5 17.5'),
  ],
  'fob-watch': (p) => [
    rect(8.5, 2.5, 7, 3, R(1, p, 1.5)),
    path('M10.5 5.5L10.5 8.69'),
    path('M13.5 5.5L13.5 8.69'),
    round(12, 15, 6.5, p),
    pline(
      [
        [12, 11.5],
        [12, 15],
        [14.5, 16.5],
      ],
      [0, 1, 0],
      p,
    ),
  ],
  'infusion-bag': () => [
    path(
      'M5.5 4.5C5.5 3.4 6.4 2.5 7.5 2.5L14.5 2.5C15.6 2.5 16.5 3.4 16.5 4.5L16.5 13C16.5 15 14 16.5 11 16.5S5.5 15 5.5 13Z',
    ),
    path('M9 5.5L13 5.5'),
    path('M5.5 10L16.5 10'),
    path('M13 13L16.5 13'),
    path('M11 16.5L11 18C11 20.5 13 21.5 15 21.5L18.5 21.5'),
  ],
  'ear-thermometer': (p) => [
    path('M10.5 21.5L10 11.5C10 9.5 8.5 8.5 7 8L5 5L8 3L10.5 4.5C14 2.5 19.6 4.6 19 8.5L17 21.5Z'),
    path('M7 8L10.5 4.5'),
    rect(12, 8.5, 4, 4.5, R(1, p, 2)),
    dot(13.5, 17),
  ],
  'forehead-thermometer': () => [
    path(
      'M7 4.5L18.5 4.5C20.2 4.5 21.5 5.8 21.5 7.5L21.5 10C21.5 10.6 21.1 11 20.5 11L18.5 11L20 19.5L15 19.5L13.5 11.5L7 11.5Z',
    ),
    path('M11 8L16.5 8'),
    path('M3 6.5L4.5 7'),
    path('M3 10L4.5 9.5'),
    path('M11 11.5L11.5 14'),
  ],
  penlight: (p) => [
    poly(
      [
        [13.54, 7.64],
        [16.36, 10.46],
        [6.46, 20.36],
        [3.64, 17.54],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M11.41 9.76L14.24 12.59'),
    path('M15.5 6.5L15.5 4'),
    path('M17.5 7L19.5 5'),
    path('M17.5 9L20 9'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'specimen-bag': P(4, ['swing'], swing(ALL, [12, 3], 5)),
  'biohazard-bin': P(5, ['press'], press(0, [12, 3], 1)),
  'glove-dispenser': P(3, ['lift'], lift(2, [11.59, 12], 0.8)),
  'sanitizer-dispenser': P(
    4,
    ['drip'],
    on(2, [12, 16.25], pulse(1, { t: 0, w: 0.5, y: 1 })),
    on(3, [12, 21], pulse(1, { t: 0.3, w: 0.6, y: 1 })),
  ),
  'medical-chart': P(5, ['stagger'], ...stagger([2, 3, 4], { x: 0, y: 1 })),
  'fob-watch': P(5, ['swing'], swing([1, 2, 3, 4], [12, 5.5], 6)),
  'infusion-bag': P(5, ['swing'], swing(ALL, [12, 2.5], 5)),
  'ear-thermometer': P(4, ['press'], press(ALL, [12.02, 12.25], 1)),
  'forehead-thermometer': P(5, ['flicker'], flicker([2, 3], [4.5, 8.25])),
  penlight: P(5, ['flicker'], flicker([2, 3, 4], [15.5, 9])),
}
