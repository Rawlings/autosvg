// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, press, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'play-kitchen': 'play',
  sandbox: 'play',
  'sand-bucket': 'play',
  'sand-shovel': 'play',
  'swim-ring': 'play',
  'beach-ball': 'play',
  seesaw: 'play',
  'swing-set': 'play',
  'playground-slide': 'play',
  'jungle-gym': 'play',
}

export const recipes: Record<string, Recipe> = {
  'play-kitchen': (p) => [
    rect(3, 10, 18, 11, R(2, p, 5.5)),
    path('M3 14L21 14'),
    round(7, 12, 0.5, p),
    round(11, 12, 0.5, p),
    rect(7, 16.5, 10, 4.5, R(1, p, 2.25)),
    path('M5 10V5a2 2 0 0 1 4 0'),
    rect(13, 6, 6, 4, R(1, p, 2)),
  ],
  sandbox: (p) => [
    rect(3, 15, 18, 6, R(1.5, p, 3)),
    path('M3 18L21 18'),
    path('M5.5 15L5.5 8L8 8L8 10L11 10L11 8L13.5 8L13.5 15Z'),
    path('M17.5 15L17.5 5.79'),
    poly(
      [
        [14.5, 3],
        [20.5, 3],
        [17.5, 6],
      ],
      [0.5, 0.5, 0.5],
      p,
    ),
  ],
  'sand-bucket': () => [
    path('M5 9h14l-2 12H7z'),
    path('M5 9c0-8 14-8 14 0'),
    path('M3.5 9L20.5 9'),
    path('M12 11.8L13 13.9L15.2 14.2L13.6 15.8L14 18L12 17L10 18L10.4 15.8L8.8 14.2L11 13.9Z'),
  ],
  'sand-shovel': (p) => [
    path('M10 13L14 13C16 13 17 14 17 15.5C17 19 14.5 21 12 21S7 19 7 15.5C7 14 8 13 10 13Z'),
    path('M12 13L12 6.75'),
    poly(
      [
        [8.5, 3],
        [15.5, 3],
        [12, 7],
      ],
      [0.5, 0.5, 0.5],
      p,
    ),
  ],
  'swim-ring': () => [
    path('M3 15.5C3 9.5 21 9.5 21 15.5S3 21.5 3 15.5Z'),
    path('M8.5 15C8.5 13 15.5 13 15.5 15S8.5 17 8.5 15Z'),
    path('M6 11.97L6 7C6 3 12 3 12 7C12 9 10 9 9.96 11.1'),
    path('M12 6.5L15.5 6.5C15.5 8 14 9 11.59 8.35'),
    dot(9, 6.5),
  ],
  'beach-ball': (p) => [
    round(12, 12, 9, p),
    round(12, 8, 2, p),
    path('M10.3 9C7 10.5 4.5 13 4.3 16.5'),
    path('M13.7 9C17 10.5 19.5 13 19.7 16.5'),
    path('M12 10C11 13 11 17.5 12 21'),
  ],
  seesaw: (p) => [
    path('M3 9L21 16'),
    poly(
      [
        [12, 12.5],
        [16, 20],
        [8, 20],
      ],
      [0.5, 0.5, 0.5],
      p,
    ),
    round(5, 6, 2, p),
    round(19, 12.5, 2, p),
    path('M4 21L20 21'),
  ],
  'swing-set': () => [
    path('M4 4L20 4'),
    path('M6 4L3 21'),
    path('M6 4L9 21'),
    path('M18 4L15 21'),
    path('M18 4L21 21'),
    path('M10.5 4L10.5 15'),
    path('M13.5 4L13.5 15'),
    path('M10.5 15L13.5 15'),
  ],
  'playground-slide': () => [
    path('M5 6L5 21'),
    path('M9 6L9 21'),
    path('M5 11L9 11'),
    path('M5 16L9 16'),
    path('M9 6C12.5 6 13 9 14.5 13S17 19 21 19'),
    path('M4 3L10 3'),
  ],
  'jungle-gym': () => [
    path('M3 20L5.5 10.5L12 5L18.5 10.5L21 20Z'),
    path('M5.5 10.5L18.5 10.5'),
    path('M5.5 10.5L9 20L12 10.5L15 20L18.5 10.5'),
    path('M12 5L12 10.5'),
    path('M3 20L21 20'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'play-kitchen': P(7, ['rattle'], rattle(6, [16, 10], 0.9)),
  sandbox: P(5, ['press'], press([3, 4], [17.5, 15], 1)),
  'sand-bucket': P(4, ['swing'], swing(1, [12, 9], 14)),
  'sand-shovel': P(3, ['press'], press(ALL, [12, 21], 1.2)),
  'swim-ring': P(5, ['bounce'], lift(ALL, [12, 12], 1)),
  'beach-ball': P(5, ['swing'], swing(ALL, [12, 12], 15)),
  seesaw: P(5, ['swing'], swing([0, 2, 3], [12, 12.5], 12)),
  'swing-set': P(8, ['swing'], swing([5, 6, 7], [12, 4], 14)),
  'playground-slide': P(6, ['bounce'], lift(ALL, [12.5, 21], 1)),
  'jungle-gym': P(5, ['pop'], pop(ALL, [12, 20], 0.06)),
}
