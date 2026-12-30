// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, flicker, P, type PoseSpec, pop, stagger, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'theater-masks': 'play',
  'curtain-stage': 'play',
  'movie-clapper': 'play',
  popcorn: 'play',
  'film-reel': 'play',
  'circus-tent': 'play',
  'ferris-wheel': 'play',
}

export const recipes: Record<string, Recipe> = {
  'theater-masks': () => [
    path('M3 4h11v6.5c0 3.5-2.5 6-5.5 6S3 14 3 10.5z'),
    path('M14 9L21 9L21 15C21 18.5 18.5 21 15.5 21C13.5 21 11.7 19.7 10.7 17.5'),
    dot(6.5, 8),
    dot(10.5, 8),
    path('M6 11.5C7.5 13.5 9.5 13.5 11 11.5'),
    path('M14.5 17.5C15.3 16.7 16.7 16.7 17.5 17.5'),
  ],
  'curtain-stage': () => [
    path('M2.5 2.5H21.5V6C20 8.5 16.5 8.5 15 6C13.5 8.5 10.5 8.5 9 6C7.5 8.5 4 8.5 2.5 6z'),
    path('M11.06 7.73C11 11 8.5 13 5.5 13.5C7.5 14.5 8.5 16.5 9 18.5L3 18.5L3 6.6'),
    path('M12.94 7.73C13 11 15.5 13 18.5 13.5C16.5 14.5 15.5 16.5 15 18.5L21 18.5L21 6.6'),
    path('M2.5 21.5L21.5 21.5'),
  ],
  'movie-clapper': (p) => [
    rect(3.5, 12, 17, 8.5, R(2, p, 4.25)),
    poly(
      [
        [3, 7],
        [19.5, 3.5],
        [20.5, 7.2],
        [3.8, 10.7],
      ],
      [0.8, 0.8, 0.8, 0.8],
      p,
    ),
    path('M8.5 5.8L11 9.2'),
    path('M13.5 4.8L16 8.1'),
  ],
  popcorn: (p) => [
    poly(
      [
        [5, 10],
        [19, 10],
        [17, 21],
        [7, 21],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M5.62 10.18C3.5 9 4 5.5 7 5.5C7 3 10.5 2.5 12 4.5C13.5 2.5 17 3 17 5.5C20 5.5 20.5 9 18.38 10.18'),
    path('M9.5 10L10.2 21'),
    path('M14.5 10L13.8 21'),
  ],
  'film-reel': (p) => [
    round(12, 11.5, 8.5, p),
    round(12, 7, 2, p),
    round(16.5, 11.5, 2, p),
    round(12, 16, 2, p),
    round(7.5, 11.5, 2, p),
    path('M12 20L21 20'),
  ],
  'circus-tent': (p) => [
    path('M12 6C10 8.5 7 10.5 3 11.5h18C17 10.5 14 8.5 12 6z'),
    pline(
      [
        [4.5, 11.5],
        [4.5, 20.5],
        [19.5, 20.5],
        [19.5, 11.5],
      ],
      [0, 1, 1, 0],
      p,
    ),
    path('M9 20.5C9.2 16.5 10.3 14 12 11.5C13.7 14 14.8 16.5 15 20.5'),
    path('M12 2.5L12 6'),
    path('M12 2.5L15.5 3.8L12 5Z'),
  ],
  'ferris-wheel': (p) => [
    round(12, 10.5, 8, p),
    path('M12 2.5L12 18.5'),
    path('M5 6.5L19 14.5'),
    path('M19 6.5L5 14.5'),
    pline(
      [
        [7, 21.5],
        [12, 10.5],
        [17, 21.5],
      ],
      [0, 1, 0],
      p,
    ),
    path('M5 21.5L19 21.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'theater-masks': P(6, ['swing'], swing(ALL, [12, 4], 6)),
  'curtain-stage': P(4, ['part'], ...stagger([1, 2], { x: -1, y: 0 })),
  'movie-clapper': P(4, ['press'], swing([1, 2, 3], [3.5, 10.5], -8)),
  popcorn: P(4, ['pop'], pop(1, [12, 10.18], 0.12)),
  'film-reel': P(6, ['swing'], swing([0, 1, 2, 3, 4], [12, 11.5], 20)),
  'circus-tent': P(5, ['rattle'], flicker(4, [12, 4])),
  'ferris-wheel': P(6, ['swing'], swing([0, 1, 2, 3], [12, 10.5], 30)),
}
