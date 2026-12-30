// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, on, P, type PoseSpec, press, ramp, rattle, swing, withStates } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'curling-iron': 'beauty',
  'hair-straightener': 'beauty',
  'hot-brush': 'beauty',
  'round-brush': 'beauty',
  'paddle-brush': 'beauty',
  'detangling-brush': 'beauty',
  'wide-tooth-comb': 'beauty',
  'tail-comb': 'beauty',
  'hair-pick': 'beauty',
  'afro-comb': 'beauty',
}

export const recipes: Record<string, Recipe> = {
  'curling-iron': (p) => [
    poly(
      [
        [17.3, 3.87],
        [20.13, 6.7],
        [12.35, 14.47],
        [9.53, 11.65],
      ],
      [2, 2, 2, 2],
      p,
    ),
    path('M12.98 13.54C14.83 14.83 15.89 14.47 16.95 13.41L20.49 9.88'),
    poly(
      [
        [9.17, 11.29],
        [12.71, 14.83],
        [7.05, 20.49],
        [3.51, 16.95],
      ],
      [2, 2, 2, 2],
      p,
    ),
    dot(8.5, 15.5),
  ],
  'hair-straightener': () => [
    path(
      'M3.5 17.5L9.8 4.1C10.7 2.3 14.3 3.9 13.5 5.5L8.5 15.7L18.5 10.7C20.3 9.9 21.9 13.3 19.9 14.2L6.5 20.5C4.3 21.5 2.5 19.7 3.5 17.5Z',
    ),
    dot(6, 18),
  ],
  'hot-brush': (p) => [
    poly(
      [
        [15.6, 3.16],
        [19.84, 7.4],
        [12.41, 14.83],
        [8.17, 10.59],
      ],
      [3, 3, 3, 3],
      p,
    ),
    path(
      'M12.06 3.16L13.83 4.93M10.12 5.11L11.88 6.87M8.17 7.05L9.94 8.82M18.07 9.17L19.84 10.94M16.13 11.12L17.89 12.88M14.18 13.06L15.95 14.83',
    ),
    path('M8.53 10.94L12.06 14.47L6.76 19.07C6.05 19.78 3.22 16.95 3.93 16.24Z'),
    dot(8, 15),
    path('M4.78 18.22C3.36 19.64 4.78 21.05 6.05 21.19'),
  ],
  'round-brush': (p) => [
    poly(
      [
        [15.6, 4.16],
        [19.84, 8.4],
        [12.41, 15.83],
        [8.17, 11.59],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path(
      'M12.41 3.81L14.18 5.58M10.12 6.11L11.88 7.87M7.82 8.4L9.59 10.17M18.42 9.82L20.19 11.59M16.13 12.12L17.89 13.88M13.83 14.41L15.6 16.18',
    ),
    path(
      'M9.59 13L7.46 15.12C6.4 16.18 5.34 16.54 4.64 17.24C2.87 19.01 4.99 21.13 6.76 19.36C7.46 18.66 7.82 17.6 8.88 16.54L11 14.41',
    ),
  ],
  'paddle-brush': (p) => [
    rect(6, 2.5, 12, 13, R(5, p, 6)),
    dot(10, 7),
    dot(14, 7),
    dot(10, 11),
    dot(14, 11),
    path('M10.5 15.5v4.5c0 2 3 2 3 0v-4.5'),
  ],
  'detangling-brush': () => [
    path('M3 13C3 8.5 5 6.5 8 6.5c1.5 0 2.5 1 4 1s2.5-1 4-1c3 0 5 2 5 6.5z'),
    path('M5.5 13v5.5M8.75 13v3.5M12 13v5.5M15.25 13v3.5M18.5 13v5.5'),
  ],
  'wide-tooth-comb': () => [
    path(
      'M3.5 18V8C3.5 6.3 4.8 5 6.5 5h11C19.2 5 20.5 6.3 20.5 8v10c0 1.3-2 1.3-2 0v-7h-3v7c0 1.3-2 1.3-2 0v-7h-3v7c0 1.3-2 1.3-2 0v-7h-3v7c0 1.3-2 1.3-2 0z',
    ),
  ],
  'tail-comb': (p) => [
    poly(
      [
        [3.79, 14.81],
        [11.45, 8.38],
        [13.38, 10.68],
        [5.72, 17.11],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M6.49 16.46L9.7 20.29M8.6 14.7L11.81 18.53M10.7 12.93L13.92 16.76M12.62 11.32L15.83 15.15'),
    path('M12.42 9.53L19.7 3.42'),
  ],
  'hair-pick': () => [
    path('M9 12.5L6.5 3M11 12.5l-.7-9.5M13 12.5l.7-9.5M15 12.5l2.5-9.5'),
    path('M8 12.5h8l-1 3h-1.5V20c0 2-3 2-3 0v-4.5H9z'),
  ],
  'afro-comb': (p) => [
    path('M8 10C7 1 17 1 16 10'),
    rect(4.5, 10, 15, 3.5, R(1.5, p, 1.75)),
    path('M6 13.5v8M9 13.5v8M12 13.5v8M15 13.5v8M18 13.5v8'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'curling-iron': withStates(
    P(4, ['swing', 'open'], swing(ALL, [12.41, 12.18], 8), on(1, [14, 12.5], ramp(2, { r: 18 }))),
    ['open'],
  ),
  'hair-straightener': P(2, ['press'], press(ALL, [5.5, 18.5], 1)),
  'hot-brush': P(5, ['rattle'], rattle(ALL, [11.83, 12.18], 0.8)),
  'round-brush': P(3, ['swing'], swing(ALL, [12.08, 11.92], 10)),
  'paddle-brush': P(6, ['swing'], swing(ALL, [12, 21.5], 8)),
  'detangling-brush': P(2, ['swing'], swing(ALL, [12, 12.5], 8)),
  'wide-tooth-comb': P(1, ['lift'], lift(ALL, [12, 11.99], 1)),
  'tail-comb': P(3, ['swing'], swing(ALL, [11.95, 11.85], 8)),
  'hair-pick': P(2, ['lift'], lift(ALL, [12, 12.25], 1)),
  'afro-comb': P(3, ['lift'], lift(ALL, [12, 12.38], 1)),
}
