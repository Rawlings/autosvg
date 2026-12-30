// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, press, rattle, stagger, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'shredder-machine': 'industry',
  'magnetic-separator': 'industry',
  'eddy-current-separator': 'industry',
  'glass-bank': 'industry',
  'wheelie-bin': 'industry',
  dumpster: 'industry',
  'roll-off-container': 'industry',
  'hook-lift-truck': 'industry',
  'vacuum-truck': 'industry',
  'baler-machine': 'industry',
}

export const recipes: Record<string, Recipe> = {
  'shredder-machine': (p) => [
    poly(
      [
        [3, 2.5],
        [21, 2.5],
        [17.5, 7],
        [6.5, 7],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    rect(4.5, 7, 15, 9, R(1.5, p, 4.5)),
    pline(
      [
        [7, 10],
        [9.5, 13],
        [12, 10],
        [14.5, 13],
        [17, 10],
      ],
      [0, 0.5, 0.5, 0.5, 0],
      p,
    ),
    path('M7.5 19L8.5 21'),
    path('M12 19L12 21.5'),
    path('M16.5 19L15.5 21'),
  ],
  'magnetic-separator': (p) => [
    path(
      'M6 2.5L6 8C6 11.3 8.7 14 12 14S18 11.3 18 8L18 2.5L14.5 2.5L14.5 8C14.5 9.4 13.4 10.5 12 10.5S9.5 9.4 9.5 8L9.5 2.5Z',
    ),
    round(5, 19, 2.5, p),
    round(19, 19, 2.5, p),
    path('M5 16.5L19 16.5'),
    path('M5 21.5L19 21.5'),
  ],
  'eddy-current-separator': (p) => [
    round(8, 15, 5, p),
    round(8, 15, 2, p),
    path('M8 10L21.5 10'),
    path('M8 20L14 20'),
    rect(16, 4, 3.5, 3.5, R(1, p, 1.75)),
    dot(19, 14),
    dot(20.5, 18),
  ],
  'glass-bank': (p) => [
    path('M8.5 21.5L8.5 14.5C8.5 11 11.4 8.5 15 8.5S21.5 11 21.5 14.5L21.5 21.5Z'),
    round(15, 15, 2.5, p),
    poly(
      [
        [8.48, 3.15],
        [10.11, 4.3],
        [8.97, 5.94],
        [9.33, 8.02],
        [7.04, 11.3],
        [2.94, 8.43],
        [5.24, 5.16],
        [7.33, 4.79],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
  ],
  'wheelie-bin': (p) => [
    rect(4, 3.5, 16, 3, R(1, p, 1.5)),
    poly(
      [
        [5.5, 6.5],
        [18.5, 6.5],
        [17, 21],
        [7, 21],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    round(18.5, 19.5, 2, p),
    path('M10 10L10 17'),
    path('M14 10L14 17'),
  ],
  dumpster: (p) => [
    poly(
      [
        [2.5, 8],
        [21.5, 8],
        [19.5, 17],
        [4.5, 17],
      ],
      [1, 1, 1, 1],
      p,
    ),
    pline(
      [
        [4, 8],
        [6, 4],
        [18, 4],
        [20, 8],
      ],
      [0, 1, 1, 0],
      p,
    ),
    path('M12 4L12 8'),
    path('M3.26 11.5L20.74 11.5'),
    round(7, 19, 1.5, p),
    round(17, 19, 1.5, p),
  ],
  'roll-off-container': (p) => [
    poly(
      [
        [4, 4.5],
        [21.5, 4.5],
        [21.5, 16],
        [8, 16],
        [4, 12],
      ],
      [1, 1, 1, 1, 1],
      p,
    ),
    path('M10 4.5L10 16'),
    path('M15.5 4.5L15.5 16'),
    round(10, 18, 2, p),
    round(19, 18, 2, p),
    pline(
      [
        [4, 8],
        [2.5, 8],
        [2.5, 5.5],
      ],
      [0, 1, 0],
      p,
    ),
  ],
  'hook-lift-truck': (p) => [
    path('M14.5 9.5L18 9.5L21.5 13.5L21.5 17L14.5 17Z'),
    path('M2.5 17L14.5 17'),
    round(6, 19, 2, p),
    round(18, 19, 2, p),
    poly(
      [
        [2.5, 7],
        [10, 3],
        [12.5, 9],
        [4.5, 13],
      ],
      [1, 1, 1, 1],
      p,
    ),
    pline(
      [
        [13, 17],
        [11, 5.5],
        [9.83, 3.46],
      ],
      [0, 1, 0],
      p,
    ),
  ],
  'vacuum-truck': (p) => [
    rect(7, 8, 7, 9.5, R(3.5, p, 3.5)),
    path('M14 9.5L18 9.5L21.5 13.5L21.5 17.5L14 17.5Z'),
    round(9, 19.5, 2, p),
    round(17.5, 19.5, 2, p),
    path('M10.5 8C10.5 2 2.5 2 2.5 8L2.5 21.5'),
  ],
  'baler-machine': (p) => [
    rect(2.5, 3, 11, 18, R(1.5, p, 5.5)),
    path('M8 3L8 9'),
    path('M4.5 9L11.5 9'),
    rect(15.5, 12, 6, 9, R(1, p, 3)),
    path('M15.5 15L21.5 15'),
    path('M15.5 18L21.5 18'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'shredder-machine': P(6, ['shred'], rattle(2, [12, 11.36], 0.8), ...stagger([3, 4, 5], { x: 0, y: 1 })),
  'magnetic-separator': P(5, ['attract'], lift(0, [12, 8.25], 1.2)),
  'eddy-current-separator': P(7, ['spin'], swing(1, [8, 15], 45)),
  'glass-bank': P(3, ['drop'], lift(2, [6.53, 7.22], 1)),
  'wheelie-bin': P(5, ['roll'], rattle(ALL, [12.25, 21.5], 0.8)),
  dumpster: P(6, ['lid'], lift([1, 2], [12, 8], 1)),
  'roll-off-container': P(6, ['slide'], lift(ALL, [12, 20], 1)),
  'hook-lift-truck': P(6, ['lift'], swing(4, [2.5, 13.5], -8)),
  'vacuum-truck': P(5, ['suck'], rattle([0, 4], [8.25, 12.5], 0.8)),
  'baler-machine': P(6, ['press'], press([1, 2], [8, 3], 2)),
}
