// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, press, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  turnbuckle: 'industry',
  'wire-rope-thimble': 'industry',
  'lifting-sling': 'industry',
  'spreader-beam': 'industry',
  'vacuum-lifter': 'industry',
  'lifting-magnet': 'industry',
  'gantry-crane': 'industry',
  'jib-crane': 'industry',
  'overhead-crane': 'industry',
  'welding-table': 'industry',
}

export const recipes: Record<string, Recipe> = {
  turnbuckle: (p) => [
    rect(7.5, 8, 9, 8, R(2, p, 4)),
    round(4, 12, 1.5, p),
    round(20, 12, 1.5, p),
    path('M5.5 12L10 12'),
    path('M14 12L18.5 12'),
  ],
  'wire-rope-thimble': (p) => [
    path('M10.05 14.11C7 11.5 6 10 6 8C6 0.5 18 0.5 18 8C18 10 17 11.5 13.95 14.11'),
    rect(9.5, 14, 5, 3.5, R(1, p, 1.75)),
    path('M11 17.5L11 21.5'),
    path('M13 17.5L13 21.5'),
    round(12, 8, 2.5, p),
  ],
  'lifting-sling': (p) => [
    round(12, 4.5, 2, p),
    path('M11.11 6.29L4.5 14'),
    path('M12.89 6.29L19.5 14'),
    rect(3, 14, 18, 7, R(1.5, p, 3.5)),
  ],
  'spreader-beam': (p) => [
    round(12, 5, 1.5, p),
    path('M12 6.5L4 12'),
    path('M12 6.5L20 12'),
    rect(2.5, 12, 19, 3.5, R(1, p, 1.75)),
    pline(
      [
        [5.5, 15.5],
        [5.5, 20.5],
        [8, 20.5],
      ],
      [0, 1, 0],
      p,
    ),
    pline(
      [
        [18.5, 15.5],
        [18.5, 20.5],
        [16, 20.5],
      ],
      [0, 1, 0],
      p,
    ),
  ],
  'vacuum-lifter': (p) => [
    path('M12 5.5L12 10'),
    rect(3, 10, 18, 3, R(1, p, 1.5)),
    poly(
      [
        [6, 15.5],
        [8, 15.5],
        [10, 19],
        [4, 19],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    poly(
      [
        [16, 15.5],
        [18, 15.5],
        [20, 19],
        [14, 19],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M7 13L7 15.5'),
    path('M17 13L17 15.5'),
  ],
  'lifting-magnet': (p) => [
    round(12, 4.5, 2, p),
    path('M11.11 6.29L6 11.5'),
    path('M12.89 6.29L18 11.5'),
    path('M6 11.5L18 11.5C20.5 11.5 21.5 13.5 21.5 16L2.5 16C2.5 13.5 3.5 11.5 6 11.5Z'),
    rect(5, 19, 14, 2.5, R(0.5, p, 1.25)),
  ],
  'gantry-crane': (p) => [
    rect(2.5, 3, 19, 3.5, R(0.5, p, 1.75)),
    path('M2.5 21L5 6.5L7.5 21'),
    path('M16.5 21L19 6.5L21.5 21'),
    path('M12 6.5L12 11'),
    path('M12 11L12 12C15 13 14 16.5 12 16.5S10 15 10.5 14.5'),
  ],
  'jib-crane': (p) => [
    path('M5 21L5 5.5'),
    path('M2.5 21L8 21'),
    rect(5, 4, 16.5, 3, R(0.5, p, 1.5)),
    path('M5 13L12 7'),
    path('M17.5 7L17.5 12.5'),
    path('M17.5 12.5L17.5 13.5C20.5 14.5 20 18 17.5 18S15.5 16.5 16 16'),
  ],
  'overhead-crane': (p) => [
    path('M3 3L3 9'),
    path('M21 3L21 9'),
    rect(3, 4, 18, 3.5, R(0.5, p, 1.75)),
    rect(9, 7.5, 6, 4, R(1, p, 2)),
    path('M12 11.5L12 14.5'),
    path('M12 14.5L12 15.5C15.5 16.5 15 21 12 21S9.5 19 10 18.5'),
  ],
  'welding-table': (p) => [
    rect(2.5, 5.5, 19, 5, R(1, p, 2.5)),
    dot(6, 8),
    dot(10, 8),
    dot(14, 8),
    dot(18, 8),
    path('M5 10.5L5 18.5'),
    path('M19 10.5L19 18.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  turnbuckle: P(5, ['turn'], press([1, 2, 3, 4], [12, 12], 0.8)),
  'wire-rope-thimble': P(5, ['sway'], swing(ALL, [12, 2.38], 6)),
  'lifting-sling': P(4, ['sway'], swing(ALL, [12, 2.5], 6)),
  'spreader-beam': P(6, ['sway'], swing(ALL, [12, 3.5], 5)),
  'vacuum-lifter': P(6, ['lift'], lift(ALL, [12, 12.25], 1)),
  'lifting-magnet': P(5, ['attract'], press(4, [12, 20.25], 1.2)),
  'gantry-crane': P(5, ['hoist'], swing([3, 4], [12.06, 6.5], 10)),
  'jib-crane': P(6, ['hoist'], swing([4, 5], [17.58, 7], 10)),
  'overhead-crane': P(6, ['travel'], rattle([3, 4, 5], [12, 14.25], 2)),
  'welding-table': P(7, ['settle'], press(ALL, [12, 18.5], 0.8)),
}
