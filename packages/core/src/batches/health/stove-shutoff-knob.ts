// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, on, P, type PoseSpec, ramp, rattle, stagger, swing, withStates } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'stove-shutoff-knob': 'health',
  'bed-alarm-pad': 'health',
  'grip-tape': 'health',
  'big-grip-spoon': 'health',
  'scoop-bowl': 'health',
  'bendable-fork': 'health',
  'book-stand': 'health',
  'page-magnifier': 'health',
  'card-holder': 'health',
}

export const recipes: Record<string, Recipe> = {
  'stove-shutoff-knob': (p) => [
    round(9, 15, 6.5, p),
    rect(7.5, 11, 3, 8, R(1.5, p, 1.5)),
    path('M18 2.5c.5 2 3.5 3.3 3.5 6.3a3.5 3.5 0 0 1-7 0c0-1.3.5-2.3 1.3-3c0 1 .6 1.7 1.4 1.7c.2-2 .1-3.5.8-5z'),
  ],
  'bed-alarm-pad': (p) => [
    path('M3 8L3 20'),
    path('M3 16L21 16'),
    path('M21 16L21 20'),
    rect(7.5, 11.5, 10, 4.5, R(1.5, p, 2.25)),
    path('M9.5 8.5c1.8-1.6 4.2-1.6 6 0'),
    path('M7.5 5.5c3-2.8 7-2.8 10 0'),
  ],
  'grip-tape': (p) => [
    round(10, 10.5, 7.5, p),
    round(10, 10.5, 2.5, p),
    path('M10 18h11.5v3.5H10'),
    dot(14.5, 20),
    dot(18, 20),
  ],
  'big-grip-spoon': (p) => [
    path(
      'M19.07 4.93C20.7 6.56 20.2 9.17 18.36 11.01S14.33 12.92 12.71 11.29S11.15 7.47 12.99 5.64S17.44 3.3 19.07 4.93Z',
    ),
    path('M12.71 11.29L10.94 13.06'),
    poly(
      [
        [9.17, 11.29],
        [12.71, 14.83],
        [6.34, 21.19],
        [2.81, 17.66],
      ],
      [2.5, 2.5, 2.5, 2.5],
      p,
    ),
    path('M6.34 14.12L9.88 17.66'),
  ],
  'scoop-bowl': () => [
    path('M2.5 11L16 11L16 7C19.5 7 21.5 9 21.5 11.5C21.5 16 17.5 19 12 19S2.5 16 2.5 11Z'),
    path('M8 21.5L16 21.5'),
    path('M4.5 3L10.5 11'),
  ],
  'bendable-fork': (p) => [
    path('M14 3L10.75 6.25C9.5 7.5 9.5 9.5 10.75 10.75S14 12 15.25 10.75L18.5 7.5'),
    path('M16.25 5.25L10.75 10.75'),
    path('M10.75 10.75C8.5 12.5 7.5 13 7.5 15'),
    rect(5.5, 15, 4, 6.5, R(2, p, 2)),
  ],
  'book-stand': () => [
    path('M12 5C10 3.2 7 3 3.5 4L3.5 14.5C7 13.5 10 13.7 12 15.5C14 13.7 17 13.5 20.5 14.5L20.5 4C17 3 14 3.2 12 5Z'),
    path('M12 5L12 15.5'),
    path('M3 17.5L21 17.5'),
    path('M8 17.5L6 20.5'),
    path('M16 17.5L18 20.5'),
  ],
  'page-magnifier': (p) => [
    pline(
      [
        [10.5, 21],
        [4, 21],
        [4, 3],
        [18, 3],
        [18, 8],
      ],
      [0, 2, 2, 2, 0],
      p,
    ),
    path('M7.5 7.5L14.5 7.5'),
    path('M7.5 11.5L9.5 11.5'),
    round(15, 14.5, 4.5, p),
    path('M18.2 17.7L21 20.5'),
  ],
  'card-holder': (p) => [
    rect(9, 3, 6, 14, R(1.5, p, 3)),
    path('M9 6L3.5 7.8L7 17'),
    path('M15 6l5.5 1.8L17 17'),
    rect(3, 17, 18, 4.5, R(2, p, 2.25)),
    dot(12, 9),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'stove-shutoff-knob': withStates(
    P(3, ['turn', 'off'], swing(1, [9, 15], 45), on(1, [9, 15], ramp(2, { r: 90 })), on(2, ramp(2, { a: -1 }))),
    ['off'],
  ),
  'bed-alarm-pad': P(6, ['alert'], ...stagger([4, 5], { x: 0, y: -0.8 })),
  'grip-tape': P(5, ['roll'], swing([0, 1], [10, 10.5], 8)),
  'big-grip-spoon': P(4, ['scoop'], swing(ALL, [12, 12], 10)),
  'scoop-bowl': P(3, ['scoop'], swing(2, [10.5, 11], 12)),
  'bendable-fork': P(4, ['bend'], swing([0, 1], [10.75, 10.75], 12)),
  'book-stand': P(5, ['tilt'], swing([0, 1], [12, 17.5], 4)),
  'page-magnifier': P(5, ['search'], rattle([3, 4], [15.75, 15.25], 1.2)),
  'card-holder': P(5, ['deal'], lift([0, 4], [12, 10], 1.2)),
}
