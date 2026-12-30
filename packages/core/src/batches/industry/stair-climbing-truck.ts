// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, on, P, type PoseSpec, press, ramp, rattle, stagger, swing, withStates } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'stair-climbing-truck': 'industry',
  'drum-lifter': 'industry',
  'pallet-rack': 'industry',
  'cantilever-rack': 'industry',
  'flow-rack': 'industry',
  'mezzanine-floor': 'industry',
  'dock-door': 'industry',
  'wheel-chock': 'industry',
}

export const recipes: Record<string, Recipe> = {
  'stair-climbing-truck': (p) => [
    pline(
      [
        [17, 3],
        [15, 3],
        [15, 16],
      ],
      [0, 1, 0],
      p,
    ),
    path('M9 16L21 16'),
    path('M9 16L9 13M9 16L6.63 17.34M9 16L11.37 17.34'),
    round(9, 11, 2, p),
    round(5, 18.5, 2, p),
    round(13, 18.5, 2, p),
  ],
  'drum-lifter': (p) => [
    path('M12 2.5L12 5.16'),
    pline(
      [
        [6, 13],
        [3.5, 10],
        [12, 5],
        [20.5, 10],
        [18, 13],
      ],
      [0, 1, 1, 1, 0],
      p,
    ),
    path('M6 13c0-1.1 2.7-2 6-2s6 .9 6 2-2.7 2-6 2-6-.9-6-2z'),
    path('M6 13v6c0 1.1 2.7 2 6 2s6-.9 6-2v-6'),
  ],
  'pallet-rack': (p) => [
    path('M4 3L4 21'),
    path('M20 3L20 21'),
    path('M4 11L20 11'),
    path('M4 19L20 19'),
    rect(7, 6, 4, 5, R(1, p, 2)),
    rect(13, 14, 4, 5, R(1, p, 2)),
  ],
  'cantilever-rack': (p) => [
    path('M4 3L4 21'),
    path('M4 21L13 21'),
    path('M4 10L20 10'),
    path('M4 17L20 17'),
    round(9, 7.5, 2.5, p),
    round(16, 7.5, 2.5, p),
    round(9, 14.5, 2.5, p),
    round(16, 14.5, 2.5, p),
  ],
  'flow-rack': (p) => [
    path('M3 3L3 21'),
    path('M21 3L21 20'),
    path('M3 8L21 12'),
    path('M3 16L21 20'),
    poly(
      [
        [8, 9.11],
        [13, 10.22],
        [13.87, 6.32],
        [8.87, 5.2],
      ],
      [1, 1, 1, 1],
      p,
    ),
    poly(
      [
        [10, 17.56],
        [15, 18.67],
        [15.87, 14.77],
        [10.87, 13.66],
      ],
      [1, 1, 1, 1],
      p,
    ),
  ],
  'mezzanine-floor': (p) => [
    path('M3 10L15 10'),
    path('M4 10L4 20'),
    path('M13 10L13 20'),
    pline(
      [
        [3, 10],
        [3, 4],
        [13, 4],
        [13, 10],
      ],
      [0, 1, 1, 0],
      p,
    ),
    path('M8 4L8 10'),
    path('M15 10L17 10L17 13.5L19 13.5L19 17L21 17L21 20'),
  ],
  'dock-door': (p) => [
    pline(
      [
        [3, 18],
        [3, 3],
        [21, 3],
        [21, 18],
      ],
      [0, 1.5, 1.5, 0],
      p,
    ),
    pline(
      [
        [7, 18],
        [7, 7],
        [17, 7],
        [17, 18],
      ],
      [0, 1, 1, 0],
      p,
    ),
    path('M7 10.5L17 10.5'),
    path('M7 14L17 14'),
    path('M3 18L21 18'),
    path('M6 18v3M18 18v3'),
  ],
  'wheel-chock': (p) => [
    round(9, 12, 6.5, p),
    round(9, 12, 2, p),
    path('M21 18.5h-9c1.4-1.6 2.3-2.2 2.63-3.25L21 13.5z'),
    path('M3 18.5L12 18.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'stair-climbing-truck': P(6, ['rattle'], rattle(ALL, [12, 20.5], 0.8)),
  'drum-lifter': P(4, ['swing'], swing(ALL, [12, 2.5], 6)),
  'pallet-rack': P(6, ['stagger'], ...stagger([4, 5], { x: 1, y: 0 })),
  'cantilever-rack': P(8, ['press'], press([4, 5, 6, 7], [12.5, 11], 0.8)),
  'flow-rack': P(6, ['stagger'], ...stagger([4, 5], { x: 1, y: 0.2 })),
  'mezzanine-floor': P(6, ['press'], press([0, 3, 4], [9, 10], 0.8)),
  'dock-door': withStates(
    P(6, ['lift', 'open'], lift([2, 3], [12, 12.25], 1), on(2, ramp(2, { x: 0, y: -2 })), on(3, ramp(2, { a: -1 }))),
    ['open'],
  ),
  'wheel-chock': P(4, ['rattle'], rattle([0, 1], [9, 18.5], 0.8)),
}
