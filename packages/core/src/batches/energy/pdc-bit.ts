// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, flicker, P, type PoseSpec, press, rattle } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'pdc-bit': 'energy',
  'frac-pump': 'energy',
  'sand-filter': 'energy',
  penstock: 'energy',
  'battery-terminal-clamp': 'energy',
  'bus-bar-link': 'energy',
  'solar-connector': 'energy',
  'load-bank': 'energy',
  'capacitor-bank': 'energy',
}

export const recipes: Record<string, Recipe> = {
  'pdc-bit': (p) => [
    poly(
      [
        [9.5, 2.5],
        [14.5, 2.5],
        [15.5, 7],
        [8.5, 7],
      ],
      [1, 1, 1, 1],
      p,
    ),
    rect(6.5, 7, 11, 4, R(1, p, 2)),
    path(
      'M5 11L19 11L19 16C19 19 18 21 16.5 21S14 19 14 16C14 19 13.2 21.5 12 21.5S10 19 10 16C10 19 9 21 7.5 21S5 19 5 16Z',
    ),
    dot(7.5, 17),
    dot(12, 17.5),
    dot(16.5, 17),
  ],
  'frac-pump': (p) => [
    round(6.5, 18.5, 2.5, p),
    round(17, 18.5, 2.5, p),
    rect(3, 8, 8, 8, R(1.5, p, 4)),
    rect(11, 10, 10, 6, R(1, p, 3)),
    round(14, 13, 1, p),
    round(18.5, 13, 1, p),
    pline(
      [
        [5, 8],
        [5, 4],
        [8, 4],
      ],
      [0, 1, 0],
      p,
    ),
  ],
  'sand-filter': (p) => [
    round(12, 14, 7.5, p),
    rect(9.5, 2.5, 5, 4, R(1, p, 2)),
    path('M4.5 13C6.5 11.5 8 14.5 10 13S13 14.5 15 13S18 12 19.5 13'),
    dot(9, 17),
    dot(12.5, 18),
    dot(15.5, 16.5),
    path('M14.5 4.5L18 4.5'),
  ],
  penstock: (p) => [
    path('M2.5 6C4 4.5 5.5 7 7 6'),
    path('M2.5 3L2.5 13'),
    path('M7 4L7 7'),
    path('M7 7L17 17'),
    path('M7 12L13.5 18.5'),
    poly(
      [
        [13.5, 21],
        [13.5, 17],
        [17.5, 14],
        [21.5, 17],
        [21.5, 21],
      ],
      [1, 1, 1, 1, 1],
      p,
    ),
  ],
  'battery-terminal-clamp': (p) => [
    round(8.5, 12, 6, p),
    round(8.5, 12, 2.5, p),
    poly(
      [
        [14, 9],
        [21, 9],
        [21, 15],
        [14, 15],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M17.5 6.5L17.5 17.5'),
    path('M15.5 6.5L19.5 6.5'),
    path('M15.5 17.5L19.5 17.5'),
  ],
  'bus-bar-link': (p) => [
    rect(2.5, 11, 19, 3.5, R(1, p, 1.75)),
    rect(4.5, 7.5, 5, 3.5, R(1, p, 1.75)),
    rect(14.5, 7.5, 5, 3.5, R(1, p, 1.75)),
    path('M7 14.5L7 18.5'),
    path('M17 14.5L17 18.5'),
    path('M7 5L7 7.5'),
    path('M17 5L17 7.5'),
  ],
  'solar-connector': (p) => [
    path('M2.5 12L5 12'),
    rect(5, 8.5, 5, 7, R(1, p, 2.5)),
    rect(10, 7, 7, 10, R(1.5, p, 3.5)),
    path('M17 9L21.5 9L21.5 11'),
    path('M17 15L21.5 15L21.5 13'),
    path('M17 12L20 12'),
    path('M7.5 8.5L7.5 15.5'),
  ],
  'load-bank': (p) => [
    rect(3, 9, 18, 10, R(2, p, 5)),
    path('M6 14L7.5 11.5L10.5 16.5L13.5 11.5L16.5 16.5L18 14Z'),
    path('M6 19L6 21'),
    path('M18 19L18 21'),
    path('M8 6C7 5 9 4 8 2.5'),
    path('M12 6C11 5 13 4 12 2.5'),
    path('M16 6C15 5 17 4 16 2.5'),
  ],
  'capacitor-bank': (p) => [
    rect(3, 8, 4.5, 10, R(1.5, p, 2.25)),
    rect(10, 8, 4.5, 10, R(1.5, p, 2.25)),
    rect(16.5, 8, 4.5, 10, R(1.5, p, 2.25)),
    pline(
      [
        [5.25, 8],
        [5.25, 4],
        [18.75, 4],
        [18.75, 8],
      ],
      [0, 1, 1, 0],
      p,
    ),
    path('M12 4L12 8'),
    path('M2.5 20.5L21.5 20.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'pdc-bit': P(6, ['press'], press(ALL, [12, 2.5], 1)),
  'frac-pump': P(7, ['rattle'], rattle(ALL, [12, 21], 0.8)),
  'sand-filter': P(7, ['rattle'], rattle(ALL, [12, 21.5], 0.8)),
  penstock: P(6, ['press'], press(ALL, [12, 21], 1)),
  'battery-terminal-clamp': P(6, ['press'], press(ALL, [11.75, 12], 1)),
  'bus-bar-link': P(7, ['press'], press(ALL, [12, 18.5], 1)),
  'solar-connector': P(7, ['press'], press(ALL, [2.5, 12], 1)),
  'load-bank': P(7, ['flicker'], flicker([4, 5, 6], [12, 6])),
  'capacitor-bank': P(6, ['rattle'], rattle(ALL, [12, 20.5], 0.8)),
}
