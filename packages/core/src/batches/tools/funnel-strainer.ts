// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, press, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'funnel-strainer': 'tools',
  'mesh-sieve': 'tools',
  'measuring-jug': 'tools',
  'kitchen-timer': 'tools',
  'paring-knife': 'tools',
  'santoku-knife': 'tools',
  mezzaluna: 'tools',
  'poultry-shears': 'tools',
  'cheese-knife': 'tools',
}

export const recipes: Record<string, Recipe> = {
  'funnel-strainer': () => [
    path('M3 3.5L21 3.5L14 12.5L14 19.5L10 21L10 12.5Z'),
    dot(8.5, 6.5),
    dot(12, 6.5),
    dot(15.5, 6.5),
    dot(10.5, 9.5),
    dot(13.5, 9.5),
  ],
  'mesh-sieve': () => [
    path('M3 8.5h15a7.5 7.5 0 0 1-15 0z'),
    path('M18 8.5L21.5 8.5'),
    path('M6 8.5L12.56 15.71'),
    path('M10.5 8.5L15.5 14'),
    path('M15 8.5L8.44 15.71'),
    path('M10.5 8.5L5.5 14'),
  ],
  'measuring-jug': (p) => [
    poly(
      [
        [3.5, 4],
        [16.5, 4],
        [15.5, 20],
        [5.5, 20],
      ],
      [2, 2, 2, 2],
      p,
    ),
    path('M16.25 8L18.5 8A2 2 0 0 1 20.5 10L20.5 12A3 3 0 0 1 17.5 15L15.8 15'),
    path('M7.5 9L10.5 9'),
    path('M7.5 12.5L9.5 12.5'),
    path('M7.5 16L10.5 16'),
  ],
  'kitchen-timer': () => [
    path('M12 3c4.5 0 7.5 6.5 7.5 11c0 4-3 7-7.5 7s-7.5-3-7.5-7C4.5 9.5 7.5 3 12 3z'),
    path('M4.5 13.5h15'),
    path('M12 13.5L12 17.5'),
    path('M8 13.5L8 16'),
    path('M16 13.5L16 16'),
  ],
  'paring-knife': (p) => [
    path('M11 12L20 3c1 5-2 10-6 12z'),
    poly(
      [
        [3.4, 18.97],
        [10.47, 11.9],
        [12.95, 14.38],
        [5.88, 21.45],
      ],
      [1.75, 1.75, 1.75, 1.75],
      p,
    ),
  ],
  'santoku-knife': (p) => [
    rect(2.5, 8, 7, 4, R(2, p, 2)),
    path('M9.5 8H17c3 0 4.5 3 4.5 8h-12z'),
    path('M12 13L13 11'),
    path('M15 13L16 11'),
  ],
  mezzaluna: (p) => [
    path('M3 10c0 6 4 10 9 10s9-4 9-10c-5 3-13 3-18 0z'),
    rect(2.5, 4, 3, 6, R(1.5, p, 1.5)),
    rect(18.5, 4, 3, 6, R(1.5, p, 1.5)),
  ],
  'poultry-shears': (p) => [
    round(6.5, 18, 3, p),
    round(17.5, 18, 3, p),
    path('M8.62 15.88L17 3.5C18.5 6.5 17.5 9.5 15 11.5'),
    path('M15.38 15.88L7 3.5C5.5 6.5 6.5 9.5 9 11.5'),
    path('M9.39 18.82L11 18L13 19L14.5 18'),
  ],
  'cheese-knife': (p) => [
    path(
      'M8.46 11.29L14.12 5.64C15.54 4.22 16.6 3.87 17.66 4.22L16.6 7.4L19.78 6.34C20.13 7.4 19.78 8.46 18.36 9.88L12.71 15.54Z',
    ),
    round(14.121320343559642, 9.878679656440358, 1, p),
    round(12, 12, 0.5, p),
    poly(
      [
        [9.17, 12],
        [12, 14.83],
        [6.7, 20.13],
        [3.87, 17.3],
      ],
      [2, 2, 2, 2],
      p,
    ),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'funnel-strainer': P(6, ['rattle'], rattle(ALL, [12, 12.25], 1)),
  'mesh-sieve': P(6, ['rattle'], rattle(ALL, [12.25, 12.25], 1)),
  'measuring-jug': P(5, ['swing'], swing(ALL, [3.76, 20], -12)),
  'kitchen-timer': P(5, ['swing'], swing([2, 3, 4], [12, 13.5], 10)),
  'paring-knife': P(2, ['press'], press(ALL, [4.12, 20.73], 1.2)),
  'santoku-knife': P(4, ['press'], press(ALL, [12, 16], 1.2)),
  mezzaluna: P(3, ['swing'], swing(ALL, [12, 20], 7)),
  'poultry-shears': P(5, ['press'], swing([0, 3], [12, 11], -8), swing([1, 2], [12, 11], 8)),
  'cheese-knife': P(4, ['press'], press(ALL, [4.7, 19.3], 1.2)),
}
