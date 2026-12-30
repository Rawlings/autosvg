// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, flicker, lift, on, P, type PoseSpec, press, rattle, swing, wave } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'drilling-derrick': 'energy',
  'offshore-platform': 'energy',
  'jackup-rig': 'energy',
  drillship: 'energy',
  'fpso-vessel': 'energy',
  'christmas-tree-wellhead': 'energy',
  'blowout-preventer': 'energy',
  'drill-pipe-stack': 'energy',
  'tricone-bit': 'energy',
}

export const recipes: Record<string, Recipe> = {
  'drilling-derrick': (p) => [
    pline(
      [
        [6, 21],
        [10, 3],
        [14, 3],
        [18, 21],
      ],
      [0, 1, 1, 0],
      p,
    ),
    path('M9 7.5L15.5 14.5'),
    path('M15 7.5L8.5 14.5'),
    path('M7.5 14.5L16.5 14.5'),
    path('M3 21L21 21'),
  ],
  'offshore-platform': (p) => [
    rect(3.5, 10.5, 17, 3, R(1, p, 1.5)),
    path('M6.5 13.5L6.5 16.5'),
    path('M17.5 13.5L17.5 16.5'),
    poly(
      [
        [6, 10.5],
        [8, 2.5],
        [11, 10.5],
      ],
      [0.5, 0.5, 0.5],
      p,
    ),
    rect(13, 6.5, 6, 4, R(1, p, 2)),
    path('M2.5 19.5C4.1 18.2 5.7 18.2 7.25 19.5S10.45 20.8 12 19.5S15.2 18.2 16.75 19.5S19.95 20.8 21.5 19.5'),
  ],
  'jackup-rig': (p) => [
    path('M4.5 3L4.5 21.5'),
    path('M19.5 3L19.5 21.5'),
    rect(2.5, 9, 19, 4, R(1, p, 2)),
    poly(
      [
        [9, 9],
        [11, 3.5],
        [13, 3.5],
        [15, 9],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M7 18c1.2-1 2.2-1 3.3 0s2.2 1 3.4 0 2.2-1 3.3 0'),
  ],
  drillship: (p) => [
    path('M2.5 14h19l-2.5 5.5H5z'),
    poly(
      [
        [9, 14],
        [11, 3.5],
        [13, 3.5],
        [15, 14],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M10 8.5L14 8.5'),
    rect(4, 10.5, 3.5, 3.5, R(1, p, 1.75)),
  ],
  'fpso-vessel': (p) => [
    path('M2.5 14.5L21.5 14.5L19 20.5L4.5 20.5Z'),
    rect(4, 10, 4, 4.5, R(1, p, 2)),
    pline(
      [
        [10.5, 14.5],
        [10.5, 11],
        [14, 11],
        [14, 14.5],
      ],
      [0, 1.5, 1.5, 0],
      p,
    ),
    path('M18 14.5L18 7.5'),
    path('M18 7.5C16.5 6.5 16.5 5.5 18 4C19.5 5.5 19.5 6.5 18 7.5Z'),
  ],
  'christmas-tree-wellhead': (p) => [
    rect(9.5, 7.5, 5, 8.5, R(1.5, p, 2.5)),
    path('M12 3L12 7.5'),
    path('M9 3L15 3'),
    path('M9.5 11.5h-5M4.5 8.5v6'),
    path('M14.5 11.5h5M19.5 8.5v6'),
    path('M12 16L12 19'),
    rect(7, 19, 10, 2.5, R(1, p, 1.25)),
  ],
  'blowout-preventer': (p) => [
    rect(5, 3.5, 14, 3, R(1, p, 1.5)),
    rect(7, 6.5, 10, 5, R(1.5, p, 2.5)),
    rect(7, 11.5, 10, 5, R(1.5, p, 2.5)),
    rect(5, 16.5, 14, 4, R(1, p, 2)),
    path('M2.5 9L7 9'),
    path('M17 9L21.5 9'),
    path('M2.5 14L7 14'),
    path('M17 14L21.5 14'),
  ],
  'drill-pipe-stack': (p) => [
    round(7, 16.5, 3.5, p),
    round(17, 16.5, 3.5, p),
    round(12, 8, 3.5, p),
    dot(7, 16.5),
    dot(17, 16.5),
    dot(12, 8),
  ],
  'tricone-bit': (p) => [
    rect(9, 4, 6, 4, R(1, p, 2)),
    poly(
      [
        [9, 8],
        [15, 8],
        [19, 13],
        [5, 13],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    poly(
      [
        [2.5, 15.5],
        [8.5, 14.5],
        [7, 22.5],
      ],
      [1.5, 1.5, 1.5],
      p,
    ),
    poly(
      [
        [15.5, 14.5],
        [21.5, 15.5],
        [17, 22.5],
      ],
      [1.5, 1.5, 1.5],
      p,
    ),
    poly(
      [
        [10.5, 16],
        [13.5, 16],
        [12, 19.5],
      ],
      [0.5, 0.5, 0.5],
      p,
    ),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'drilling-derrick': P(5, ['drill'], rattle(ALL, [12, 21], 0.8)),
  'offshore-platform': P(6, ['bob'], on(5, [12, 19.5], wave(1, { n: 2, x: 1 })), lift(3, [8.46, 10.5], 0.8)),
  'jackup-rig': P(5, ['raise'], lift([2, 3], [12, 8.25], 1.5)),
  drillship: P(4, ['bob'], swing(ALL, [12, 19.5], 4)),
  'fpso-vessel': P(5, ['flare'], flicker(4, [18, 7.5])),
  'christmas-tree-wellhead': P(7, ['turn'], press(3, [7, 11.5], 1), press(4, [17, 11.5], 1)),
  'blowout-preventer': P(8, ['clamp'], press([4, 6], [4.75, 11.5], 1), press([5, 7], [19.25, 11.5], 1)),
  'drill-pipe-stack': P(6, ['roll'], lift([2, 5], [12, 8], 1.2)),
  'tricone-bit': P(5, ['bore'], rattle(ALL, [12, 12.01], 1)),
}
