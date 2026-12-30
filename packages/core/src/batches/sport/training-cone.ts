// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, flicker, lift, P, type PoseSpec, pop, press, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'training-cone': 'sport',
  'speed-parachute': 'sport',
  pedometer: 'sport',
  'heart-rate-strap': 'sport',
  'race-bib': 'sport',
  'winners-podium': 'sport',
  'olympic-torch': 'sport',
  'laurel-wreath': 'sport',
  'championship-belt': 'sport',
  sweatband: 'sport',
}

export const recipes: Record<string, Recipe> = {
  'training-cone': () => [
    path('M2.5 16.5C6 15.5 8 7.5 9 5L15 5C16 7.5 18 15.5 21.5 16.5C19 19.5 5 19.5 2.5 16.5Z'),
    path('M7.8 8.5C10 9.8 14 9.8 16.2 8.5'),
    path('M5.97 13C9.3 14.8 14.7 14.8 18.03 13'),
  ],
  'speed-parachute': (p) => [
    path('M10 3C5 4 2.5 7.5 2.5 12S5 20 10 21c1.5-2 1.5-4 0-6 1.5-2 1.5-4 0-6 1.5-2 1.5-4 0-6z'),
    path('M10 3L18.5 12L10 21'),
    path('M10.31 9.44L18.5 12L10.31 15.44'),
    round(20, 12, 1.5, p),
  ],
  pedometer: (p) => [
    rect(4, 4.5, 16, 17, R(4, p, 8)),
    pline(
      [
        [9, 4.5],
        [9, 2.5],
        [15, 2.5],
        [15, 4.5],
      ],
      [0, 1, 1, 0],
      p,
    ),
    poly(
      [
        [7.13, 11.29],
        [10.09, 10.77],
        [10.87, 15.21],
        [7.91, 15.73],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    poly(
      [
        [7.89, 17.73],
        [10.35, 17.29],
        [10.61, 18.77],
        [8.15, 19.21],
      ],
      [0.75, 0.75, 0.75, 0.75],
      p,
    ),
    poly(
      [
        [13.91, 7.77],
        [16.87, 8.29],
        [16.09, 12.73],
        [13.13, 12.21],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    poly(
      [
        [13.65, 14.29],
        [16.11, 14.73],
        [15.85, 16.21],
        [13.39, 15.77],
      ],
      [0.75, 0.75, 0.75, 0.75],
      p,
    ),
  ],
  'heart-rate-strap': (p) => [
    rect(5.5, 7.5, 13, 9, R(4, p, 4.5)),
    path('M8 12L10 12L11 10L13 14L14 12L16 12'),
    path('M2.5 10.5L5.62 10.5'),
    path('M2.5 13.5L5.62 13.5'),
    path('M18.38 10.5L21.5 10.5'),
    path('M18.38 13.5L21.5 13.5'),
  ],
  'race-bib': (p) => [
    rect(3, 5, 18, 15, R(2, p, 7.5)),
    dot(6, 8),
    dot(18, 8),
    pline(
      [
        [9, 10],
        [15, 10],
        [11, 16.5],
      ],
      [0, 0.5, 0],
      p,
    ),
  ],
  'winners-podium': () => [
    path('M3 21v-7.5h6V9h6v7h6v5z'),
    path('M9 13.5L9 21'),
    path('M15 16L15 21'),
    path('M12 2.5L12.8 4.2L14.6 4.4L13.3 5.7L13.6 7.5L12 6.6L10.4 7.5L10.7 5.7L9.4 4.4L11.2 4.2Z'),
  ],
  'olympic-torch': (p) => [
    path(
      'M9.5 10C8.5 9.5 8 8.7 8 7.5C8 6 9 5.2 10 4.2C10 5.2 10.5 5.7 11 5.7C12 4.7 11 3.5 12 2.5C14 4.3 16 5.5 16 7.8C16 8.8 15.5 9.5 14.5 10',
    ),
    poly(
      [
        [6.5, 10],
        [17.5, 10],
        [15.5, 13.5],
        [8.5, 13.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
    poly(
      [
        [10, 13.5],
        [14, 13.5],
        [13, 21.5],
        [11, 21.5],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
  ],
  'laurel-wreath': () => [
    path('M10 20.5C6 19 4 15.5 4 11.5C4 8.5 5 5.5 7 3.5'),
    path('M14 20.5C18 19 20 15.5 20 11.5C20 8.5 19 5.5 17 3.5'),
    path(
      'M4.5 14.7C3 14.2 2.3 12.7 2.7 11C4.3 11.6 5 13.1 4.5 14.7ZM4.6 8.2C3.6 7 3.6 5.5 4.6 4.2C5.8 5.2 5.8 6.9 4.6 8.2ZM6.5 17.7C7 15.9 8.5 15.2 10 15.4C9.7 17.1 8.3 18 6.5 17.7Z',
    ),
    path(
      'M19.5 14.7C21 14.2 21.7 12.7 21.3 11C19.7 11.6 19 13.1 19.5 14.7ZM19.4 8.2C20.4 7 20.4 5.5 19.4 4.2C18.2 5.2 18.2 6.9 19.4 8.2ZM17.5 17.7C17 15.9 15.5 15.2 14 15.4C14.3 17.1 15.7 18 17.5 17.7Z',
    ),
  ],
  'championship-belt': (p) => [
    round(12, 12, 6.5, p),
    path('M12 8.5L13 10.8L15.5 11L13.6 12.7L14.2 15.2L12 13.9L9.8 15.2L10.4 12.7L8.5 11L11 10.8Z'),
    pline(
      [
        [6, 9.5],
        [2.5, 9.5],
        [2.5, 14.5],
        [6, 14.5],
      ],
      [0, 1, 1, 0],
      p,
    ),
    pline(
      [
        [18, 9.5],
        [21.5, 9.5],
        [21.5, 14.5],
        [18, 14.5],
      ],
      [0, 1, 1, 0],
      p,
    ),
  ],
  sweatband: (p) => [
    round(12, 12.5, 8.5, p),
    path('M4.43 8.5C8.7 9.7 15.3 9.7 19.57 8.5'),
    path('M3.5 12C8.5 13.3 15.5 13.3 20.5 12'),
    dot(9, 15.5),
    dot(15, 15.5),
    path('M10 17.8C11.2 18.6 12.8 18.6 14 17.8'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'training-cone': P(3, ['bounce'], lift(ALL, [12, 18.75], 1)),
  'speed-parachute': P(4, ['rattle'], rattle([0, 1, 2], [18.5, 12], 0.8)),
  pedometer: P(6, ['press'], press(ALL, [12, 21.5], 0.8)),
  'heart-rate-strap': P(6, ['pop'], pop(ALL, [12, 12], 0.08)),
  'race-bib': P(4, ['swing'], swing(ALL, [12, 5], 5)),
  'winners-podium': P(4, ['pop'], pop(3, [12, 5], 0.15)),
  'olympic-torch': P(3, ['flicker'], flicker(0, [12, 10])),
  'laurel-wreath': P(4, ['pop'], pop(ALL, [12, 20.5], 0.08)),
  'championship-belt': P(4, ['pop'], pop([0, 1], [12, 12], 0.1)),
  sweatband: P(6, ['rattle'], rattle(ALL, [12, 21], 0.8)),
}
