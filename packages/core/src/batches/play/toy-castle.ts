// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, press, swing } from '../../poses/dsl.ts'
import { path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'toy-castle': 'play',
  'play-tent': 'play',
  'ball-pit': 'play',
  'pogo-stick': 'play',
  'hula-hoop': 'play',
  frisbee: 'play',
  boomerang: 'play',
  'water-gun': 'play',
  'bubble-wand': 'play',
  pinwheel: 'play',
}

export const recipes: Record<string, Recipe> = {
  'toy-castle': (p) => [
    poly(
      [
        [3, 20.5],
        [3, 8.5],
        [6, 3.5],
        [9, 8.5],
        [9, 12.5],
        [15, 12.5],
        [15, 8.5],
        [18, 3.5],
        [21, 8.5],
        [21, 20.5],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M3 8.5L9 8.5'),
    path('M15 8.5L21 8.5'),
    path('M10 20.5L10 18A2 2 0 0 1 14 18L14 20.5'),
  ],
  'play-tent': (p) => [
    poly(
      [
        [3, 21],
        [12, 6],
        [21, 21],
      ],
      [1, 1, 1],
      p,
    ),
    path('M12 6L9.5 2.8'),
    path('M12 6L14.5 2.8'),
    path('M12 10.5C11.5 15 10 19 8 21'),
    path('M12 10.5C12.5 15 14 19 16 21'),
  ],
  'ball-pit': (p) => [
    poly(
      [
        [3, 13],
        [21, 13],
        [19, 21],
        [5, 21],
      ],
      [2, 2, 2, 2],
      p,
    ),
    round(7, 10, 3, p),
    round(13, 10, 3, p),
    round(18.5, 10.5, 2.5, p),
    round(10, 5, 2.5, p),
  ],
  'pogo-stick': (p) => [
    path('M8 3h8'),
    path('M12 3L12 14'),
    rect(9.5, 9, 5, 7, R(1.5, p, 2.5)),
    path('M7 16L17 16'),
    path('M12 16L9.5 17.5L14.5 19L12 21'),
  ],
  'hula-hoop': (p) => [
    round(12, 5, 2.5, p),
    path('M12 7.5L12 13'),
    path('M12 13L9 21'),
    path('M12 13L15 21'),
    path('M3 12.5C3 8.5 21 8.5 21 12.5S3 16.5 3 12.5Z'),
  ],
  frisbee: () => [
    path('M5.39 12.97C4.31 9.64 7.12 6.63 11.3 5.27S19.53 4.7 20.61 8.03S18.88 14.37 14.7 15.73S6.47 16.3 5.39 12.97Z'),
    path('M9.04 11.26C8.21 8.69 15.82 6.22 16.65 8.79S9.88 13.83 9.04 11.26Z'),
    path('M3 16.5L6.58 14.88'),
    path('M5.5 19.5L10 18'),
  ],
  boomerang: () => [
    path(
      'M12 4C14 4 15 5.5 16.5 8L21 17C22.5 20 18 22 16.5 19.5L13.5 14C12.7 12.8 11.3 12.8 10.5 14L7.5 19.5C6 22 1.5 20 3 17L7.5 8C9 5.5 10 4 12 4Z',
    ),
    path('M4 15L8.89 16.94'),
    path('M20 15L15.11 16.94'),
  ],
  'water-gun': (p) => [
    path('M3 9L18 9L18 14L12 14L10.5 20L6 20L7.5 14L3 14Z'),
    rect(6, 4, 8, 5, R(2, p, 2.5)),
    path('M12 14L12 16.5L14.5 16.5L14.5 14'),
    path('M20.5 9.5C21.5 11 21.5 12 20.5 12S19.5 11 20.5 9.5Z'),
  ],
  'bubble-wand': (p) => [
    round(8.5, 9.5, 5.5, p),
    path('M12.4 13.4L19.5 20.5'),
    round(18.5, 6, 3, p),
    round(12, 3.5, 1, p),
    round(5.5, 19, 2.5, p),
  ],
  pinwheel: () => [
    path('M12 9V3c4 0 5 3 0 6z'),
    path('M12 9h6c0 4-3 5-6 0z'),
    path('M12 9v6c-4 0-5-3 0-6z'),
    path('M12 9H6c0-4 3-5 6 0z'),
    path('M12 15L12 21'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'toy-castle': P(4, ['pop'], pop(ALL, [12, 20.5], 0.08)),
  'play-tent': P(5, ['swing'], swing(ALL, [12, 21], 4)),
  'ball-pit': P(5, ['pop'], lift(4, [10, 5], 1.2)),
  'pogo-stick': P(5, ['lift'], lift(ALL, [12, 21], 1.2)),
  'hula-hoop': P(5, ['swing'], swing(4, [12, 12.5], 8)),
  frisbee: P(4, ['lift'], lift(ALL, [11.92, 12.07], 1.2)),
  boomerang: P(3, ['swing'], swing(ALL, [12, 12.32], 14)),
  'water-gun': P(4, ['press'], press(ALL, [3, 12], 1.2)),
  'bubble-wand': P(5, ['lift'], lift([2, 3, 4], [12.25, 12], 1.2)),
  pinwheel: P(5, ['swing'], swing([0, 1, 2, 3], [12, 9], 20)),
}
