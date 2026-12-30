// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, press, swing } from '../../poses/dsl.ts'
import { path, pline, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'pex-coil': 'industry',
  'manifold-block': 'industry',
  'radiator-key': 'industry',
  'boiler-pressure-dial': 'industry',
}

export const recipes: Record<string, Recipe> = {
  'pex-coil': (p) => [
    round(11.5, 11.5, 8.5, p),
    round(11.5, 11.5, 4.5, p),
    path('M11.5 20L21.5 20'),
    path('M11.5 3L11.5 7'),
  ],
  'manifold-block': (p) => [
    rect(3.5, 9.5, 17, 5, R(1.5, p, 2.5)),
    path('M7 9.5L7 5M12 9.5L12 5M17 9.5L17 5'),
    path('M5.5 5L8.5 5M10.5 5L13.5 5M15.5 5L18.5 5'),
    path('M7 14.5L7 20'),
    path('M12 14.5L12 20'),
    path('M17 14.5L17 20'),
  ],
  'radiator-key': (p) => [
    rect(4.5, 3, 15, 8, R(4, p, 4)),
    round(12, 7, 1.5, p),
    pline(
      [
        [9.5, 11],
        [9.5, 21],
        [14.5, 21],
        [14.5, 11],
      ],
      [0, 1, 1, 0],
      p,
    ),
    path('M12 17.5L12 21'),
  ],
  'boiler-pressure-dial': (p) => [
    round(12, 11, 8.5, p),
    path('M12 11L15.5 7.5'),
    path('M7 11L8.5 11'),
    path('M12 5L12 6.5'),
    path('M14.5 15.5C15.8 14.8 16.6 13.8 17 12.5'),
    pline(
      [
        [10.5, 19.37],
        [10.5, 21.5],
        [13.5, 21.5],
        [13.5, 19.37],
      ],
      [0, 0.5, 0.5, 0],
      p,
    ),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'pex-coil': P(4, ['turn'], swing([0, 1, 2, 3], [11.5, 11.5], 8)),
  'manifold-block': P(6, ['turn'], press([1, 2], [12, 9.5], 1)),
  'radiator-key': P(4, ['turn'], swing(ALL, [12, 12], 15)),
  'boiler-pressure-dial': P(6, ['turn'], swing(1, [12, 11], 25)),
}
