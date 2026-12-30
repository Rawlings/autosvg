// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { lift, P, type PoseSpec, press } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'pick-and-place-machine': 'industry',
  'reflow-oven': 'industry',
  'wave-solder-machine': 'industry',
}

export const recipes: Record<string, Recipe> = {
  'pick-and-place-machine': (p) => [
    path('M2.5 4L21.5 4'),
    rect(9, 2.5, 6, 6.5, R(1, p, 3)),
    path('M12 9L12 11'),
    rect(9.5, 11, 5, 5, R(0.5, p, 2.5)),
    path('M7 12.5L9.5 12.5M7 14.5L9.5 14.5M14.5 12.5L17 12.5M14.5 14.5L17 14.5'),
    path('M2.5 21.5L21.5 21.5M6.5 19L9 19M15 19L17.5 19'),
  ],
  'reflow-oven': (p) => [
    rect(7, 8.5, 12.5, 9, R(2.5, p, 4.5)),
    path('M2.55 14.5L22 14.5'),
    rect(2.5, 12, 3, 2.5, R(0.5, p, 1.25)),
    path('M11 2.5C10 3.8 12 4.7 11 6M16 2.5C15 3.8 17 4.7 16 6'),
    path('M9.5 17.5L9.5 21M17 17.5L17 21'),
  ],
  'wave-solder-machine': (p) => [
    pline(
      [
        [3, 14],
        [3, 21],
        [21, 21],
        [21, 14],
      ],
      [0, 1.5, 1.5, 0],
      p,
    ),
    path('M3 17.5C7 17.5 8 12 12 12S17 17.5 21 17.5'),
    poly(
      [
        [2.99, 7.89],
        [20.6, 4.15],
        [21.12, 6.6],
        [3.51, 10.34],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    poly(
      [
        [7.74, 3.82],
        [14.59, 2.36],
        [15.22, 5.29],
        [8.37, 6.75],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M10.36 8.88L11.05 12.11M14.27 8.05L14.89 10.99'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'pick-and-place-machine': P(6, ['press'], press([2, 3, 4], [12, 12.5], 1.2)),
  'reflow-oven': P(5, ['slide'], lift(2, [4, 13.25], 1)),
  'wave-solder-machine': P(5, ['slide'], lift([2, 3, 4], [12.05, 7.28], -1)),
}
