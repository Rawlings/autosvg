// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  figurine: 'home',
  'bust-statue': 'home',
  bookend: 'home',
  'snow-globe': 'home',
  'music-box': 'home',
  'globe-bar': 'home',
  'photo-collage': 'home',
  'clock-shelf': 'home',
  'key-holder': 'home',
  'umbrella-holder': 'home',
}

export const recipes: Record<string, Recipe> = {
  figurine: (p) => [
    round(12, 4.5, 2, p),
    path('M7 3.5C7 7.5 9 9 12 9S17 7.5 17 3.5'),
    path('M12 9L12 11.5L6.5 15L17.5 15L12 11.5'),
    path('M12 15L12 18'),
    rect(7, 18, 10, 3.5, R(1, p, 1.75)),
  ],
  'bust-statue': (p) => [
    round(12, 7, 4.5, p),
    path('M5 16.5C5 13 8 12 10 12L10 11M19 16.5C19 13 16 12 14 12L14 11'),
    path('M5 16.5L19 16.5'),
    rect(7.5, 16.5, 9, 4.5, R(1, p, 2.25)),
  ],
  bookend: (p) => [
    path('M3 5L3 19.5L7.05 19.5'),
    path('M21 5L21 19.5L17 19.5'),
    rect(6.5, 8, 4, 11.5, R(1, p, 2)),
    rect(10.5, 5, 4, 14.5, R(1, p, 2)),
    pline(
      [
        [14.5, 10],
        [17.5, 9],
        [19, 19.5],
      ],
      [0, 1, 0],
      p,
    ),
  ],
  'snow-globe': (p) => [
    round(12, 9.5, 7, p),
    poly(
      [
        [7.5, 16.5],
        [16.5, 16.5],
        [18.5, 21.5],
        [5.5, 21.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M12 6L15 11.5L9 11.5Z'),
    path('M12 11.5L12 13.5'),
    dot(8.5, 8),
    dot(15.5, 8),
  ],
  'music-box': (p) => [
    rect(3.5, 13.5, 14, 7, R(1.5, p, 3.5)),
    path('M3.94 13.94L6 9.5L20 9.5L17.06 13.94'),
    path('M17.5 17L20.5 17L20.5 15'),
    path('M11 7.5L11 3L15.5 4'),
    round(9.5, 7.5, 1.5, p),
  ],
  'globe-bar': () => [
    path('M3.5 11.5L20.5 11.5C20.5 15.9 16.7 18.5 12 18.5S3.5 15.9 3.5 11.5Z'),
    path('M8 11.5L8 8L9 6.5L9 3.5L10.5 3.5L10.5 6.5L11.5 8L11.5 11.5'),
    path('M14 11.5L14 8L17.5 8L17.5 11.5'),
    path('M3.5 11.5C3.5 7.5 5 5 7 4'),
    path('M12 18.5L12 21M8 21L16 21'),
  ],
  'photo-collage': (p) => [
    poly(
      [
        [2.22, 4.82],
        [13.11, 3.29],
        [14.78, 15.18],
        [3.89, 16.71],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    rect(10, 9, 11, 12, R(1.5, p, 5.5)),
    path('M10 18.5L13.5 15L16 17.5L18 15.5L21 18.5'),
    dot(17, 12.5),
  ],
  'clock-shelf': (p) => [
    path('M2.5 17L21.5 17'),
    path('M5.5 17L5.5 21L8.5 17M18.5 17L18.5 21L15.5 17'),
    path('M6 17v-7c0-9 12-9 12 0v7z'),
    round(12, 10.5, 3.5, p),
    path('M12 9L12 10.5L13.5 10.5'),
  ],
  'key-holder': (p) => [
    rect(2.5, 3.5, 19, 4.5, R(1.5, p, 2.25)),
    path('M7 8L7 11M17 8L17 11'),
    round(7, 13, 2, p),
    path('M7 15L7 21M7 18.5L9.5 18.5'),
    round(17, 13, 2, p),
    path('M17 15L17 20M17 18L14.5 18'),
  ],
  'umbrella-holder': (p) => [
    poly(
      [
        [6, 13.5],
        [18, 13.5],
        [16.5, 21.5],
        [7.5, 21.5],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M7.5 13.5L9 7L10 7L11.5 13.5'),
    path('M9.5 7L9.5 4C9.5 2 6.5 2 6.5 4'),
    path('M12.5 13.5L14 7L15 7L16.5 13.5'),
    path('M14.5 7L14.5 4C14.5 2 17.5 2 17.5 4'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  figurine: P(5, ['spin'], swing(ALL, [12, 21.5], 5)),
  'bust-statue': P(4, ['hover'], lift(ALL, [12, 21], 1)),
  bookend: P(5, ['lean'], swing(4, [19, 19.5], 5)),
  'snow-globe': P(6, ['shake'], swing(ALL, [12, 21.5], 7)),
  'music-box': P(5, ['play'], lift([3, 4], [11.75, 9], 1)),
  'globe-bar': P(5, ['open'], swing(3, [3.5, 11.5], -8)),
  'photo-collage': P(4, ['shuffle'], swing(0, [8.5, 16], -7), lift([1, 2, 3], [15.5, 15], 1)),
  'clock-shelf': P(5, ['tick'], swing(4, [12, 10.5], 30)),
  'key-holder': P(6, ['jingle'], swing([2, 3], [7, 8.5], 10), swing([4, 5], [17, 8.5], -10)),
  'umbrella-holder': P(5, ['rattle'], swing([1, 2], [9.5, 13.5], 6), swing([3, 4], [14.5, 13.5], -6)),
}
