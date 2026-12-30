// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, flicker, lift, on, P, type PoseSpec, press, ramp, swing, withStates } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  machete: 'tools',
  'tent-peg': 'tools',
  'guy-line': 'tools',
  'folding-shovel': 'tools',
  matchbox: 'tools',
  lighter: 'tools',
  'water-filter': 'tools',
}

export const recipes: Record<string, Recipe> = {
  machete: (p) => [
    path('M9.17 12.71L16.95 4.93L18.72 4.58C20.13 7.4 18.93 11.15 15.89 13.06L11.65 15.18Z'),
    poly(
      [
        [3.51, 17.66],
        [8.82, 12.35],
        [11.65, 15.18],
        [6.34, 20.49],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
  ],
  'tent-peg': () => [
    path('M8 3h7a1 1 0 0 1 1 1v3h-3l-1 11-1 3-1-3-1-11V4a1 1 0 0 1 0-1z'),
    path('M3 16L8 16'),
    path('M16 16L21 16'),
    path('M16 5L21 10'),
  ],
  'guy-line': (p) => [
    poly(
      [
        [2.5, 19],
        [8.5, 4.5],
        [14.5, 19],
      ],
      [1, 1, 1],
      p,
    ),
    path('M8.5 12.5L8.5 19'),
    path('M8.5 4.5L20.18 17.26'),
    round(15, 11, 1.5, p),
    path('M21.5 15.5L18.5 19.5'),
  ],
  'folding-shovel': (p) => [
    path('M8.5 3.5L15.5 3.5L13.5 7L10.5 7Z'),
    path('M12 7L12 10.5'),
    round(12, 12.5, 2, p),
    poly(
      [
        [6.5, 14.5],
        [17.5, 14.5],
        [17.5, 17.5],
        [12, 21.5],
        [6.5, 17.5],
      ],
      [1, 1, 1, 1, 1],
      p,
    ),
  ],
  matchbox: (p) => [
    rect(2.5, 11.5, 13, 9.5, R(2, p, 4.75)),
    path('M5.5 14.5L12.5 14.5'),
    path('M5.5 18L12.5 18'),
    path('M19 21L19 10'),
    path('M19 10C17 10 16.3 8.5 16.3 7.2C16.3 5 19 3 19 3C19 3 21.5 5 21.5 7.2C21.5 8.5 21 10 19 10Z'),
  ],
  lighter: (p) => [
    rect(7, 12, 10, 9.5, R(2, p, 4.75)),
    poly(
      [
        [8.5, 12],
        [8.5, 9.5],
        [13, 9.5],
        [13, 12],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    round(15, 10, 2, p),
    path('M11 7.5C9 7.5 8.2 6.2 8.2 5C8.2 3.5 11 2.5 11 2.5C11 4 13.8 4 13.8 5.8C13.8 6.8 12.5 7.5 11 7.5Z'),
  ],
  'water-filter': (p) => [
    path('M5.5 4L17.5 4L16.5 18A2 2 0 0 1 14.5 20L8.5 20A2 2 0 0 1 6.5 18Z'),
    path('M17.36 6L19 6A2 2 0 0 1 21 8L21 12A2 2 0 0 1 19 14L16.79 14'),
    pline(
      [
        [9, 4],
        [10, 10.5],
        [13, 10.5],
        [14, 4],
      ],
      [0, 1, 1, 0],
      p,
    ),
    path('M11.5 13C11.5 13 10 15 10 15.8A1.5 1.5 0 0 0 13 15.8C13 15 11.5 13 11.5 13Z'),
    path('M3.5 4L5.5 4'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  machete: P(2, ['slash'], swing(ALL, [4.13, 19.87], 8)),
  'tent-peg': P(4, ['press'], press(0, [12, 21], 1)),
  'guy-line': P(5, ['twang'], swing([2, 3], [8.5, 4.5], 4)),
  'folding-shovel': P(4, ['dig'], lift(ALL, [12, 21.26], 1)),
  matchbox: P(5, ['flicker'], flicker(4, [19, 10])),
  lighter: withStates(P(4, ['flicker', 'off'], flicker(3, [11, 7.5]), on(3, ramp(2, { a: -1 }))), ['off']),
  'water-filter': P(5, ['drip'], lift(3, [11.5, 15.15], 1)),
}
