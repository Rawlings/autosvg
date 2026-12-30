// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, press } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  blastocyst: 'medical',
  morula: 'medical',
  'egg-retrieval-needle': 'medical',
  'nitrogen-tank': 'medical',
  'microinjection-pipette': 'medical',
  'incubator-dish': 'medical',
  'conception-calendar': 'medical',
}

export const recipes: Record<string, Recipe> = {
  blastocyst: (p) => [
    round(12, 12, 9.5, p),
    round(9.5, 8.5, 2.5, p),
    round(14.5, 8.5, 2.5, p),
    round(12, 12.5, 2.5, p),
  ],
  morula: (p) => [
    round(12, 12, 9.5, p),
    round(9.5, 9.5, 2.5, p),
    round(14.5, 9.5, 2.5, p),
    round(9.5, 14.5, 2.5, p),
    round(14.5, 14.5, 2.5, p),
  ],
  'egg-retrieval-needle': (p) => [
    round(8.5, 15.5, 6, p),
    round(7.5, 16.5, 2, p),
    path('M10 14L14.5 9.49'),
    poly(
      [
        [17.28, 3.79],
        [20.46, 6.97],
        [16.22, 11.21],
        [13.04, 8.03],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M18.87 5.38L21 3.25'),
  ],
  'nitrogen-tank': (p) => [
    rect(5.5, 8.5, 13, 13, R(4, p, 6.5)),
    rect(9.5, 5, 5, 3.5, R(0.5, p, 1.75)),
    path('M8 2.5L16 2.5'),
    path('M12 12L12 18'),
    path('M9.4 13.5L14.6 16.5'),
    path('M9.4 16.5L14.6 13.5'),
  ],
  'microinjection-pipette': (p) => [
    round(11.5, 12, 5.5, p),
    dot(9.5, 10),
    rect(2.5, 10.5, 3.5, 3, R(0.5, p, 1.5)),
    path('M21.5 12L12.5 12'),
    path('M18 9.5L18 14.5'),
  ],
  'incubator-dish': (p) => [
    path('M2.5 10C2.5 7.2 6.7 5 12 5S21.5 7.2 21.5 10S17.3 15 12 15S2.5 12.8 2.5 10Z'),
    path('M2.5 10L2.5 14C2.5 16.8 6.7 19 12 19S21.5 16.8 21.5 14L21.5 10'),
    round(7.5, 10, 1, p),
    round(12, 9, 1, p),
    round(16.5, 10, 1, p),
  ],
  'conception-calendar': (p) => [
    rect(3.5, 4.5, 17, 17, R(2.5, p, 8.5)),
    path('M3.5 9.5L20.5 9.5'),
    path('M8 2.5L8 6'),
    path('M16 2.5L16 6'),
    round(14.5, 15, 3, p),
    path('M11.5 15.5C10 15.5 10 17.5 8.5 17.5S7 16 6.5 16.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  blastocyst: P(4, ['pulse'], pop(ALL, [12, 12], 0.08)),
  morula: P(5, ['pulse'], pop([1, 2, 3, 4], [12, 12], 0.12)),
  'egg-retrieval-needle': P(5, ['press'], press([2, 3, 4], [15.5, 8.63], 1)),
  'nitrogen-tank': P(6, ['rattle'], lift(2, [12, 2.5], 1)),
  'microinjection-pipette': P(5, ['press'], press([3, 4], [17, 12], 1)),
  'incubator-dish': P(5, ['pulse'], pop([2, 3, 4], [12, 9.5], 0.2)),
  'conception-calendar': P(6, ['pulse'], pop(4, [14.5, 15], 0.15)),
}
