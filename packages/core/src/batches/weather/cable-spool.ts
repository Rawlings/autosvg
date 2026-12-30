// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, flicker, lift, P, type PoseSpec, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'cable-spool': 'weather',
  'battery-bank': 'weather',
  'led-bulb': 'weather',
  'tube-light': 'weather',
  'heat-pump': 'weather',
  'water-tank': 'weather',
  'recycle-symbol': 'weather',
  'recycling-bin': 'weather',
}

export const recipes: Record<string, Recipe> = {
  'cable-spool': (p) => [
    rect(3.5, 3.5, 3.5, 17, R(1.5, p, 1.75)),
    rect(17, 3.5, 3.5, 17, R(1.5, p, 1.75)),
    rect(7, 7, 10, 10, R(1, p, 5)),
    path('M10.5 7L10.5 17'),
    path('M14 7L14 17'),
  ],
  'battery-bank': (p) => [
    rect(5.5, 2.5, 13, 19, R(3, p, 6.5)),
    path('M10 5.5L14 5.5'),
    path('M13 8.5L9.5 12.5L14.5 12.5L11 16'),
    dot(9, 18.5),
    dot(12, 18.5),
    dot(15, 18.5),
  ],
  'led-bulb': (p) => [
    path('M7 9A5 5 0 0 1 17 9C17 10 17 10.5 16.5 11.5L15 15L9 15L7.5 11.5C7 10.5 7 10 7 9Z'),
    pline(
      [
        [9, 15],
        [9, 17.5],
        [15, 17.5],
        [15, 15],
      ],
      [0, 1, 1, 0],
      p,
    ),
    path('M10.5 20L13.5 20'),
    path('M7.04 10L16.96 10'),
  ],
  'tube-light': (p) => [
    rect(4.5, 9.5, 15, 5, R(1, p, 2.5)),
    path('M2.5 12L4.5 12'),
    path('M19.5 12L21.5 12'),
    path('M7 6.5L6 4.5M12 6.5L12 4M17 6.5L18 4.5'),
    path('M7 17.5L6 19.5M12 17.5L12 20M17 17.5L18 19.5'),
  ],
  'heat-pump': (p) => [
    rect(2.5, 4, 19, 14, R(2, p, 7)),
    round(9.5, 11, 4.5, p),
    path('M9.5 11C9.5 9 10.5 8 12.68 7.82M9.5 11C11.2 12 11.5 13.5 10.74 15.33M9.5 11C7.8 12 6.5 11.5 5.17 9.76'),
    path('M17.5 8L17.5 14'),
    path('M6 18L6 20'),
    path('M18 18L18 20'),
  ],
  'water-tank': (p) => [
    poly(
      [
        [5, 7.5],
        [12, 2.5],
        [19, 7.5],
      ],
      [1, 1, 1],
      p,
    ),
    rect(6, 7.5, 12, 6.5, R(1, p, 3.25)),
    path('M7.5 14L5 21.5'),
    path('M16.5 14L19 21.5'),
    path('M6.7 16.5L18.29 19.37M17.3 16.5L5.71 19.37'),
    path('M12 14L12 21.5'),
  ],
  'recycle-symbol': (p) => [
    path('M7.5 8.5L10.5 3.5C11.2 2.5 12.8 2.5 13.5 3.5L15.62 7.18'),
    pline(
      [
        [13.2, 7],
        [15.8, 7.5],
        [16.5, 4.9],
      ],
      [0, 1, 0],
      p,
    ),
    path('M18 11L20.5 15.5C21.2 16.7 20.3 18.5 18.8 18.5L14.71 18.5'),
    pline(
      [
        [16.3, 16.5],
        [14.3, 18.5],
        [16.3, 20.5],
      ],
      [0, 1, 0],
      p,
    ),
    path('M9.5 18.5L5.2 18.5C3.7 18.5 2.8 16.7 3.5 15.5L5.88 11.18'),
    pline(
      [
        [3.5, 11.5],
        [6, 10.8],
        [6.8, 13.4],
      ],
      [0, 1, 0],
      p,
    ),
  ],
  'recycling-bin': (p) => [
    poly(
      [
        [5, 6],
        [19, 6],
        [17.5, 21],
        [6.5, 21],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M3 6L21 6'),
    pline(
      [
        [9, 6],
        [9, 3],
        [15, 3],
        [15, 6],
      ],
      [0, 1, 1, 0],
      p,
    ),
    path('M9 13A3 3 0 0 1 14.27 11.2M15 14A3 3 0 0 1 9.73 15.8'),
    pline(
      [
        [14.8, 9.5],
        [14.5, 11.5],
        [12.5, 11.3],
      ],
      [0, 1, 0],
      p,
    ),
    pline(
      [
        [9.2, 17.5],
        [9.5, 15.5],
        [11.5, 15.7],
      ],
      [0, 1, 0],
      p,
    ),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'cable-spool': P(5, ['swing'], swing(ALL, [12, 12], 8)),
  'battery-bank': P(6, ['lift'], lift(ALL, [12, 21.5], 1)),
  'led-bulb': P(4, ['flicker'], flicker(0, [12, 15])),
  'tube-light': P(5, ['flicker'], flicker([3, 4], [12, 12])),
  'heat-pump': P(6, ['swing'], swing(2, [9.5, 11], 45)),
  'water-tank': P(6, ['lift'], lift(ALL, [12, 21.5], 1)),
  'recycle-symbol': P(6, ['swing'], swing(ALL, [12, 11.63], 30)),
  'recycling-bin': P(6, ['rattle'], rattle(ALL, [12, 21], 0.8)),
}
