// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, press, rattle, swing } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'finned-tube': 'industry',
  'expansion-valve': 'industry',
  'capillary-coil': 'industry',
  'refrigerant-cylinder': 'industry',
  'filter-panel': 'industry',
  'bag-filter': 'industry',
  'pleated-filter': 'industry',
  'ductwork-tee': 'industry',
  'underfloor-heating-loop': 'industry',
}

export const recipes: Record<string, Recipe> = {
  'finned-tube': (p) => [
    rect(2.5, 9.5, 19, 5, R(1, p, 2.5)),
    path('M6 9.5v-5M10 9.5v-5M14 9.5v-5M18 9.5v-5'),
    path('M6 14.5v5M10 14.5v5M14 14.5v5M18 14.5v5'),
  ],
  'expansion-valve': () => [
    path('M3 11L12 16L3 21Z'),
    path('M21 11L12 16L21 21Z'),
    path('M12 16L12 8'),
    path('M7 8c0-6.5 10-6.5 10 0z'),
  ],
  'capillary-coil': () => [path('M2.5 17c4 0 7-3 7-7s-4.5-4-4.5 0 3 7 7 7 7-3 7-7-4.5-4-4.5 0 3 7 7 7')],
  'refrigerant-cylinder': (p) => [
    rect(6, 6.5, 12, 15, R(4, p, 6)),
    path('M9 6.62L9 2.5L15 2.5L15 6.62'),
    path('M12 6.5v-2'),
    path('M12 11v7M9 12.75l6 3.5M15 12.75l-6 3.5'),
  ],
  'filter-panel': (p) => [
    rect(3, 3, 18, 18, R(2, p, 9)),
    poly(
      [
        [12, 6.5],
        [17.5, 12],
        [12, 17.5],
        [6.5, 12],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M7 7l10 10M17 7L7 17'),
  ],
  'bag-filter': (p) => [
    rect(2.5, 3, 19, 4, R(1, p, 2)),
    path('M3.5 7v11c0 4.5 5.67 4.5 5.67 0 0 4.5 5.66 4.5 5.66 0 0 4.5 5.67 4.5 5.67 0V7'),
    path('M9.17 7v11M14.83 7v11'),
  ],
  'pleated-filter': (p) => [rect(3, 4, 18, 16, R(1.5, p, 8)), path('M6 4L9 20L12 4L15 20L18 4')],
  'ductwork-tee': (p) => [
    path('M3.5 5.5L20.5 5.5'),
    pline(
      [
        [3.5, 11.5],
        [9, 11.5],
        [9, 20.5],
      ],
      [0, 0.5, 0],
      p,
    ),
    pline(
      [
        [15, 20.5],
        [15, 11.5],
        [20.5, 11.5],
      ],
      [0, 0.5, 0],
      p,
    ),
    path('M3.5 4v9M20.5 4v9'),
    path('M7.5 20.5h9'),
  ],
  'underfloor-heating-loop': (p) => [
    rect(3, 3, 18, 18, R(2, p, 9)),
    path('M7 21V8c0-2.75 3.33-2.75 3.33 0v8c0 2.75 3.34 2.75 3.34 0V8c0-2.75 3.33-2.75 3.33 0v13'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'finned-tube': P(3, ['pulse'], pop(ALL, [12, 12], 0.06)),
  'expansion-valve': P(4, ['press'], press([2, 3], [12, 3.13], 1)),
  'capillary-coil': P(1, ['flow'], rattle(ALL, [12, 12], 0.8)),
  'refrigerant-cylinder': P(4, ['hum'], rattle(ALL, [12, 21.5], 0.8)),
  'filter-panel': P(3, ['pulse'], pop(1, [12, 12], 0.12)),
  'bag-filter': P(3, ['sway'], swing([1, 2], [12, 7], 5)),
  'pleated-filter': P(2, ['flow'], lift(1, [18, 12], 1)),
  'ductwork-tee': P(5, ['flow'], lift(ALL, [12, 4], 1)),
  'underfloor-heating-loop': P(2, ['flow'], rattle(1, [12, 13.47], 0.8)),
}
