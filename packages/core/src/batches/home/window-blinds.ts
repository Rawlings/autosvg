// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import {
  ALL,
  flicker,
  lift,
  on,
  P,
  type PoseSpec,
  pop,
  press,
  ramp,
  rattle,
  swing,
  withStates,
} from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'window-blinds': 'home',
  cushion: 'home',
  'picture-frame': 'home',
  'wall-clock': 'home',
  fireplace: 'home',
  stairs: 'home',
  'garage-door': 'home',
  doorbell: 'home',
}

export const recipes: Record<string, Recipe> = {
  'window-blinds': (p) => [
    rect(4, 2.5, 16, 19, R(1.5, p, 8)),
    path('M4 6h16M4 9.5h16M4 13h16'),
    path('M16 13L16 16.5'),
    round(16, 17.5, 1, p),
    path('M2.5 21.5L21.5 21.5'),
  ],
  cushion: (p) => [
    path(
      'M3.5 4C6 5.2 8.5 4 12 4S18 5.2 20.5 4C19.3 6.5 20.5 9 20.5 12S19.3 17.5 20.5 20C18 18.8 15.5 20 12 20S6 18.8 3.5 20C4.7 17.5 3.5 15 3.5 12S4.7 6.5 3.5 4Z',
    ),
    round(12, 12, 2, p),
    path('M10.6 10.6L9 9M13.4 10.6L15 9M10.6 13.4L9 15M13.4 13.4L15 15'),
  ],
  'picture-frame': (p) => [
    rect(3, 6.5, 18, 14.5, R(2, p, 7.25)),
    pline(
      [
        [7.5, 6.5],
        [12, 2.5],
        [16.5, 6.5],
      ],
      [0, 0.5, 0],
      p,
    ),
    pline(
      [
        [6.5, 17.5],
        [10, 13],
        [13, 16],
        [15, 14],
        [17.5, 17.5],
      ],
      [0, 0.5, 0.5, 0.5, 0],
      p,
    ),
  ],
  'wall-clock': (p) => [
    round(12, 13, 8, p),
    pline(
      [
        [7.5, 6.5],
        [12, 2.5],
        [16.5, 6.5],
      ],
      [0, 0.5, 0],
      p,
    ),
    path('M12 7V9M18 13H16M12 19V17M6 13H8'),
    pline(
      [
        [12, 10.5],
        [12, 13],
        [14.5, 14.5],
      ],
      [0, 0.5, 0],
      p,
    ),
  ],
  fireplace: (p) => [
    rect(2.5, 3, 19, 3, R(0.8, p, 1.5)),
    path('M4 6V21M20 6V21M2.5 21H21.5'),
    path('M7 21V13.5C7 10.5 9 8.5 12 8.5S17 10.5 17 13.5V21'),
    path(
      'M12 11C12.3 12.8 14.5 13.8 14.5 15.6C14.5 17.1 13.4 18 12 18S9.5 17.1 9.5 15.6C9.5 14.7 10 13.9 10.5 13.3C10.8 14 11.2 14.3 11.7 14.4C12.3 13.5 12.3 12.2 12 11Z',
    ),
    path('M9 18.5L15 18.5'),
  ],
  stairs: (p) => [
    poly(
      [
        [3, 20.5],
        [3, 15],
        [9, 15],
        [9, 9.5],
        [15, 9.5],
        [15, 4],
        [21, 4],
        [21, 20.5],
      ],
      [1, 1, 1, 1, 1, 1, 1, 1],
      p,
    ),
  ],
  'garage-door': (p) => [
    pline(
      [
        [3, 21],
        [3, 9],
        [12, 3.5],
        [21, 9],
        [21, 21],
      ],
      [0, 1.5, 1.5, 1.5, 0],
      p,
    ),
    pline(
      [
        [7, 21],
        [7, 12],
        [17, 12],
        [17, 21],
      ],
      [0, 1, 1, 0],
      p,
    ),
    path('M7 15L17 15'),
    path('M7 18L17 18'),
  ],
  doorbell: (p) => [
    rect(3, 3, 10, 18, R(3, p, 5)),
    round(8, 14, 2.5, p),
    path('M6.5 7.5L9.5 7.5'),
    path('M16 9C17.5 10.5 17.5 13.5 16 15'),
    path('M18.5 6.5C21.5 9.5 21.5 14.5 18.5 17.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'window-blinds': P(5, ['press'], press([1, 2, 3], [12, 6], 1)),
  cushion: P(3, ['pop'], pop(ALL, [12, 12], 0.1)),
  'picture-frame': P(3, ['swing'], swing(ALL, [12, 2.5], 5)),
  'wall-clock': P(4, ['swing'], swing(ALL, [12, 2.5], 6)),
  fireplace: P(5, ['boil'], flicker(3, [12, 18])),
  stairs: P(1, ['lift'], lift(ALL, [12, 20.5], 1)),
  'garage-door': withStates(P(4, ['press', 'open'], press([2, 3], [12, 15], 1), on([2, 3], ramp(2, { a: -1 }))), [
    'open',
  ]),
  doorbell: P(5, ['rattle'], rattle([3, 4], [18.38, 12], 1)),
}
