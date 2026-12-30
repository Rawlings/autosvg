// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, press, swing } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'reminder-board': 'health',
  'tea-tray-trolley': 'health',
  'perching-stool': 'health',
  'kettle-tipper': 'health',
}

export const recipes: Record<string, Recipe> = {
  'reminder-board': (p) => [
    rect(3, 6, 18, 15, R(2.5, p, 7.5)),
    path('M8.5 6L12 2.5L15.5 6'),
    pline(
      [
        [6.5, 11.5],
        [8, 13],
        [10.5, 10],
      ],
      [0, 0.5, 0],
      p,
    ),
    path('M13 12L17.5 12'),
    path('M6.5 17L9.5 17'),
    path('M13 17L17.5 17'),
  ],
  'tea-tray-trolley': (p) => [
    pline(
      [
        [3, 5.5],
        [5.5, 9.5],
        [20.5, 9.5],
      ],
      [0, 1.5, 0],
      p,
    ),
    path('M7 16L19 16'),
    path('M7 9.5L7 16'),
    path('M19 9.5L19 16'),
    round(7, 18, 2, p),
    round(19, 18, 2, p),
    path('M10.5 4L16.5 4L16.5 6A3 3 0 0 1 10.5 6Z'),
  ],
  'perching-stool': (p) => [
    poly(
      [
        [6.34, 10.15],
        [19.14, 7.89],
        [19.66, 10.85],
        [6.86, 13.11],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M7.33 10.07L5.5 3.5'),
    path('M3.8 4L8 3'),
    path('M9.13 12.71L7.5 18L6.75 21'),
    path('M17 10L19 18L19.75 21'),
    path('M7.5 18L19 18'),
  ],
  'kettle-tipper': (p) => [
    path('M10.52 3.38L16.26 6.44L13.6 14.64L5.21 10.18Z'),
    path('M11.41 3.85C12.81 1.2 16.79 3.32 15.38 5.97'),
    path('M14.84 10.82L19.06 10.76'),
    path('M3 9.01L16.24 16.05'),
    pline(
      [
        [7, 21],
        [9.6, 12.5],
        [14, 21],
      ],
      [0, 0.5, 0],
      p,
    ),
    path('M4 21L20 21'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'reminder-board': P(6, ['remind'], swing(ALL, [12, 2.5], 6)),
  'tea-tray-trolley': P(7, ['roll'], lift(ALL, [12, 12], 0.9)),
  'perching-stool': P(6, ['support'], press([0, 1, 2], [11.61, 12.87], 1)),
  'kettle-tipper': P(6, ['tip'], swing([0, 1, 2, 3], [9.6, 12.5], 12)),
}
