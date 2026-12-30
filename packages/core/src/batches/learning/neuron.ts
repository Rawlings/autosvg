// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, on, P, type PoseSpec, pop, pulse, swing } from '../../poses/dsl.ts'
import { dot, path, poly, type Recipe, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  neuron: 'learning',
  'test-tube': 'learning',
  'petri-dish': 'learning',
  dna: 'learning',
  virus: 'learning',
  bacteria: 'learning',
}

export const recipes: Record<string, Recipe> = {
  neuron: (p) => [
    round(8.5, 8.5, 3, p),
    path(
      'M6.4 6.4L4.7 4.7M4.7 4.7L4.7 2.9M4.7 4.7L2.9 4.7M9.7 5.7L10.6 4.2L10 3M10.6 4.2L12.4 3.7M5.7 9.7L4.2 10.6L3 10M4.2 10.6L3.7 12.4',
    ),
    path('M10.62 10.62L11.7 11.7M18.5 18.5L21.3 18.5M18.5 18.5L18.5 21.3M18.5 18.5L18 18'),
    poly(
      [
        [12.56, 10.83],
        [15.39, 13.65],
        [13.62, 15.42],
        [10.8, 12.59],
      ],
      [1.2, 1.2, 1.2, 1.2],
      p,
    ),
    poly(
      [
        [15.96, 14.37],
        [18.79, 17.19],
        [17.02, 18.96],
        [14.2, 16.13],
      ],
      [1.2, 1.2, 1.2, 1.2],
      p,
    ),
    dot(8.5, 8.5),
  ],
  'test-tube': () => [
    path('M14.89 4.87L4.99 14.77C3.79 15.97 3.79 17.81 4.99 19.01S8.03 20.21 9.23 19.01L19.13 9.11'),
    path('M13.83 3.81L20.19 10.17'),
    path('M5.8 14L14.2 14'),
    dot(8, 17),
    dot(11, 16),
  ],
  'petri-dish': (p) => [
    path('M2.5 10.5C2.5 7.2 6.8 4.5 12 4.5S21.5 7.2 21.5 10.5S17.2 16.5 12 16.5S2.5 13.8 2.5 10.5Z'),
    path('M2.5 10.5L2.5 13C2.5 16.3 6.8 19 12 19S21.5 16.3 21.5 13L21.5 10.5'),
    round(8.5, 10, 1.5, p),
    dot(13.5, 8.5),
    round(15.5, 11.5, 1, p),
    dot(11, 13),
  ],
  dna: () => [
    path('M6 3C6 7.5 18 7.5 18 12S6 16.5 6 21'),
    path('M18 3C18 7.5 6 7.5 6 12S18 16.5 18 21'),
    path('M6.47 4.45L17.53 4.45'),
    path('M6.6 10.4L17.4 10.4'),
    path('M6.6 13.6L17.4 13.6'),
    path('M6.47 19.55L17.53 19.55'),
  ],
  virus: (p) => [
    round(12, 12, 5.5, p),
    path(
      'M12 6.5V3M12 17.5V21M6.5 12H3M17.5 12H21M8.1 8.1L5.6 5.6M15.9 15.9L18.4 18.4M15.9 8.1L18.4 5.6M8.1 15.9L5.6 18.4',
    ),
    dot(10, 10.5),
    dot(14, 13.5),
  ],
  bacteria: (p) => [
    poly(
      [
        [15.91, 2.43],
        [21.57, 8.09],
        [13.09, 16.57],
        [7.43, 10.91],
      ],
      [4, 4, 4, 4],
      p,
    ),
    path('M13.1 5.3L11.7 3.9M10.3 8.1L8.9 6.7M18.7 10.9L20.1 12.3M15.9 13.7L17.3 15.1M18.7 5.3L20.1 3.9'),
    path('M10.25 13.75C8 13.5 8.5 16.5 6.9 17.1S5.75 20.75 3.5 20.5'),
    dot(13.5, 10.5),
    dot(16, 8),
  ],
}

export const poses: Record<string, PoseSpec> = {
  neuron: P(6, ['pulse'], pop(ALL, [8.7, 8.7], 0.06)),
  'test-tube': P(5, ['shake'], swing(ALL, [12.14, 3.81], 6)),
  'petri-dish': P(6, ['grow'], pop(2, [8.5, 10], 0.2)),
  dna: P(
    6,
    ['twist'],
    on(ALL, [12, 12], pulse(1, { t: 0, w: 0.65, h: -0.2 }), pulse(1, { t: 0.45, w: 0.55, h: 0.08 })),
  ),
  virus: P(4, ['spin'], swing(ALL, [12, 12], 20)),
  bacteria: P(5, ['wriggle'], swing(ALL, [11.8, 12.21], 10)),
}
