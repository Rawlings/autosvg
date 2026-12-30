// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, flicker, P, type PoseSpec, press, swing } from '../../poses/dsl.ts'
import { path, pline, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'drum-trolley': 'industry',
  'drum-pump': 'industry',
  'dosing-skid': 'industry',
}

export const recipes: Record<string, Recipe> = {
  'drum-trolley': (p) => [
    rect(10, 4, 9.5, 14.5, R(2, p, 4.75)),
    path('M10 8.5L19.5 8.5'),
    path('M10 14L19.5 14'),
    pline(
      [
        [3, 2.5],
        [6.5, 4],
        [6.5, 18.5],
      ],
      [0, 1, 0],
      p,
    ),
    round(6.5, 18.5, 2.5, p),
    path('M9 21L20 21'),
  ],
  'drum-pump': (p) => [
    rect(4.5, 11, 15, 10.5, R(2, p, 5.25)),
    path('M4.5 16L19.5 16'),
    path('M9.5 11L9.5 7'),
    rect(7.5, 2.5, 4, 4.5, R(1, p, 2)),
    path('M11.5 5L15 5C17.5 5 18.5 6.5 18.5 9'),
  ],
  'dosing-skid': (p) => [
    rect(3, 4, 7.5, 14, R(2, p, 3.75)),
    path('M3 8.5L10.5 8.5'),
    round(16.5, 14.5, 3.5, p),
    path('M10.5 14.5L13 14.5'),
    path('M16.5 11L16.5 6.5L21 6.5'),
    path('M2.5 18L21.5 18'),
    path('M5 18L5 21'),
    path('M19 18L19 21'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'drum-trolley': P(6, ['swing'], swing(ALL, [3, 21], -6)),
  'drum-pump': P(5, ['press'], press([2, 3, 4], [13, 11], 1)),
  'dosing-skid': P(8, ['flicker'], flicker(2, [16.5, 14.5])),
}
