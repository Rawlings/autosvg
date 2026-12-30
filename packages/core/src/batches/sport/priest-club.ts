// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'priest-club': 'sport',
  'ice-auger': 'sport',
  'ice-fishing-hut': 'sport',
  'tip-up-flag': 'sport',
  'kayak-paddle': 'sport',
  'bass-boat': 'sport',
  'fishing-pier': 'sport',
  'catch-ruler': 'sport',
  'hanging-scale': 'sport',
  'bite-alarm': 'sport',
}

export const recipes: Record<string, Recipe> = {
  'priest-club': () => [
    path(
      'M9.5 12.5C11.5 10.5 12 6.5 14.5 4.5S19.5 3.5 20.5 6S18.5 10 16 11.5S12.5 14 10.5 16L7 19.5C6 20.5 4.5 20 4 19.2S3.5 17.5 4.5 16.5Z',
    ),
    path('M7 14.5L9.5 17'),
    path('M10.36 11.41L12.81 13.78'),
  ],
  'ice-auger': () => [
    path('M9.5 2.5L14.5 2.5M12 2.5L12 4.5L17 4.5L17 8L12 8L12 10.5'),
    path('M12 10.5L12 19.5'),
    path('M12 10.8C17.5 11 18 13 12 14S6.5 17 12 17.5'),
    path('M8.5 19.5L15.5 19.5'),
    path('M2.5 21.5L21.5 21.5'),
  ],
  'ice-fishing-hut': (p) => [
    poly(
      [
        [3, 9],
        [12.5, 7],
        [12.5, 17],
        [3, 17],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M5.5 8.5L5.5 3.5L8 3.5L8 8'),
    pline(
      [
        [6.2, 17],
        [6.2, 12.5],
        [9.7, 12.5],
        [9.7, 17],
      ],
      [0, 0.8, 0.8, 0],
      p,
    ),
    path('M2.5 20.5L13 20.5C14.5 20.5 15.5 19.5 15.5 18'),
    path('M5 17L5 20.5'),
    path('M10.5 17L10.5 20.5'),
    path('M12.5 14L18.5 11L18.5 18.5'),
    path('M15.6 20C15.6 19.2 16.9 18.5 18.5 18.5S21.4 19.2 21.4 20S20.1 21.5 18.5 21.5S15.6 20.8 15.6 20Z'),
  ],
  'tip-up-flag': (p) => [
    path('M2.5 16L8 16M14 16L21.5 16'),
    path('M4.5 10.5L17.5 13.5'),
    path('M4.5 13.5L17.5 10.5'),
    path('M11 12L11 2.76'),
    poly(
      [
        [11, 2.5],
        [19, 4.8],
        [11, 7.2],
      ],
      [0.5, 0.5, 0.5],
      p,
    ),
    path('M11 12L11 18'),
    round(11, 19.5, 1.5, p),
  ],
  'kayak-paddle': () => [
    path('M9.5 14.5L14.5 9.5'),
    path('M14.5 9.5C13.2 7.5 13.5 6 15 4.8C17 3 19 2.4 20.8 2.8C21.6 3 21.7 4 21.4 5.5C20.5 9 17.5 11.5 14.5 9.5Z'),
    path('M9.5 14.5C10.8 16.5 10.5 18 9 19.2C7 21 5 21.6 3.2 21.2C2.4 21 2.3 20 2.6 18.5C3.5 15 6.5 12.5 9.5 14.5Z'),
    path('M14.5 9.5L18.5 5.5'),
    path('M9.5 14.5L5.5 18.5'),
    path('M10.1 12.3L11.7 13.9'),
    path('M12.3 10.1L13.9 11.7'),
  ],
  'bass-boat': (p) => [
    path('M3 11L21.5 11C20 14 17.5 15.5 14.5 15.5L4.5 15.5Z'),
    path('M11.5 11L11.5 7.5'),
    pline(
      [
        [9.5, 4],
        [10, 7.5],
        [14, 7.5],
      ],
      [0, 1, 0],
      p,
    ),
    path('M16 11L18.5 8'),
    rect(2.5, 6, 3.5, 3, R(1, p, 1.5)),
    path('M4.2 9L4.2 11'),
    path('M3 19C4.5 17.8 6 17.8 7.5 19S10.5 20 12 19S15 17.8 16.5 19S19.5 20 21 19'),
  ],
  'fishing-pier': (p) => [
    rect(2.5, 10, 14.5, 2.5, R(0.8, p, 1.25)),
    path('M2.5 6L14.5 6'),
    path('M4.5 6L4.5 10M9.5 6L9.5 10M14.5 6L14.5 10'),
    path('M4.5 12.5L4.5 17M9.5 12.5L9.5 17M14.5 12.5L14.5 17'),
    path('M15.5 10L21.5 3.5L21.5 15.5'),
    path('M3 20C4.5 18.8 6 18.8 7.5 20S10.5 21 12 20S15 18.8 16.5 20S19.5 21 21 20'),
  ],
  'catch-ruler': (p) => [
    path('M4 8C6.5 4 12.5 3.5 16 8C12.5 12.5 6.5 12 4 8Z'),
    path('M16 8L20.5 4.5L20.5 11.5Z'),
    dot(7.5, 7.5),
    rect(3, 15, 18, 5.5, R(1.5, p, 2.75)),
    path('M7.5 15L7.5 17.5'),
    path('M12 15L12 17.5'),
    path('M16.5 15L16.5 17.5'),
  ],
  'hanging-scale': (p) => [
    round(12, 4, 1.5, p),
    rect(7, 5.5, 10, 11, R(2.5, p, 5)),
    round(12, 10.5, 2.5, p),
    path('M12 10.5L13.77 8.73'),
    path('M12 16.5L12 19C12 22 7.5 22 7.5 19'),
  ],
  'bite-alarm': (p) => [
    path('M9 4L12 8.5L15 4'),
    rect(8, 8.5, 8, 9.5, R(2, p, 4)),
    dot(12, 13),
    path('M12 18L12 21'),
    path('M5 10C3.5 12 3.5 14.5 5 16.5'),
    path('M19 10C20.5 12 20.5 14.5 19 16.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'priest-club': P(3, ['bonk'], swing(ALL, [3.67, 20.06], 10)),
  'ice-auger': P(5, ['drill'], rattle([1, 2, 3], [12, 15], 0.8)),
  'ice-fishing-hut': P(8, ['bob'], lift(6, [12.5, 14], 1)),
  'tip-up-flag': P(7, ['spring'], swing([3, 4], [11, 12], 8)),
  'kayak-paddle': P(7, ['paddle'], swing(ALL, [12, 12], 12)),
  'bass-boat': P(7, ['bob'], swing(ALL, [12, 19.83], 4)),
  'fishing-pier': P(6, ['ripple'], rattle(5, [12, 19.96], 1), swing(4, [15.5, 10], 6)),
  'catch-ruler': P(7, ['flop'], swing([0, 1, 2], [12.25, 8], 6)),
  'hanging-scale': P(5, ['sway'], swing(ALL, [12, 3.5], 6)),
  'bite-alarm': P(6, ['ring'], pop([4, 5], [12, 13.25], 0.15), rattle(0, [12, 8.5], 0.8)),
}
