// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { P, type PoseSpec, pop, rattle, stagger, swing } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'molecular-model-kit': 'learning',
  'globe-lamp': 'learning',
  'rock-specimen-tray': 'learning',
  'fossil-display-case': 'learning',
  'planet-mobile': 'learning',
  'pendulum-wave': 'learning',
  'potato-battery': 'learning',
  'volcano-model': 'learning',
  'crystal-kit': 'learning',
  'chemistry-set': 'learning',
}

export const recipes: Record<string, Recipe> = {
  'molecular-model-kit': (p) => [
    round(12, 13, 3, p),
    round(12, 5, 2, p),
    round(5, 18.5, 2, p),
    round(19, 18.5, 2, p),
    path('M12 7L12 10'),
    path('M9.5 14.6L6.6 17.2'),
    path('M14.5 14.6L17.4 17.2'),
  ],
  'globe-lamp': (p) => [
    round(12, 10.5, 6, p),
    path('M12 4.5C8.5 7.5 8.5 13.5 12 16.5'),
    path('M6 10.5L18 10.5'),
    poly(
      [
        [9.5, 16.5],
        [14.5, 16.5],
        [16, 21],
        [8, 21],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M2.5 10.5L4 10.5'),
    path('M4.5 3.3L6 4.8'),
    path('M19.5 3.3L18 4.8'),
    path('M20 10.5L21.5 10.5'),
  ],
  'rock-specimen-tray': (p) => [
    rect(2.5, 5.5, 19, 13, R(2, p, 6.5)),
    path('M8.8 5.5L8.8 18.5'),
    path('M15.2 5.5L15.2 18.5'),
    poly(
      [
        [4.5, 11],
        [6, 9],
        [7, 10.5],
        [6.8, 14],
        [4.5, 14],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    poly(
      [
        [10.5, 13],
        [11, 10],
        [13, 9.5],
        [13.5, 13.5],
        [12, 14.5],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    poly(
      [
        [17, 13.5],
        [17.5, 11],
        [19, 9.5],
        [19.5, 14],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
  ],
  'fossil-display-case': (p) => [
    rect(2.5, 3.5, 19, 15, R(2, p, 7.5)),
    path('M5 18.5L5 21.5'),
    path('M19 18.5L19 21.5'),
    path(
      'M12 11C12 10.2 13.5 10 13.8 11C14.3 12.5 12.6 13.8 11.2 13.2C9 12.2 9.4 8.8 11.8 8C14.8 7 17.5 9.5 16.8 12.4C16.1 15.6 12.1 16.6 9.6 14.9C7 13 7 9 9.2 7',
    ),
  ],
  'planet-mobile': (p) => [
    path('M12 2.5L12 5'),
    path('M4.5 5L19.5 5'),
    path('M4.5 5L4.5 12'),
    path('M12 5L12 15'),
    path('M19.5 5L19.5 9'),
    round(4.5, 14, 2, p),
    round(12, 18, 3, p),
    round(19.5, 11, 2, p),
    path('M7.5 19.5C9 20.5 15 18 16.5 16.5'),
  ],
  'pendulum-wave': (p) => [
    path('M2.5 3.5L21.5 3.5'),
    path('M4.5 3.5L4.5 11'),
    path('M9.5 3.5L9.5 17'),
    path('M14.5 3.5L14.5 14'),
    path('M19.5 3.5L19.5 9'),
    round(4.5, 13, 2, p),
    round(9.5, 19, 2, p),
    round(14.5, 16, 2, p),
    round(19.5, 11, 2, p),
  ],
  'potato-battery': (p) => [
    path('M3 16.5C3 13.5 6 11.5 9.5 12S14.5 11.2 17.5 11.7S21 14 21 16C21 19 17.5 21 12 21S3 19.5 3 16.5Z'),
    path('M6.5 7.5L6.5 16'),
    path('M5 7.5L8 7.5'),
    path('M17.5 7.5L17.5 16'),
    path('M16 7.5L19 7.5'),
    poly(
      [
        [13, 2],
        [9.5, 7],
        [12, 7],
        [11, 10],
        [14.5, 5.3],
        [12, 5.3],
      ],
      [0.3, 0.3, 0.3, 0.3, 0.3, 0.3],
      p,
    ),
    dot(12, 16.5),
  ],
  'volcano-model': (p) => [
    poly(
      [
        [4, 18],
        [9, 8],
        [15, 8],
        [20, 18],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M9.09 8.15C9.5 11 11 10 11.5 12S13 12.5 13 10.5S14.5 9.5 14.91 8.15'),
    rect(2.5, 18, 19, 3.5, R(1, p, 1.75)),
    path('M12 2.5L12 5'),
    path('M7.5 3.5L8.8 5.2'),
    path('M16.5 3.5L15.2 5.2'),
  ],
  'crystal-kit': (p) => [
    poly(
      [
        [9, 7],
        [12, 3],
        [15, 7],
        [15, 18],
        [9, 18],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    poly(
      [
        [3.5, 11.5],
        [6.5, 10],
        [9, 14],
        [9, 18],
        [6, 18],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    poly(
      [
        [20.5, 11.5],
        [17.5, 10],
        [15, 14],
        [15, 18],
        [18, 18],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M12 7L12 18'),
    rect(2.5, 18, 19, 3.5, R(1, p, 1.75)),
  ],
  'chemistry-set': () => [
    path(
      'M5.5 4L8.5 4M5.5 4L5.5 9.5L2.7 18.5C2.4 19.5 3 20.5 4.2 20.5L9.8 20.5C11 20.5 11.6 19.5 11.3 18.5L8.5 9.5L8.5 4',
    ),
    path('M3.99 14.5L10.01 14.5'),
    path('M13.5 4.5L13.5 19C13.5 21 16.5 21 16.5 19L16.5 4.5'),
    path('M19 4.5L19 19C19 21 21.5 21 21.5 19L21.5 4.5'),
    path('M13.5 9.5L21.5 9.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'molecular-model-kit': P(7, ['spin'], pop([1, 2, 3], [12, 13], 0.08)),
  'globe-lamp': P(8, ['shine'], pop([4, 5, 6, 7], [12, 10.5], 0.1)),
  'rock-specimen-tray': P(6, ['rattle'], rattle([3, 4, 5], [11.96, 11.86], 0.8)),
  'fossil-display-case': P(4, ['shine'], pop(3, [12, 11], 0.1)),
  'planet-mobile': P(9, ['swing'], swing([2, 5], [4.5, 5], 8), swing([4, 7], [19.5, 5], -8)),
  'pendulum-wave': P(
    9,
    ['swing'],
    swing([1, 5], [4.5, 3.5], 8),
    swing([2, 6], [9.5, 3.5], -6),
    swing([3, 7], [14.5, 3.5], 6),
    swing([4, 8], [19.5, 3.5], -8),
  ),
  'potato-battery': P(7, ['shine'], pop(5, [12, 6], 0.2)),
  'volcano-model': P(6, ['erupt'], ...stagger([3, 4, 5], { x: 0, y: -1.2 })),
  'crystal-kit': P(5, ['shine'], pop([0, 3], [12, 18], 0.1)),
  'chemistry-set': P(5, ['boil'], pop(1, [7, 14.5], 0.15)),
}
