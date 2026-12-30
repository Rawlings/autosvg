// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { lift, on, P, type PoseSpec, pop, pulse, wave } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'yogurt-incubator': 'appliances',
  'ice-shaver': 'appliances',
  'donut-maker': 'appliances',
}

export const recipes: Record<string, Recipe> = {
  'yogurt-incubator': (p) => [
    path('M3.8 14.5C3.5 0.5 20.5 0.5 20.2 14.5'),
    rect(3, 14.5, 18, 6.5, R(2, p, 3.25)),
    rect(8, 9, 3, 5.5, R(1, p, 1.5)),
    rect(13, 9, 3, 5.5, R(1, p, 1.5)),
    dot(12, 18),
  ],
  'ice-shaver': (p) => [
    rect(4.5, 5, 15, 5, R(2, p, 2.5)),
    path('M6.5 10L6.5 19'),
    rect(4.5, 19, 15, 2.5, R(1, p, 1.25)),
    poly(
      [
        [10, 15.5],
        [18, 15.5],
        [16.8, 19],
        [11.2, 19],
      ],
      [0.8, 0.8, 0.8, 0.8],
      p,
    ),
    path('M10 15.5C10 11 18 11 18 15.5Z'),
    pline(
      [
        [12, 5],
        [12, 2.5],
        [17.5, 2.5],
      ],
      [0, 1, 0],
      p,
    ),
  ],
  'donut-maker': (p) => [
    round(12, 7.5, 5, p),
    round(12, 7.5, 1.5, p),
    rect(2.5, 15, 15.5, 3, R(1.5, p, 1.5)),
    rect(2.5, 18, 15.5, 3.5, R(1.5, p, 1.75)),
    path('M18 16.5L21.5 16.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'yogurt-incubator': P(5, ['lift'], lift(0, [12, 14.5], 1)),
  'ice-shaver': P(
    6,
    ['spin'],
    on(5, [12, 4], wave(1, { n: 3, h: 0.6 })),
    on(4, [14, 15.5], pulse(1, { t: 0.4, w: 0.6, y: -0.8 })),
  ),
  'donut-maker': P(5, ['pop'], pop([0, 1], [12, 12.5], 0.12)),
}
