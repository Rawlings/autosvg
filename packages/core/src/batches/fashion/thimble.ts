// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, pop, press, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  thimble: 'fashion',
  'pin-cushion': 'fashion',
  'dressmaker-pin': 'fashion',
  'safety-pin': 'fashion',
  'tracing-wheel': 'fashion',
  'french-curve': 'fashion',
  'hip-curve': 'fashion',
  'pattern-piece': 'fashion',
  'dress-form': 'fashion',
}

export const recipes: Record<string, Recipe> = {
  thimble: (p) => [
    path('M7 17.5L7 10C7 5.5 9 3.5 12 3.5S17 5.5 17 10L17 17.5Z'),
    rect(5.5, 17.5, 13, 3.5, R(1.5, p, 1.75)),
    dot(10, 8.5),
    dot(14, 8.5),
    dot(12, 12),
  ],
  'pin-cushion': (p) => [
    path('M3 16C3 11.5 6.5 9 12 9S21 11.5 21 16C21 19.5 17 21.5 12 21.5S3 19.5 3 16Z'),
    path('M7.4 9.75L6.3 6.4M12 9L12 5.5M16.6 9.75L17.7 6.4'),
    round(6, 5, 1.5, p),
    round(12, 4, 1.5, p),
    round(18, 5, 1.5, p),
    path('M12 9C9.5 12 9.5 18.5 12 21.5'),
  ],
  'dressmaker-pin': (p) => [round(17, 7, 3.5, p), path('M14.5 9.5L3.5 20.5')],
  'safety-pin': (p) => [
    round(5, 14, 2.5, p),
    path('M4.5 11.5L18 7.5'),
    path('M5 16.5L21 19'),
    path('M17 5C19.5 4 21.5 6 21.5 8.5S20 12.5 18.5 12S18.5 10 18 7.5S15.5 5.5 17 5Z'),
  ],
  'tracing-wheel': (p) => [
    poly(
      [
        [7.5, 10],
        [8.8, 12.3],
        [11.4, 11.8],
        [10.9, 14.3],
        [13, 15.5],
        [10.9, 16.8],
        [11.4, 19.2],
        [8.8, 18.7],
        [7.5, 20.5],
        [6.2, 18.7],
        [3.6, 19.2],
        [4.1, 16.8],
        [2.5, 15.5],
        [4.1, 14.3],
        [3.6, 11.8],
        [6.2, 12.3],
      ],
      [0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3],
      p,
    ),
    dot(7.5, 15.5),
    path('M9.92 12.08L18 4.5C19.8 2.7 22.3 5.2 20.5 7L12.41 15.16'),
  ],
  'french-curve': (p) => [
    path(
      'M5 20C2.5 16 4 11 9 8.5C12 7 13 3 17.5 3S22.5 9.5 17.5 11.5C14.5 12.7 14 14 13 16.5C11.5 20.5 7.5 23.5 5 20Z',
    ),
    path('M7 16.5C6 14 9 11.5 10.5 12.5S10.5 17.5 8.5 18C7.8 18.2 7.3 17.5 7 16.5Z'),
    round(17, 7.5, 1.5, p),
  ],
  'hip-curve': () => [
    path('M3.5 21C3.5 12 9 5.5 19.5 3L21 7.5C13 10 9 14.5 9 21Z'),
    path('M4.52 14.74L7.02 15.74M7.56 9.56L9.76 11.36M12.57 5.6L13.87 8.2'),
  ],
  'pattern-piece': () => [
    path('M4.5 9.5C7 9.5 9 8 9.5 3.5L15.5 4.5C15 8.5 16.5 10.5 19.5 11L18.5 21L4.5 21Z'),
    path('M12 11.5L12 17.5'),
    path('M10.5 13L12 11.5L13.5 13M10.5 16L12 17.5L13.5 16'),
  ],
  'dress-form': () => [
    path(
      'M9.5 4C9.5 5.3 10.5 6 12 6S14.5 5.3 14.5 4L18 5.5C18 8.5 16.5 9.5 16.5 11S18 14 18 16.5L6 16.5C6 14 7.5 12.5 7.5 11S6 8.5 6 5.5Z',
    ),
    path('M10 2.5L14 2.5'),
    path('M12 16.5L12 21.5'),
    path('M8 21.5L16 21.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  thimble: P(5, ['tap'], press(ALL, [12, 21], 1.5), swing(ALL, [12, 21], 6)),
  'pin-cushion': P(6, ['poke'], press([1, 2, 3, 4], [12, 6.13], 1)),
  'dressmaker-pin': P(2, ['pierce'], rattle(ALL, [12, 12], 1.5), pop(0, [17, 7], 0.1)),
  'safety-pin': P(4, ['clasp'], swing(2, [5, 14], -10)),
  'tracing-wheel': P(3, ['roll'], swing([0, 1], [7.5, 15.5], 30)),
  'french-curve': P(3, ['trace'], swing(ALL, [12.44, 12.27], 10)),
  'hip-curve': P(2, ['trace'], swing(ALL, [3.5, 21], 8)),
  'pattern-piece': P(3, ['flutter'], swing(ALL, [12, 3.5], 6)),
  'dress-form': P(4, ['turn'], swing([0, 1], [12, 16.5], 7)),
}
