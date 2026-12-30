// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, on, P, type PoseSpec, pop, press, pulse, swing } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'washi-tape': 'design',
  'craft-knife': 'design',
  'cutting-mat': 'design',
  'pipe-cleaner': 'design',
  'googly-eyes': 'design',
  'glitter-tube': 'design',
  'pom-pom': 'design',
  'twine-ball': 'design',
}

export const recipes: Record<string, Recipe> = {
  'washi-tape': (p) => [
    round(10.5, 12, 7.5, p),
    round(10.5, 12, 3, p),
    path('M10.5 19.5L21.5 19.5L20 17.5L21.5 15.5L17.1 15.5'),
    path('M13.46 18.9L15.5 16'),
  ],
  'craft-knife': (p) => [
    poly(
      [
        [11.22, 10.09],
        [14.41, 13.28],
        [6.28, 21.41],
        [3.09, 18.22],
      ],
      [2, 2, 2, 2],
      p,
    ),
    path('M11.2 10.2L19.8 3.2L14.3 13.3Z'),
    path('M7.15 14.16L10.35 17.34'),
  ],
  'cutting-mat': (p) => [
    rect(2.5, 4.5, 19, 15, R(2.5, p, 7.5)),
    path('M7 4.5L7 19.5'),
    path('M2.5 15L21.5 15'),
    path('M7 15L17.5 8'),
    path('M11 4.5L11 6.5'),
    path('M16 4.5L16 6.5'),
  ],
  'pipe-cleaner': () => [
    path('M7.5 21.5L7.5 9A5 5 0 0 1 17.5 9L17.5 13'),
    path(
      'M5.5 20L9.5 18M5.5 16.5L9.5 14.5M5.5 13L9.5 11M7.8 4.3L11.2 7.7M12.5 2.5L12.5 5.5M17.2 4.3L13.8 7.7M15.5 11.5L19.5 9.5',
    ),
  ],
  'googly-eyes': (p) => [round(7, 12, 4.5, p), round(17, 12, 4.5, p), round(8, 13.5, 2, p), round(16, 10.5, 2, p)],
  'glitter-tube': (p) => [
    rect(4.5, 7, 7, 14.5, R(3.5, p, 3.5)),
    rect(4, 3, 8, 4, R(1, p, 2)),
    path(
      'M17 4.5C17.4 6.7 18.3 7.6 20.5 8C18.3 8.4 17.4 9.3 17 11.5C16.6 9.3 15.7 8.4 13.5 8C15.7 7.6 16.6 6.7 17 4.5Z',
    ),
    dot(15.5, 15.5),
    dot(19, 18),
    dot(15, 20),
  ],
  'pom-pom': () => [
    path(
      'M12 3.5C13.8 3.5 15.2 4.2 15.8 5.5C17.7 5.3 19.5 7 19.2 9C20.8 10.3 20.8 13.7 19.2 15C19.5 17 17.7 18.7 15.8 18.5C15.2 19.8 13.8 20.5 12 20.5C10.2 20.5 8.8 19.8 8.2 18.5C6.3 18.7 4.5 17 4.8 15C3.2 13.7 3.2 10.3 4.8 9C4.5 7 6.3 5.3 8.2 5.5C8.8 4.2 10.2 3.5 12 3.5Z',
    ),
    path('M8.5 10.5Q10 8.5 12 9'),
    path('M13.5 13Q15.5 13 16 15'),
    path('M8.5 15Q9.5 16.5 11 16.5'),
  ],
  'twine-ball': (p) => [
    round(11, 12, 8, p),
    path('M4.5 7.5C9 9 14 14 15.33 18.73'),
    path('M3 12.5C7 12 11 15.5 12 20'),
    path('M17.11 6.83C13 7 8 9 5.59 17.9'),
    path('M16.41 17.9C18 20 19.5 21 21.5 20'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'washi-tape': P(4, ['unroll'], swing([0, 1], [10.5, 12], 20)),
  'craft-knife': P(3, ['slice'], press([0, 1, 2], [11.86, 11.89], 1)),
  'cutting-mat': P(6, ['measure'], pop(3, [7, 15], 0.1)),
  'pipe-cleaner': P(2, ['wiggle'], swing(ALL, [7.5, 21.5], 6)),
  'googly-eyes': P(
    4,
    ['roll'],
    on(2, [8, 13.5], pulse(1, { t: 0, w: 1, x: -1.5, y: -1 })),
    on(3, [16, 10.5], pulse(1, { t: 0, w: 1, x: 1.5, y: 1 })),
  ),
  'glitter-tube': P(6, ['sparkle'], pop(2, [17, 8], 0.2)),
  'pom-pom': P(4, ['fluff'], pop(ALL, [12, 12], 0.1)),
  'twine-ball': P(5, ['roll'], swing(ALL, [11, 12], 8)),
}
