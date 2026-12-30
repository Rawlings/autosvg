// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, press, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'core-tube': 'industry',
  'veneer-lathe': 'industry',
  'chipboard-panel': 'industry',
  'log-deck': 'industry',
  'timber-grapple': 'industry',
  'kiln-cart': 'industry',
  'paper-cutter-blade': 'industry',
  'parent-roll': 'industry',
  'pulp-bale': 'industry',
}

export const recipes: Record<string, Recipe> = {
  'core-tube': () => [
    path('M13.3 4.3A4.5 3.2 45 1 1 19.7 10.7A4.5 3.2 45 1 1 13.3 4.3Z'),
    path('M14.7 5.7A2.5 1.5 45 1 1 18.3 9.3A2.5 1.5 45 1 1 14.7 5.7Z'),
    path('M13.3 4.3L4.3 13.3C3.05 14.55 3.45 17 5.25 18.75C7 20.5 9.45 20.95 10.7 19.7L19.7 10.7'),
  ],
  'veneer-lathe': (p) => [
    round(9, 9.5, 6.5, p),
    round(9, 9.5, 1.5, p),
    poly(
      [
        [5, 16],
        [21.5, 16],
        [21.5, 21],
        [10, 21],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    dot(13, 18.5),
    dot(18, 18.5),
    path('M15.5 9.5C15.5 12 17.5 12.5 21.5 12.5'),
  ],
  'chipboard-panel': () => [
    path('M2.5 10L12 4.5L21.5 10L12 15.5Z'),
    path('M2.5 10L2.5 14L12 19.5L21.5 14L21.5 10'),
    path('M12 15.5L12 19.5'),
    path('M7 10L9 10.5'),
    path('M12 8L13.5 9'),
    path('M15.5 11L17 10'),
    path('M11 12.5L13 12.5'),
  ],
  'log-deck': (p) => [
    round(6, 8, 3, p),
    round(12, 8, 3, p),
    round(18, 8, 3, p),
    path('M2.5 11L21.5 11'),
    path('M5 11L5 19'),
    path('M19 11L19 19'),
    path('M5 15L19 15'),
  ],
  'timber-grapple': (p) => [
    path('M12 2.5L12 6'),
    round(12, 7.5, 1.5, p),
    pline(
      [
        [11, 8.5],
        [4.5, 12.5],
        [4.5, 17],
        [9, 21],
      ],
      [0, 2.5, 2.5, 0],
      p,
    ),
    pline(
      [
        [13, 8.5],
        [19.5, 12.5],
        [19.5, 17],
        [15, 21],
      ],
      [0, 2.5, 2.5, 0],
      p,
    ),
    round(12, 15.5, 4, p),
  ],
  'kiln-cart': (p) => [
    rect(4, 4, 16, 4, R(1, p, 2)),
    rect(4, 10, 16, 4, R(1, p, 2)),
    path('M2.5 16.5L21.5 16.5'),
    round(7, 19, 2, p),
    round(17, 19, 2, p),
    path('M6 8L6 10'),
    path('M18 8L18 10'),
  ],
  'paper-cutter-blade': (p) => [
    rect(3, 15, 18, 5.5, R(1, p, 2.75)),
    path('M7 15L7 20.5'),
    path('M7 15L19 4C19.5 7.5 17 12 7 15Z'),
    path('M19 4L21 2.5'),
  ],
  'parent-roll': (p) => [
    round(9, 10, 6.5, p),
    round(9, 10, 2, p),
    path('M9 3.5L17 3.5C20 3.5 21.5 6.5 21.5 10L21.5 21.5L15.5 21.5L15.5 10'),
  ],
  'pulp-bale': (p) => [
    poly(
      [
        [2.5, 10],
        [16, 10],
        [16, 20],
        [2.5, 20],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M2.79 10.29L8 4.5L21.5 4.5L15.71 10.29'),
    path('M21.5 4.5L21.5 14.5L15.71 19.71'),
    path('M12 4.5L6.5 10L6.5 20'),
    path('M17 4.5L11.5 10L11.5 20'),
    path('M16 13.5L21.5 8'),
    path('M16 17L21.5 11.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'core-tube': P(3, ['swing'], swing(ALL, [12, 11.99], 6)),
  'veneer-lathe': P(6, ['swing'], swing([0, 1], [9, 9.5], 8)),
  'chipboard-panel': P(7, ['lift'], lift(ALL, [12, 19.5], 1)),
  'log-deck': P(7, ['rattle'], rattle([0, 1, 2], [12, 8], 0.8)),
  'timber-grapple': P(5, ['swing'], swing(ALL, [12, 2.5], 6)),
  'kiln-cart': P(7, ['rattle'], rattle(ALL, [12, 21], 0.8)),
  'paper-cutter-blade': P(4, ['press'], press([2, 3], [7, 15], 1)),
  'parent-roll': P(3, ['swing'], swing([0, 1], [9, 10], 8)),
  'pulp-bale': P(7, ['press'], press(ALL, [12, 20], 1)),
}
