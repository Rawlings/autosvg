// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, flicker, P, type PoseSpec, pop, rattle, swing } from '../../poses/dsl.ts'
import { path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'number-balloon-arch': 'holidays',
  'party-blower': 'holidays',
  'party-horn': 'holidays',
  streamer: 'holidays',
  'pennant-string': 'holidays',
  'cake-topper': 'holidays',
  sparkler: 'holidays',
  'photo-booth-props': 'holidays',
}

export const recipes: Record<string, Recipe> = {
  'number-balloon-arch': (p) => [
    round(5, 13.5, 2.5, p),
    round(7, 8.5, 2.5, p),
    round(12, 6.5, 2.5, p),
    round(17, 8.5, 2.5, p),
    round(19, 13.5, 2.5, p),
    path('M5.1 16L5.1 20M18.9 16.15L18.9 20'),
  ],
  'party-blower': (p) => [
    poly(
      [
        [3, 6.5],
        [6.5, 5.5],
        [11.5, 11.5],
        [8.5, 14],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M10 12.7C13 16.2 15.5 18.5 18 18.5A3 3 0 1 0 15 15.5'),
    path('M4.95 9.17L8.5 8'),
  ],
  'party-horn': (p) => [
    poly(
      [
        [3, 19],
        [11, 7.5],
        [16.5, 13],
        [5, 21],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M6.88 13.42L10.8 17'),
    path('M11.05 8.06C13 7 17 11 15.94 12.95'),
    path('M15.5 6L17.5 4'),
    path('M18 10.5L21 10'),
    path('M11 3.5L11.5 4.5'),
  ],
  streamer: () => [
    path('M3.5 3.5C9 3 13 6 11 8.5S6 8.5 8.5 6.5S16.5 5.5 18 9.5S16 16 14 14.5S13 10 16 11.5S21 17.5 18.5 20.5'),
    path('M3.5 9.5C7.5 11 4.5 14 7 16S8 20 5.5 21'),
  ],
  'pennant-string': (p) => [
    path('M2.5 7C7 12 17 12 21.5 7'),
    poly(
      [
        [3.5, 8],
        [8, 10.5],
        [4, 16],
      ],
      [0.5, 0.5, 0.5],
      p,
    ),
    poly(
      [
        [9.5, 11],
        [14.5, 11],
        [12, 18],
      ],
      [0.5, 0.5, 0.5],
      p,
    ),
    poly(
      [
        [16, 10.5],
        [20.5, 8],
        [20, 16],
      ],
      [0.5, 0.5, 0.5],
      p,
    ),
  ],
  'cake-topper': (p) => [
    rect(3.5, 14.5, 17, 6.5, R(2, p, 3.25)),
    path('M3.5 18C4.9 19.3 6.4 19.3 7.75 18S10.65 16.7 12 18S14.9 19.3 16.25 18S19.15 16.7 20.5 18'),
    path('M12 11L12 14.5'),
    path('M12 2.5L13.3 5.2L16.3 5.6L14.1 7.7L14.7 10.6L12 9.2L9.3 10.6L9.9 7.7L7.7 5.6L10.7 5.2Z'),
  ],
  sparkler: (p) => [
    path('M3 21L7 17'),
    path('M7 17L11 13'),
    path('M15 6L15 2.5M15 12L15 15.5M12 9L8.5 9M18 9L21.5 9M17.5 6.5L20 4M12.5 6.5L10 4M17.5 11.5L20 14'),
    round(15, 9, 1, p),
  ],
  'photo-booth-props': (p) => [
    round(6, 6.5, 3, p),
    round(14, 6.5, 3, p),
    path('M9 6.5L11 6.5'),
    path('M6 9.5L6 19'),
    path(
      'M15 14C14.2 12.5 12 12.5 11.5 14S9.8 15.5 8.8 14.5C8.8 16.5 10.3 17.5 11.8 17.5S14.5 16.7 15 15.5C15.5 16.7 16.7 17.5 18.2 17.5S21.2 16.5 21.2 14.5C20.2 15.5 19 15.5 18.5 14S15.8 12.5 15 14Z',
    ),
    path('M15 15.89L15 21.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'number-balloon-arch': P(6, ['pop'], pop([0, 1, 2, 3, 4], [12, 10], 0.1)),
  'party-blower': P(3, ['pop'], pop(ALL, [3.32, 5.57], 0.1)),
  'party-horn': P(6, ['rattle'], rattle(ALL, [3.3, 20.7], 1)),
  streamer: P(2, ['swing'], swing(ALL, [3.5, 3.44], 6)),
  'pennant-string': P(4, ['swing'], swing([1, 2, 3], [12, 8.38], 7)),
  'cake-topper': P(4, ['swing'], swing([2, 3], [12, 14.5], 10)),
  sparkler: P(4, ['flicker'], flicker(2, [15, 9])),
  'photo-booth-props': P(6, ['swing'], swing(ALL, [12.1, 21.5], 6)),
}
