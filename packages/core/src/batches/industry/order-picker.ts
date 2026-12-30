// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, press, rattle } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'order-picker': 'industry',
  'stacker-truck': 'industry',
  'pallet-stacker': 'industry',
  'platform-cart': 'industry',
  'roll-cage': 'industry',
  'wire-mesh-container': 'industry',
  'tote-bin': 'industry',
  'stackable-crate': 'industry',
  'nesting-container': 'industry',
  'dolly-platform': 'industry',
}

export const recipes: Record<string, Recipe> = {
  'order-picker': (p) => [
    path('M5 3L5 18'),
    rect(5, 12, 13, 4, R(1, p, 2)),
    round(12.5, 5, 2, p),
    path('M9.5 12v-.5a3 3 0 0 1 6 0v.5'),
    rect(3, 18, 17, 3, R(1.5, p, 1.5)),
  ],
  'stacker-truck': (p) => [
    path('M13 3L13 18'),
    rect(6, 11, 7, 7, R(1.5, p, 3.5)),
    path('M6 13L3.94 6.87'),
    path('M3 8L5.5 5'),
    path('M13 18L21 18'),
    round(9, 19.5, 1.5, p),
    round(18.5, 19.5, 1.5, p),
  ],
  'pallet-stacker': (p) => [
    pline(
      [
        [5, 19],
        [5, 3],
        [9, 3],
        [9, 19],
      ],
      [0, 1, 1, 0],
      p,
    ),
    path('M9 13L21 13'),
    rect(12, 6, 8, 7, R(1, p, 3.5)),
    path('M5 19L21 19'),
    path('M5 8L3 7'),
    dot(7, 21),
    dot(19, 21),
  ],
  'platform-cart': (p) => [
    pline(
      [
        [3, 4],
        [5, 4],
        [6, 16],
        [21, 16],
      ],
      [0, 1.5, 1.5, 0],
      p,
    ),
    round(9, 19.5, 1.5, p),
    round(18, 19.5, 1.5, p),
    rect(9, 9, 10, 7, R(1.5, p, 3.5)),
  ],
  'roll-cage': (p) => [
    pline(
      [
        [5, 18],
        [5, 3],
        [19, 3],
        [19, 18],
      ],
      [0, 1.5, 1.5, 0],
      p,
    ),
    path('M5 18L19 18'),
    path('M9.7 3L9.7 18'),
    path('M14.3 3L14.3 18'),
    path('M5 10.5L19 10.5'),
    round(7, 20.5, 1, p),
    round(17, 20.5, 1, p),
  ],
  'wire-mesh-container': (p) => [
    rect(3, 4, 18, 13, R(1.5, p, 6.5)),
    path('M9 4L9 17'),
    path('M15 4L15 17'),
    path('M3 10.5L21 10.5'),
    path('M5 17L5 20'),
    path('M19 17L19 20'),
  ],
  'tote-bin': (p) => [
    rect(3, 5, 18, 3, R(1, p, 1.5)),
    path('M4.5 8L5.7 17.2C5.8 18.2 6.6 19 7.7 19L16.3 19C17.4 19 18.2 18.2 18.3 17.2L19.5 8'),
    path('M9 11.5L15 11.5'),
  ],
  'stackable-crate': (p) => [
    path('M3 4L21 4'),
    pline(
      [
        [5, 4],
        [6, 12],
        [18, 12],
        [19, 4],
      ],
      [0, 1.5, 1.5, 0],
      p,
    ),
    path('M3 13L21 13'),
    pline(
      [
        [5, 13],
        [6, 21],
        [18, 21],
        [19, 13],
      ],
      [0, 1.5, 1.5, 0],
      p,
    ),
    path('M10 8L14 8'),
    path('M10 17L14 17'),
  ],
  'nesting-container': () => [
    path('M3 4h18M5.5 4l.5 4M18.5 4L18 8'),
    path('M3 8h18M5.5 8l.5 4M18.5 8L18 12'),
    path('M3 12L21 12'),
    path('M5.5 12l1 7.2c.1 1 .9 1.8 2 1.8h7c1.1 0 1.9-.8 2-1.8l1-7.2'),
  ],
  'dolly-platform': (p) => [
    poly(
      [
        [3, 8],
        [12, 4],
        [21, 8],
        [12, 12],
      ],
      [1, 1, 1, 1],
      p,
    ),
    pline(
      [
        [3, 8],
        [3, 10.5],
        [12, 14.5],
        [21, 10.5],
        [21, 8],
      ],
      [0, 1, 1, 1, 0],
      p,
    ),
    round(5.5, 15, 1.5, p),
    round(12, 18, 1.5, p),
    round(18.5, 15, 1.5, p),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'order-picker': P(5, ['lift'], lift([1, 2, 3], [11.5, 9.5], 0.8)),
  'stacker-truck': P(7, ['lift'], lift(4, [17, 18], 1)),
  'pallet-stacker': P(7, ['lift'], lift([1, 2], [15, 9.5], 1.2)),
  'platform-cart': P(4, ['rattle'], rattle(ALL, [12, 21], 0.8)),
  'roll-cage': P(7, ['rattle'], rattle(ALL, [12, 21.5], 0.8)),
  'wire-mesh-container': P(6, ['press'], press(ALL, [12, 20], 0.8)),
  'tote-bin': P(3, ['lift'], lift(ALL, [12, 19], 1)),
  'stackable-crate': P(6, ['press'], press([0, 1, 4], [12, 12], 1)),
  'nesting-container': P(4, ['press'], press([0, 1], [12, 8], 1)),
  'dolly-platform': P(5, ['rattle'], rattle(ALL, [12, 19.5], 0.8)),
}
