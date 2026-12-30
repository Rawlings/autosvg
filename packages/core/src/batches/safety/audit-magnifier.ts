// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { lift, P, type PoseSpec, pop } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'audit-magnifier': 'safety',
  'dvr-recorder': 'safety',
  'body-camera': 'safety',
  'guard-tower': 'safety',
}

export const recipes: Record<string, Recipe> = {
  'audit-magnifier': (p) => [
    pline(
      [
        [9, 21],
        [3.5, 21],
        [3.5, 3],
        [17.5, 3],
        [17.5, 7],
      ],
      [0, 1.5, 1.5, 1.5, 0],
      p,
    ),
    path('M7 7.5L12 7.5'),
    round(15, 14.5, 5, p),
    path('M18.5 18L21.5 21'),
    path('M13 14.5L14.5 16L17.3 13.2'),
  ],
  'dvr-recorder': (p) => [
    rect(2.5, 6, 19, 10, R(2.5, p, 5)),
    round(16.5, 11, 2, p),
    path('M6 9.5L11 9.5'),
    dot(6, 13),
    path('M5.5 16L5.5 18'),
    path('M18.5 16L18.5 18'),
  ],
  'body-camera': (p) => [
    rect(6, 5.5, 12, 16, R(3.5, p, 6)),
    rect(9, 2.5, 6, 3, R(1, p, 1.5)),
    round(12, 12, 3.5, p),
    path('M10 18.5L14 18.5'),
  ],
  'guard-tower': (p) => [
    poly(
      [
        [4.5, 8],
        [12, 3],
        [19.5, 8],
      ],
      [1, 1, 1],
      p,
    ),
    rect(7, 8, 10, 5, R(0.5, p, 2.5)),
    path('M8.5 13L6 21.5'),
    path('M15.5 13L18 21.5'),
    path('M7.5 16.5L16.5 16.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'audit-magnifier': P(5, ['scan'], lift([2, 3, 4], [15.75, 15.25], 0.9)),
  'dvr-recorder': P(6, ['blink'], pop(1, [16.5, 11], 0.15)),
  'body-camera': P(4, ['blink'], pop(2, [12, 12], 0.12)),
  'guard-tower': P(5, ['scan'], lift(1, [12, 10.5], 0.8)),
}
