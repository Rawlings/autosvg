// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'tire-pressure-gauge': 'tools',
  'tire-inflator': 'tools',
  'tire-iron': 'tools',
  'lug-wrench': 'tools',
  'torque-wrench': 'tools',
  'breaker-bar': 'tools',
  'ratchet-handle': 'tools',
  'socket-set': 'tools',
  'spark-plug-socket': 'tools',
  'oil-filter-wrench': 'tools',
}

export const recipes: Record<string, Recipe> = {
  'tire-pressure-gauge': (p) => [
    round(10, 9.5, 7, p),
    path('M9.65 9.15L13 6.5'),
    dot(10, 9.5),
    pline(
      [
        [10, 16.5],
        [10, 18.5],
        [15, 18.5],
      ],
      [0, 2, 0],
      p,
    ),
    rect(15, 16.5, 6, 4, R(1, p, 2)),
  ],
  'tire-inflator': (p) => [
    rect(3, 9, 13, 11, R(2.5, p, 5.5)),
    round(9.5, 14.5, 3, p),
    pline(
      [
        [6, 9],
        [6, 6],
        [13, 6],
        [13, 9],
      ],
      [0, 1.5, 1.5, 0],
      p,
    ),
    path('M16 14.5L17.5 14.5C19.5 14.5 20 13.5 20 11.5L20 7'),
    rect(18.5, 3, 3, 4, R(1, p, 1.5)),
  ],
  'tire-iron': (p) => [
    poly(
      [
        [21, 6.5],
        [19.2, 9.5],
        [15.8, 9.5],
        [14, 6.5],
        [15.8, 3.5],
        [19.2, 3.5],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    pline(
      [
        [3.62, 18.91],
        [13, 9.5],
        [15, 8],
      ],
      [0, 1, 0],
      p,
    ),
    path('M2.8 17.8L5 20.8'),
  ],
  'lug-wrench': (p) => [
    path('M6.71 6.71L17.29 17.29'),
    path('M17 6L6 17'),
    rect(3.5, 3.5, 3.5, 3.5, R(1, p, 1.75)),
    rect(17, 3.5, 3.5, 3.5, R(1, p, 1.75)),
    rect(3.5, 17, 3.5, 3.5, R(1, p, 1.75)),
    rect(17, 17, 3.5, 3.5, R(1, p, 1.75)),
  ],
  'torque-wrench': (p) => [
    round(7, 7, 3.5, p),
    dot(7, 7),
    path('M9.5 9.5L13 13'),
    poly(
      [
        [15.79, 11.55],
        [22.16, 17.91],
        [19.33, 20.74],
        [12.96, 14.38],
      ],
      [2, 2, 2, 2],
      p,
    ),
    path('M2.5 10.5C2.5 15 5 18 9.7 18.26'),
    path('M7.5 16.5L10 18.5L8 21'),
  ],
  'breaker-bar': (p) => [
    round(8, 7, 2.5, p),
    poly(
      [
        [5.87, 7.2],
        [7.99, 9.32],
        [5.16, 12.15],
        [3.04, 10.02],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M9.8 8.8L14.19 13.19'),
    poly(
      [
        [15.49, 11.88],
        [21.15, 17.54],
        [18.67, 20.02],
        [13.02, 14.36],
      ],
      [1, 1, 1, 1],
      p,
    ),
  ],
  'ratchet-handle': (p) => [
    round(8, 8, 5, p),
    round(8, 8, 2, p),
    path('M11.5 11.5L14.31 14.32'),
    poly(
      [
        [15.73, 12.9],
        [22.1, 19.27],
        [19.27, 22.1],
        [12.9, 15.73],
      ],
      [2, 2, 2, 2],
      p,
    ),
  ],
  'socket-set': (p) => [
    rect(3, 10, 4, 7, R(1, p, 2)),
    rect(9.5, 7, 4.5, 10, R(1, p, 2.25)),
    rect(16.5, 3.5, 5, 13.5, R(1, p, 2.5)),
    rect(2.5, 17, 19, 3.5, R(1.5, p, 1.75)),
    path('M3 13L7 13M9.5 11L14 11M16.5 8.5L21.5 8.5'),
  ],
  'spark-plug-socket': (p) => [
    rect(7, 9.5, 10, 11.5, R(2, p, 5)),
    path('M7 13L17 13'),
    path('M7 17.5L17 17.5'),
    path('M10 9.5L10 6.5L14 6.5L14 9.5'),
    path('M12 6.5L12 3'),
  ],
  'oil-filter-wrench': (p) => [
    rect(4, 3, 10, 18, R(2.5, p, 5)),
    rect(2.5, 10, 13, 4, R(1, p, 2)),
    path('M15.5 12L17 12'),
    rect(17, 10.5, 4.5, 3, R(1, p, 1.5)),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'tire-pressure-gauge': P(5, ['swing'], swing(1, [10, 9.5], 40)),
  'tire-inflator': P(5, ['rattle'], rattle(ALL, [12.25, 11.5], 0.8)),
  'tire-iron': P(3, ['swing'], swing(ALL, [11.86, 12.15], 14)),
  'lug-wrench': P(6, ['swing'], swing(ALL, [12, 12], 20)),
  'torque-wrench': P(6, ['swing'], swing(ALL, [11.91, 12.25], 12)),
  'breaker-bar': P(4, ['swing'], swing(ALL, [11.99, 12.05], 10)),
  'ratchet-handle': P(4, ['swing'], swing(ALL, [12.14, 12.14], 14)),
  'socket-set': P(5, ['stagger'], pop([0, 1, 2, 4], [12.25, 17], 0.08)),
  'spark-plug-socket': P(5, ['bounce'], lift([3, 4], [12, 9.5], 1.5)),
  'oil-filter-wrench': P(4, ['swing'], swing([1, 2, 3], [9, 12], 8)),
}
