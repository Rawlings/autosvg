// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, rattle, stagger, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'assembly-point-sign': 'safety',
  'emergency-exit-figure': 'safety',
  'evacuation-map': 'safety',
  'storm-shelter': 'safety',
  'sandbag-wall': 'safety',
  'emergency-radio-crank': 'safety',
  'ration-box': 'safety',
  'space-blanket': 'safety',
  'whistle-lanyard': 'safety',
  'signal-mirror': 'safety',
}

export const recipes: Record<string, Recipe> = {
  'assembly-point-sign': (p) => [
    rect(3, 3, 18, 18, R(2.5, p, 9)),
    round(12, 12, 1.5, p),
    path('M6 6l3 3M9 6.5V9H6.5'),
    path('M18 6l-3 3M15 6.5V9h2.5'),
    path('M6 18l3-3M9 17.5V15H6.5'),
    path('M18 18l-3-3M15 17.5V15h2.5'),
  ],
  'emergency-exit-figure': (p) => [
    pline(
      [
        [14, 3],
        [20, 3],
        [20, 21],
        [14, 21],
      ],
      [0, 1.5, 1.5, 0],
      p,
    ),
    round(10.5, 5, 2, p),
    pline(
      [
        [4, 11],
        [7, 9],
        [10.5, 9.5],
        [11.5, 13],
        [15, 14],
      ],
      [0, 1, 1, 1, 0],
      p,
    ),
    pline(
      [
        [10, 9.5],
        [8.5, 14],
        [11.5, 17],
        [11, 21],
      ],
      [0, 1, 1, 0],
      p,
    ),
    pline(
      [
        [8.67, 13.96],
        [6.5, 18],
        [3, 18.5],
      ],
      [0, 1, 0],
      p,
    ),
  ],
  'evacuation-map': (p) => [
    poly(
      [
        [3, 5],
        [9, 3],
        [15, 5],
        [21, 3],
        [21, 19],
        [15, 21],
        [9, 19],
        [3, 21],
      ],
      [1, 1, 1, 1, 1, 1, 1, 1],
      p,
    ),
    dot(7, 16),
    pline(
      [
        [7, 15.5],
        [10, 12],
        [14, 13],
        [16.75, 8.83],
      ],
      [0, 1, 1, 0],
      p,
    ),
    pline(
      [
        [13.5, 9],
        [17, 8.5],
        [17.5, 12],
      ],
      [0, 1, 0],
      p,
    ),
  ],
  'storm-shelter': (p) => [
    path('M2.5 21C2.5 15 6.5 11 12 11S21.5 15 21.5 21Z'),
    pline(
      [
        [9, 21],
        [9, 16],
        [15, 16],
        [15, 21],
      ],
      [0, 2, 2, 0],
      p,
    ),
    path('M4 3L20 3'),
    path('M7 5.5L16 5.5'),
    path('M10.5 8L13.5 8'),
  ],
  'sandbag-wall': (p) => [
    rect(2.5, 14.5, 6.5, 5, R(2, p, 2.5)),
    rect(9, 14.5, 6.5, 5, R(2, p, 2.5)),
    rect(15, 14.5, 6.5, 5, R(2, p, 2.5)),
    rect(5.5, 9.5, 6.5, 5, R(2, p, 2.5)),
    rect(12, 9.5, 6.5, 5, R(2, p, 2.5)),
    rect(9, 4.5, 6.5, 5, R(2, p, 2.5)),
  ],
  'emergency-radio-crank': (p) => [
    rect(2.5, 8, 15.5, 13, R(2.5, p, 6.5)),
    round(8, 14.5, 3, p),
    path('M13 12L15 12'),
    path('M13 16L15 16'),
    path('M6 8L15 3'),
    pline(
      [
        [18, 14.5],
        [21, 14.5],
        [21, 19],
      ],
      [0, 1, 0],
      p,
    ),
  ],
  'ration-box': (p) => [
    rect(4, 4, 16, 17, R(2, p, 8)),
    path('M4 8.5L20 8.5'),
    path('M7.5 11.5L7.5 13A2 2 0 0 0 11.5 13L11.5 11.5M9.5 15L9.5 18.5'),
    path('M15.5 18.5L15.5 11.5C14 12.5 13.5 14.5 14 16L15.5 16'),
  ],
  'space-blanket': (p) => [
    round(11, 6, 3, p),
    path('M11 10.5C7 10.5 5.5 13.5 4.5 16.5L3 21L19 21L17.5 16.5C16.5 13.5 15 10.5 11 10.5Z'),
    path('M11 11L8.5 21'),
    path('M11 11L13.5 21'),
    path('M18 4L18 9'),
    path('M15.5 6.5L20.5 6.5'),
  ],
  'whistle-lanyard': (p) => [
    round(8.5, 16.5, 4.5, p),
    pline(
      [
        [8.5, 12],
        [21, 12],
        [21, 16],
        [12.97, 16],
      ],
      [0, 1, 1, 0],
      p,
    ),
    dot(8.5, 16.5),
    path('M8.5 12C3 10 4 3 10 3S19 7 17 12'),
  ],
  'signal-mirror': (p) => [
    rect(3, 9, 12, 12, R(2.5, p, 6)),
    round(9, 15, 1.5, p),
    path('M12.5 6L13 3'),
    path('M16 8L19.5 4.5'),
    path('M18 11.5L21 11'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'assembly-point-sign': P(6, ['pop'], pop(1, [12, 12], 0.2)),
  'emergency-exit-figure': P(5, ['run'], lift(ALL, [11.5, 21], 1)),
  'evacuation-map': P(4, ['pop'], pop([2, 3], [12.25, 12.07], 0.1)),
  'storm-shelter': P(5, ['rattle'], rattle([2, 3, 4], [12, 5.5], 1)),
  'sandbag-wall': P(6, ['bounce'], lift(5, [12.25, 9.5], 1)),
  'emergency-radio-crank': P(6, ['swing'], swing(5, [18, 14.5], 20)),
  'ration-box': P(4, ['bounce'], lift(ALL, [12, 21], 1)),
  'space-blanket': P(6, ['breathe'], pop([4, 5], [18, 6.5], 0.2)),
  'whistle-lanyard': P(4, ['swing'], swing(ALL, [12.5, 3], 6)),
  'signal-mirror': P(5, ['pulse'], ...stagger([2, 3, 4], { x: 1, y: -1 })),
}
