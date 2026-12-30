// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, on, P, type PoseSpec, pop, swing, wave } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'walking-in-nature': 'health',
  'sunrise-head': 'health',
  'lifebuoy-heart': 'health',
  'key-to-head': 'health',
  'broken-chain': 'health',
  'dove-bird': 'health',
  'butterfly-release': 'health',
  'kite-release': 'health',
  'jar-of-notes': 'health',
  'reward-sticker-chart': 'health',
}

export const recipes: Record<string, Recipe> = {
  'walking-in-nature': (p) => [
    round(7.5, 5, 2, p),
    path('M7.5 9.5L6.5 15L9 18L9 21.5M6.5 15L3.5 21.5'),
    path('M7.34 9.97L10.5 13L12 13M7.5 9.5L4 12L4 14.5'),
    round(17, 9.5, 4, p),
    path('M17 13.5L17 21.5'),
    path('M13.5 21.5L20.5 21.5'),
  ],
  'sunrise-head': () => [
    path(
      'M9 21.5L9 18.5L7 18.5C5.8 18.5 5 17.5 5.2 16.5L5.5 14L3.5 14L5.5 10C7 7 8.5 2.5 13 2.5C17.8 2.5 20.8 5.8 20.8 10C20.8 13 19.5 15 17.5 16.5L17.5 21.5',
    ),
    path('M8.5 12.5L18 12.5'),
    path('M10.5 12.5A2.75 2.75 0 0 1 16 12.5'),
    path('M13.25 7.2L13.25 5.5M9.7 8.8L8.8 7.9M16.8 8.8L17.7 7.9'),
  ],
  'lifebuoy-heart': (p) => [
    round(12, 12, 9.5, p),
    round(12, 12, 6, p),
    path('M5.3 5.3L7.76 7.76M18.7 5.3L16.24 7.76M5.3 18.7L7.76 16.24M18.7 18.7L16.24 16.24'),
    path(
      'M12 15C11 14.4 8.8 12.8 8.8 10.8C8.8 9.8 9.6 9 10.5 9S12 9.7 12 10.5C12 9.7 12.6 9 13.5 9S15.2 9.8 15.2 10.8C15.2 12.8 13 14.4 12 15Z',
    ),
  ],
  'key-to-head': (p) => [
    path(
      'M9 21.5L9 18.5L7 18.5C5.8 18.5 5 17.5 5.2 16.5L5.5 14L3.5 14L5.5 10C7 7 8.5 2.5 13 2.5C17.8 2.5 20.8 5.8 20.8 10C20.8 13 19.5 15 17.5 16.5L17.5 21.5',
    ),
    round(10.5, 10, 2.5, p),
    path('M13 10L17.8 10M15.5 10L15.5 12.5M17.8 10L17.8 12'),
  ],
  'broken-chain': () => [
    path('M10.5 7.5L12 6C13.65 4.35 16.35 4.35 18 6S19.65 10.35 18 12L16.5 13.5'),
    path('M13.5 16.5L12 18C10.35 19.65 7.65 19.65 6 18S4.35 13.65 6 12L7.5 10.5'),
    path('M7.5 4.5L8.5 6.5M4.5 7.5L6.5 8.5M16.5 19.5L15.5 17.5M19.5 16.5L17.5 15.5'),
  ],
  'dove-bird': () => [
    path(
      'M3 8C5 8 7 8.5 8.3 10C8.8 6.5 11.3 3.5 14.7 3C14.7 6 14.2 8.5 13.7 10C15.2 10 16.2 9.5 17.1 8.5C18.1 7.5 19.1 8.1 20 9.1L21 10.1C20 10.3 19.4 10.8 19.2 11.6C18.6 15.6 15.4 19 11 19C9.5 19 8 18.7 7 18.2L3 20.5L5.1 15.5C3.7 13.5 3 11 3 8Z',
    ),
    dot(16.5, 11.5),
  ],
  'butterfly-release': () => [
    path('M14 7C11 4 8.5 2.5 7.5 4S8 9 11 9.5C9 10 8.5 12 10.2 12.5C11.9 12.9 14 11.8 14 10.5Z'),
    path('M14 7C17 4 19.5 2.5 20.5 4S20 9 17 9.5C19 10 19.5 12 17.8 12.5C16.1 12.9 14 11.8 14 10.5Z'),
    path('M3 16.5L5.5 16.5L8 14.5L13.5 14.5C15.5 14.5 15.5 17.5 13.5 17.5L10.5 17.5'),
    path('M13.5 17.5L18.5 14C20.2 12.9 21.7 15 20.3 16.3L16 20C15.4 20.6 14.5 21 13.5 21L3 21'),
  ],
  'kite-release': () => [
    path('M16 2.5L21.5 8L14 14.5L9.5 10Z'),
    path('M16 2.5L14 14.5M9.5 10L21.5 8'),
    path('M14 14.5C13 17.5 17 17 16 19.5C15.5 20.7 13.5 20.3 13 21.5'),
    path('M2.5 15.5C4.5 15.5 6 16.3 7.5 17.3L9.5 18.5C10.7 19.3 9.9 21 8.5 20.5L5.5 19.5'),
  ],
  'jar-of-notes': (p) => [
    rect(7, 2.5, 10, 3.5, R(1, p, 1.75)),
    path('M8 6C8 7.5 5 8 5 11L5 19A2.5 2.5 0 0 0 7.5 21.5L16.5 21.5A2.5 2.5 0 0 0 19 19L19 11C19 8 16 7.5 16 6'),
    poly(
      [
        [7.53, 11.07],
        [12.43, 10.03],
        [13.47, 14.93],
        [8.57, 15.97],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    poly(
      [
        [11.97, 14.52],
        [16.86, 15.56],
        [16.03, 19.48],
        [11.14, 18.44],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
  ],
  'reward-sticker-chart': (p) => [
    rect(3, 3, 18, 18, R(2.5, p, 9)),
    path('M12 3L12 21'),
    path('M3 12L21 12'),
    path('M7.5 5L8.3 6.7L10 7L8.7 8.2L9.1 10L7.5 9.1L5.9 10L6.3 8.2L5 7L6.7 6.7Z'),
    path('M16.5 5L17.3 6.7L19 7L17.7 8.2L18.1 10L16.5 9.1L14.9 10L15.3 8.2L14 7L15.7 6.7Z'),
    path('M7.5 14L8.3 15.7L10 16L8.7 17.2L9.1 19L7.5 18.1L5.9 19L6.3 17.2L5 16L6.7 15.7Z'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'walking-in-nature': P(6, ['walk'], lift([0, 1, 2], [7.75, 21.5], 1), swing(3, [17, 13.5], 6)),
  'sunrise-head': P(4, ['rise'], lift([2, 3], [13.25, 9], 1)),
  'lifebuoy-heart': P(4, ['bob'], pop(3, [12, 12], 0.15), on([0, 1, 2], [12, 12], wave(1, { n: 2, r: 6 }))),
  'key-to-head': P(3, ['unlock'], swing([1, 2], [10.5, 10], 30)),
  'broken-chain': P(3, ['snap'], lift(0, [19.24, 4.76], 1), lift(1, [4.76, 19.24], 1)),
  'dove-bird': P(2, ['flap'], swing(0, [12, 11.75], 6), lift(1, [16.5, 11.5], 0.8)),
  'butterfly-release': P(4, ['flutter'], lift([0, 1], [14, 8], 1.5), on([0, 1], [14, 8.5], wave(1, { n: 2, h: 0.15 }))),
  'kite-release': P(4, ['soar'], lift([0, 1, 2], [21.5, 2.5], 1.5), swing(2, [14, 14.5], 10)),
  'jar-of-notes': P(4, ['rattle'], swing(ALL, [12, 21.5], 8)),
  'reward-sticker-chart': P(6, ['stick'], pop([3, 4], [12, 7.5], 0.15), pop(5, [7.5, 16.5], 0.2)),
}
