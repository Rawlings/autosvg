// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, press, rattle } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  juicer: 'appliances',
  'tea-urn': 'appliances',
  'citrus-press-machine': 'appliances',
}

export const recipes: Record<string, Recipe> = {
  juicer: (p) => [
    poly(
      [
        [3.5, 13],
        [4.5, 9.5],
        [13.5, 9.5],
        [14.5, 13],
        [14.5, 21],
        [3.5, 21],
      ],
      [1.5, 1.5, 1.5, 1.5, 1.5, 1.5],
      p,
    ),
    rect(6.5, 4.5, 5, 5, R(1, p, 2.5)),
    path('M9 4.5L9 2.5'),
    path('M7 2.5L11 2.5'),
    pline(
      [
        [14.5, 13.5],
        [19, 13.5],
        [19, 15.5],
      ],
      [0, 1, 0],
      p,
    ),
    poly(
      [
        [16.5, 15.5],
        [21.5, 15.5],
        [20.5, 21],
        [17.5, 21],
      ],
      [1, 1, 1, 1],
      p,
    ),
    round(9, 16.5, 2, p),
  ],
  'tea-urn': (p) => [
    rect(6, 7, 12, 12, R(2, p, 6)),
    path('M8 7C8.5 4.5 15.5 4.5 16 7'),
    round(12, 4, 1, p),
    path('M6 10L3.5 10L3.5 13M18 10L20.5 10L20.5 13'),
    round(12, 12.5, 1.5, p),
    path('M12 14L12 16.5'),
    path('M8 19L7 21.5M16 19L17 21.5'),
  ],
  'citrus-press-machine': (p) => [
    path('M4 21L21 21'),
    path('M18 21L18 6'),
    path('M18 6L4 3'),
    path('M7 12C7 7 15 7 15 12Z'),
    path('M11 8.25L11 4.52'),
    poly(
      [
        [7.5, 15],
        [14.5, 15],
        [13, 21],
        [9, 21],
      ],
      [1, 1, 1, 1],
      p,
    ),
  ],
}

export const poses: Record<string, PoseSpec> = {
  juicer: P(7, ['press'], press([1, 2, 3], [9, 6], 1)),
  'tea-urn': P(7, ['rattle'], rattle(ALL, [12, 21.5], 0.9)),
  'citrus-press-machine': P(6, ['press'], press([2, 3, 4], [18, 6], 1)),
}
