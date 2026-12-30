// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, flicker, P, type PoseSpec, pop, press, rattle } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  alternator: 'transport',
  'starter-motor': 'transport',
  'ignition-coil': 'transport',
  'glow-plug': 'transport',
  'fuel-injector': 'transport',
  carburetor: 'transport',
}

export const recipes: Record<string, Recipe> = {
  alternator: (p) => [
    rect(8, 4, 13.5, 14, R(4, p, 6.75)),
    rect(2.5, 7, 3, 8, R(1, p, 1.5)),
    path('M5.5 11L8 11'),
    path('M11.5 12C12.5 9 14 9 14.75 11S17 13 18 10'),
    pline(
      [
        [12, 18],
        [12, 20.5],
        [17, 20.5],
        [17, 18],
      ],
      [0, 1, 1, 0],
      p,
    ),
  ],
  'starter-motor': (p) => [
    rect(2.5, 10.5, 13, 10, R(2.5, p, 5)),
    rect(3.5, 3.5, 11, 7, R(3, p, 3.5)),
    path('M6 10.5L6 20.5'),
    path('M15.5 15.5L18 15.5'),
    rect(18, 12, 3.5, 7, R(0.5, p, 1.75)),
    path('M18 15.5L21.5 15.5'),
  ],
  'ignition-coil': (p) => [
    rect(7, 8, 10, 13.5, R(3, p, 5)),
    rect(9.5, 5, 5, 3, R(0.5, p, 1.5)),
    rect(10.5, 2.5, 3, 2.5, R(0.5, p, 1.25)),
    path('M12.5 11l-2 4h3l-2 4'),
  ],
  'glow-plug': (p) => [
    path('M12 2.5L12 5'),
    rect(9.5, 5, 5, 3.5, R(1, p, 1.75)),
    poly(
      [
        [7.5, 8.5],
        [16.5, 8.5],
        [16.5, 12],
        [7.5, 12],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M10 12L10 17L11 21C11.3 21.8 12.7 21.8 13 21L14 17L14 12'),
    path('M6 16.5L4 18'),
    path('M18 16.5L20 18'),
  ],
  'fuel-injector': (p) => [
    rect(9, 2.5, 6, 4, R(1, p, 2)),
    poly(
      [
        [7.5, 6.5],
        [16.5, 6.5],
        [16.5, 13],
        [14, 15],
        [10, 15],
        [7.5, 13],
      ],
      [1, 1, 1, 1, 1, 1],
      p,
    ),
    rect(10.5, 15, 3, 3.5, R(0.5, p, 1.5)),
    path('M12 20L12 21.5'),
    path('M9 19.5L7.5 21.5'),
    path('M15 19.5L16.5 21.5'),
  ],
  carburetor: (p) => [
    rect(4, 8, 14, 9, R(2, p, 4.5)),
    poly(
      [
        [7, 8],
        [15, 8],
        [17, 3.5],
        [5, 3.5],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    rect(7, 17, 8, 4, R(1, p, 2)),
    path('M7 12.5L15 12.5'),
    round(11, 12.5, 2, p),
    path('M18 12.5L20.5 12.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  alternator: P(5, ['spin'], press(1, [4, 11], 1)),
  'starter-motor': P(6, ['press'], press([3, 4, 5], [18.5, 15.5], -1)),
  'ignition-coil': P(4, ['pop'], pop(3, [12, 15], 0.2)),
  'glow-plug': P(6, ['flash'], flicker([4, 5], [12, 16])),
  'fuel-injector': P(6, ['spray'], press([3, 4, 5], [12, 20.5], -1)),
  carburetor: P(6, ['rattle'], rattle(ALL, [12.25, 12.25], 0.8)),
}
