// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, flicker, lift, P, type PoseSpec, pop, press, rattle } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  newspaper: 'photo',
  'newspaper-stand': 'photo',
  'newsboy-bundle': 'photo',
  typewriter: 'photo',
  'cassette-recorder': 'photo',
  'video-cassette': 'photo',
  'popcorn-reel': 'photo',
  'paparazzi-camera': 'photo',
  'autograph-book': 'photo',
  'subtitles-screen': 'photo',
}

export const recipes: Record<string, Recipe> = {
  newspaper: (p) => [
    path('M6.5 6.5L6.5 19C6.5 20.1 5.6 21 4.5 21S2.5 20.1 2.5 19L2.5 9C2.5 7.2 4.3 5.9 6.5 6.5Z'),
    path('M4.5 21L19.5 21C20.7 21 21.5 20.2 21.5 19L21.5 5C21.5 3.8 20.7 3 19.5 3L8.5 3C7.3 3 6.5 3.8 6.5 5L6.5 6.5'),
    rect(10, 7, 8, 5, R(1, p, 2.5)),
    path('M10 15.5L18 15.5'),
    path('M10 18L15 18'),
  ],
  'newspaper-stand': (p) => [
    path(
      'M3 8.5L5.5 3L18.5 3L21 8.5C20.2 10.5 17.3 10.5 16.5 8.5C15.7 10.5 12.8 10.5 12 8.5C11.2 10.5 8.3 10.5 7.5 8.5C6.7 10.5 3.8 10.5 3 8.5Z',
    ),
    path('M4.5 9.9L4.5 21.5'),
    path('M19.5 9.9L19.5 21.5'),
    path('M4.5 17.5L19.5 17.5'),
    rect(8.5, 13, 7, 4.5, R(0.5, p, 2.25)),
  ],
  'newsboy-bundle': (p) => [
    poly(
      [
        [2.5, 10],
        [7, 4],
        [21.5, 4],
        [17, 10],
      ],
      [1, 1, 1, 1],
      p,
    ),
    rect(2.5, 10, 14.5, 11, R(1, p, 5.5)),
    path('M21.5 4L21.5 15L16.71 20.71'),
    path('M14.5 4L9.75 10L9.75 21'),
    path('M2.5 15.5L17 15.5'),
  ],
  typewriter: (p) => [
    pline(
      [
        [7, 10],
        [7, 3],
        [17, 3],
        [17, 10],
      ],
      [0, 1, 1, 0],
      p,
    ),
    poly(
      [
        [5.5, 10],
        [18.5, 10],
        [21.5, 21],
        [2.5, 21],
      ],
      [2, 2, 2, 2],
      p,
    ),
    dot(8, 14),
    dot(12, 14),
    dot(16, 14),
    path('M8 17.5L16 17.5'),
  ],
  'cassette-recorder': (p) => [
    rect(2.5, 6.5, 19, 14, R(2.5, p, 7)),
    rect(5, 9.5, 8.5, 6, R(1.5, p, 3)),
    dot(8, 12.5),
    dot(10.5, 12.5),
    round(17.5, 12.5, 2, p),
    path('M5 6.5L5 4L8 4L8 6.5M10 6.5L10 4L13 4L13 6.5'),
  ],
  'video-cassette': (p) => [
    rect(2.5, 5.5, 19, 13, R(2, p, 6.5)),
    rect(6, 8.5, 12, 5.5, R(2.75, p, 2.75)),
    dot(9, 11.5),
    dot(15, 11.5),
    pline(
      [
        [7, 18.5],
        [8, 16],
        [16, 16],
        [17, 18.5],
      ],
      [0, 0.5, 0.5, 0],
      p,
    ),
  ],
  'popcorn-reel': (p) => [
    poly(
      [
        [3, 11],
        [13, 11],
        [11.5, 21.5],
        [4.5, 21.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M3.4 11.34C1.5 9 3.5 6.5 5.5 8C5.7 4.5 10.5 4.5 10.5 8C12.5 6.5 14.5 9 12.7 11.25'),
    round(16.5, 8, 5, p),
    round(16.5, 6, 1, p),
    round(14.5, 9.5, 1, p),
    round(18.5, 9.5, 1, p),
  ],
  'paparazzi-camera': (p) => [
    rect(3, 11, 18, 10.5, R(2.5, p, 5.25)),
    round(12, 16.5, 3, p),
    rect(8, 7, 8, 4, R(1, p, 2)),
    path('M12 4.5L12 2.5'),
    path('M6.5 6L4.5 4'),
    path('M17.5 6L19.5 4'),
  ],
  'autograph-book': (p) => [
    rect(4, 2.5, 16, 19, R(2.5, p, 8)),
    path('M7.5 2.5L7.5 21.5'),
    path('M10 16C12 14 13 10.5 11.8 10.2S10 14.5 11.5 15.5S13.7 13 14.5 13S14.7 15 15.5 15S16.5 14 17.5 13.5'),
    path('M10.5 18.5L17 18.5'),
    path('M14 5L14.8 6.8L16.7 7L15.3 8.3L15.7 10.2L14 9.2L12.3 10.2L12.7 8.3L11.3 7L13.2 6.8Z'),
  ],
  'subtitles-screen': (p) => [
    rect(2.5, 3.5, 19, 14, R(2.5, p, 7)),
    path('M8 21L16 21'),
    path('M6 11L10 11'),
    path('M13 11L18 11'),
    path('M8 14L16 14'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  newspaper: P(5, ['rattle'], rattle(ALL, [12, 12], 0.8)),
  'newspaper-stand': P(5, ['rattle'], rattle(ALL, [12, 21.5], 0.8)),
  'newsboy-bundle': P(5, ['press'], press(ALL, [12, 21], 0.8)),
  typewriter: P(6, ['lift'], lift(0, [12, 6.5], 1)),
  'cassette-recorder': P(6, ['press'], press(5, [9, 6.5], 1)),
  'video-cassette': P(5, ['rattle'], rattle(ALL, [12, 12], 0.8)),
  'popcorn-reel': P(6, ['rattle'], rattle([0, 1], [8.02, 21.5], 0.8)),
  'paparazzi-camera': P(6, ['press'], press(2, [12, 11], 0.8)),
  'autograph-book': P(5, ['pop'], pop(4, [14, 7.6], 0.2)),
  'subtitles-screen': P(5, ['flicker'], flicker([2, 3, 4], [12, 12.5])),
}
