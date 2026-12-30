// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { on, P, type PoseSpec, pop, press, pulse, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, poly, type Recipe, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'therapy-couch': 'health',
  'therapy-armchair': 'health',
  'speech-bubble-heart': 'health',
  'tangled-thoughts': 'health',
  'untangling-line': 'health',
  'head-with-heart': 'health',
  'head-with-gear': 'health',
  'head-with-cloud': 'health',
}

export const recipes: Record<string, Recipe> = {
  'therapy-couch': () => [
    path(
      'M2.5 5.5C5 5 6 7 6.5 9.5S8 12.5 10 12.5L19 12.5A2.5 2.5 0 0 1 21.5 15L21.5 15.5L6.5 15.5C4 15.5 3 10.5 2.5 5.5Z',
    ),
    path('M6 15.5L5 19'),
    path('M19 15.5L20 19'),
  ],
  'therapy-armchair': () => [
    path('M6.5 13L6.5 7A4 4 0 0 1 10.5 3L13.5 3A4 4 0 0 1 17.5 7L17.5 13'),
    path('M6.5 14.5L6.5 13A2 2 0 0 0 2.5 13L2.5 18.5L21.5 18.5L21.5 13A2 2 0 0 0 17.5 13L17.5 14.5Z'),
    path('M5 18.5L4.5 21.5'),
    path('M19 18.5L19.5 21.5'),
  ],
  'speech-bubble-heart': () => [
    path(
      'M5 3.5L19 3.5A2.5 2.5 0 0 1 21.5 6L21.5 16A2.5 2.5 0 0 1 19 18.5L11 18.5L6 21.5L6 18.5L5 18.5A2.5 2.5 0 0 1 2.5 16L2.5 6A2.5 2.5 0 0 1 5 3.5Z',
    ),
    path('M12 15S7.5 12.4 7.5 9.3A2.3 2.3 0 0 1 12 8.5A2.3 2.3 0 0 1 16.5 9.3C16.5 12.4 12 15 12 15Z'),
  ],
  'tangled-thoughts': (p) => [
    path('M7 16.5A4.5 4.5 0 0 1 5 8A5 5 0 0 1 12 3A5 5 0 0 1 19 8A4.5 4.5 0 0 1 17 16.5Z'),
    path('M7.5 11C8.5 7.5 14.5 8 14 11S9 14 9.5 11S15.5 7.5 16.5 10S14.5 14 13 12.5'),
    round(6.5, 19.5, 1, p),
    dot(3.5, 20.5),
  ],
  'untangling-line': () => [
    path(
      'M21.5 13.5L15.5 13.5C12.5 13.5 12.5 6.5 7.5 6.5S1.5 12.5 4.5 14.5S12.5 15 12.5 11.5S9 6.5 7 8.5S5 15.5 8.5 17S14.5 16.5 14.5 14',
    ),
  ],
  'head-with-heart': () => [
    path(
      'M7.5 21.5L7.5 17.7C5 16 3.5 13.5 3.5 10.5C3.5 6 7 2.8 11.5 2.8S19 6 19 10L20.8 13.5L19 14.3L19 16.8C19 18 18 18.8 16.8 18.8L14.5 18.8L14.5 21.5',
    ),
    path('M11 14S7 11.7 7 9A2 2 0 0 1 11 8.3A2 2 0 0 1 15 9C15 11.7 11 14 11 14Z'),
  ],
  'head-with-gear': (p) => [
    path(
      'M7.5 21.5L7.5 17.7C5 16 3.5 13.5 3.5 10.5C3.5 6 7 2.8 11.5 2.8S19 6 19 10L20.8 13.5L19 14.3L19 16.8C19 18 18 18.8 16.8 18.8L14.5 18.8L14.5 21.5',
    ),
    poly(
      [
        [9.88, 7.22],
        [10.03, 5.81],
        [11.97, 5.81],
        [12.12, 7.22],
        [12.85, 7.64],
        [14.14, 7.07],
        [15.11, 8.74],
        [13.97, 9.58],
        [13.97, 10.42],
        [15.11, 11.26],
        [14.14, 12.93],
        [12.85, 12.36],
        [12.12, 12.78],
        [11.97, 14.19],
        [10.03, 14.19],
        [9.88, 12.78],
        [9.15, 12.36],
        [7.86, 12.93],
        [6.89, 11.26],
        [8.03, 10.42],
        [8.03, 9.58],
        [6.89, 8.74],
        [7.86, 7.07],
        [9.15, 7.64],
      ],
      [
        0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3,
        0.3, 0.3,
      ],
      p,
    ),
    round(11, 10, 1, p),
  ],
  'head-with-cloud': () => [
    path(
      'M7.5 21.5L7.5 17.7C5 16 3.5 13.5 3.5 10.5C3.5 6 7 2.8 11.5 2.8S19 6 19 10L20.8 13.5L19 14.3L19 16.8C19 18 18 18.8 16.8 18.8L14.5 18.8L14.5 21.5',
    ),
    path('M8.5 13A2.5 2.5 0 0 1 8.5 8A3.5 3.5 0 0 1 15 9A2 2 0 0 1 14.5 13Z'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'therapy-couch': P(3, ['press'], press([0, 1, 2], [12, 19], 1)),
  'therapy-armchair': P(4, ['press'], press([0, 1], [12, 18.5], 1)),
  'speech-bubble-heart': P(2, ['pop'], pop(1, [12, 11], 0.15)),
  'tangled-thoughts': P(4, ['rattle'], rattle(1, [12, 10], 0.9)),
  'untangling-line': P(1, ['unwind'], pop(0, [21.5, 13.5], 0.05)),
  'head-with-heart': P(2, ['pop'], pop(1, [11, 10.5], 0.18)),
  'head-with-gear': P(3, ['turn'], swing([1, 2], [11, 10], 45)),
  'head-with-cloud': P(
    2,
    ['drift'],
    on(1, [11.38, 9.6], pulse(1, { t: 0, w: 0.6, x: 1.2 }), pulse(1, { t: 0.6, w: 0.4, x: -0.5 })),
  ),
}
