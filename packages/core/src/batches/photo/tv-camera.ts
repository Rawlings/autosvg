// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, flicker, lift, P, type PoseSpec, rattle, swing } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'tv-camera': 'photo',
  'news-desk': 'photo',
  'on-air-sign': 'photo',
  'clapper-stick': 'photo',
  'negative-strip': 'photo',
  'boom-arm-camera': 'photo',
  'broadcast-van': 'photo',
  'satellite-truck': 'photo',
  'press-badge': 'photo',
}

export const recipes: Record<string, Recipe> = {
  'tv-camera': (p) => [
    rect(8.5, 6, 12, 8.5, R(1.5, p, 4.25)),
    poly(
      [
        [8.5, 8.5],
        [3.5, 6.5],
        [3.5, 14],
        [8.5, 12],
      ],
      [1, 1, 1, 1],
      p,
    ),
    rect(11.5, 2.5, 6, 3.5, R(1, p, 1.75)),
    path('M14 14.5L14 19'),
    path('M8.5 21.5L14 19L19.5 21.5'),
  ],
  'news-desk': (p) => [
    round(12, 6, 3, p),
    path('M6 14C6.3 10.8 8.5 9.2 12 9.2S17.7 10.8 18 14'),
    path('M2.5 14L21.5 14'),
    pline(
      [
        [4, 14],
        [4, 21.5],
        [20, 21.5],
        [20, 14],
      ],
      [0, 1, 1, 0],
      p,
    ),
    rect(9, 16.5, 6, 2.5, R(1, p, 1.25)),
  ],
  'on-air-sign': (p) => [
    rect(2.5, 9.5, 19, 11, R(2.5, p, 5.5)),
    round(8, 15, 2.5, p),
    path('M13.5 17.5L13.5 12.5L18 17.5L18 12.5'),
    path('M12 6.5L12 4'),
    path('M7 7L5.5 5'),
    path('M17 7L18.5 5'),
  ],
  'clapper-stick': (p) => [
    rect(3, 14, 18, 6, R(1.5, p, 3)),
    poly(
      [
        [2.5, 9],
        [19.5, 3],
        [21.3, 8],
        [4.3, 14],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M7.96 7.08L11.5 11.4'),
    path('M13 5.4L16.5 9.6'),
    path('M8.5 14L11.5 20'),
    path('M14 14L17 20'),
  ],
  'negative-strip': (p) => [
    rect(2.5, 4.5, 19, 15, R(2, p, 7.5)),
    path('M2.5 9L21.5 9'),
    path('M2.5 15L21.5 15'),
    path(
      'M5.5 6.75L7.5 6.75M11 6.75L13 6.75M16.5 6.75L18.5 6.75M5.5 17.25L7.5 17.25M11 17.25L13 17.25M16.5 17.25L18.5 17.25',
    ),
    path('M9 9v6M15 9v6'),
  ],
  'boom-arm-camera': (p) => [
    path('M8 21.5L11 10.7L14.5 21.5'),
    path('M4.5 16L15.5 7'),
    rect(2.5, 16, 4, 4, R(1, p, 2)),
    rect(15.5, 3.5, 6, 5.5, R(1, p, 2.75)),
    path('M18.5 9L18.5 11.5'),
  ],
  'broadcast-van': (p) => [
    pline(
      [
        [4.5, 18.5],
        [2.5, 18.5],
        [2.5, 10],
        [15.5, 10],
        [18.5, 13.5],
        [21.5, 14.5],
        [21.5, 18.5],
        [19.5, 18.5],
      ],
      [0, 1.5, 1.5, 1.5, 1.5, 1.5, 1.5, 0],
      p,
    ),
    path('M9.5 18.5L14.5 18.5'),
    round(7, 18.5, 2.5, p),
    round(17, 18.5, 2.5, p),
    path('M5 3C5 6 6.8 7 9 7S13 6.2 13 5ZM9 7L9 10'),
    path('M13.5 13.5L13.5 10'),
  ],
  'satellite-truck': (p) => [
    pline(
      [
        [2.5, 14],
        [14.5, 14],
        [14.5, 10],
        [19, 10],
        [21.5, 14],
        [21.5, 18],
      ],
      [0, 1, 1, 1, 1, 0],
      p,
    ),
    round(6.5, 19, 2, p),
    round(17.5, 19, 2, p),
    path('M2.5 14L2.5 18'),
    path('M3.5 3C3 7.5 6 10.5 10.5 10S14.5 7 14 6Z'),
    path('M8.06 9.91L7 14M8.5 6.5L12 3'),
  ],
  'press-badge': (p) => [
    path('M7 2.5L10.5 7.5M17 2.5L13.5 7.5'),
    rect(10, 7.5, 4, 3, R(0.5, p, 1.5)),
    rect(5.5, 10.5, 13, 11, R(2.5, p, 5.5)),
    path('M9 14.5L15 14.5'),
    path('M9 17.5L13 17.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'tv-camera': P(5, ['swing'], swing([0, 1, 2], [14, 14.5], 6)),
  'news-desk': P(5, ['lift'], lift(0, [12, 6], 1)),
  'on-air-sign': P(6, ['flicker'], flicker([3, 4, 5], [12, 7.5])),
  'clapper-stick': P(6, ['press'], swing([1, 2, 3], [3.5, 13], 8)),
  'negative-strip': P(5, ['rattle'], rattle(ALL, [12, 12], 0.8)),
  'boom-arm-camera': P(5, ['swing'], swing([1, 2, 3, 4], [11, 10.7], 6)),
  'broadcast-van': P(6, ['rattle'], rattle(ALL, [12, 21], 0.8)),
  'satellite-truck': P(6, ['swing'], swing([4, 5], [7.5, 10], 6)),
  'press-badge': P(5, ['swing'], swing(ALL, [12, 2.5], 6)),
}
