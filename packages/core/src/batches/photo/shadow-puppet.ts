// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, on, P, type PoseSpec, press, pulse, rattle, swing } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'shadow-puppet': 'photo',
  'puppet-theater': 'photo',
  'juggling-club': 'photo',
  'juggling-ball': 'photo',
  diabolo: 'photo',
  'tightrope-walker': 'photo',
  trapeze: 'photo',
  'aerial-silk': 'photo',
  'acrobat-hoop': 'photo',
  'human-cannon': 'photo',
}

export const recipes: Record<string, Recipe> = {
  'shadow-puppet': (p) => [
    rect(2.5, 3, 19, 14.5, R(2, p, 7.25)),
    path(
      'M9 14.5C8 12 8.5 9.5 10.5 9L10 5.5C11.5 5.5 12.5 7 12.5 9C13 7.5 14.5 6 16 6C16 8 15 9.5 13.5 10C15.5 11 16.5 12 16.5 13.5L13 14.5z',
    ),
    path('M12 14.5L12 21.5'),
    path('M7 21.5L17 21.5'),
  ],
  'puppet-theater': (p) => [
    path('M2.5 7L5 3H19L21.5 7C20 9 17 9 15.5 7C14 9 10 9 8.5 7C7 9 4 9 2.5 7z'),
    path('M4 8.23L4 20.85M20 8.5L20 20.85'),
    round(12, 12.5, 2.5, p),
    path('M9 17C9 14 15 14 15 17'),
    rect(4, 17, 16, 4, R(0.5, p, 2)),
  ],
  'juggling-club': (p) => [
    path(
      'M18.01 4.58L19.42 5.99L17.3 8.82C17.3 11.65 15.54 14.12 13.77 15.18L8.96 16.74L7.19 18.51L5.49 16.81L7.26 15.04L8.82 10.23C9.88 8.46 12.35 6.7 15.18 6.7Z',
    ),
    path('M9.75 9.04L14.96 14.25'),
    round(5.636038969321072, 18.36396103067893, 1.5, p),
  ],
  'juggling-ball': (p) => [
    round(5.5, 17.5, 3, p),
    round(12, 7, 3, p),
    round(18.5, 17.5, 3, p),
    path('M7.5 8.5C6 9.5 5 11 4.8 12.5'),
    path('M16.5 8.5C18 9.5 19 11 19.2 12.5'),
  ],
  diabolo: (p) => [
    poly(
      [
        [3, 3.5],
        [12, 8],
        [12, 10],
        [3, 14.5],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    poly(
      [
        [21, 3.5],
        [12, 8],
        [12, 10],
        [21, 14.5],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M3 20.5L12 10L21 20.5'),
  ],
  'tightrope-walker': (p) => [
    round(12, 5.5, 2, p),
    path('M12 7.5L12 14'),
    pline(
      [
        [3, 9.5],
        [12, 11],
        [21, 9.5],
      ],
      [0, 0.5, 0],
      p,
    ),
    path('M12 14L9 20.5M12 14L14 16.5L13 20.5'),
    path('M2.5 20.5L21.5 20.5'),
  ],
  trapeze: (p) => [
    path('M5 2.5L4 9M19 2.5L20 9'),
    path('M4 9L20 9'),
    path('M8.5 9L12 13.5L15.5 9'),
    round(12, 8, 1.5, p),
    path('M12 13.5V16.5L9 21.5M12 16.5L15 21.5'),
  ],
  'aerial-silk': (p) => [
    path('M11 2.5C11 9 18.5 11 17 15.5C16 18.5 11.5 18 11 21.5'),
    path('M16 2.5C16 6 14.5 7.5 13 9.5'),
    round(9, 10, 2, p),
    path('M10.03 11.72L13.5 14L16.5 12M13.5 14L10.5 17L7 16'),
  ],
  'acrobat-hoop': (p) => [
    path('M12 2.5L12 5'),
    round(12, 13.5, 8.5, p),
    round(12, 9.5, 2, p),
    path('M11.75 12.79C10 14.5 11 17 14 17.5L18.5 15M12 13L8.5 10M11.5 16L7.54 20.74'),
  ],
  'human-cannon': (p) => [
    poly(
      [
        [2.5, 14.5],
        [13.5, 8],
        [16.5, 13],
        [5.5, 19],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    round(7, 18, 3.5, p),
    round(17.5, 6.5, 2, p),
    path('M15.45 9.35L19 10.5L21 8M15.5 9.5L14 5L15.5 3'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'shadow-puppet': P(4, ['swing'], swing(1, [12, 14.5], 8)),
  'puppet-theater': P(5, ['bob'], lift([2, 3], [12, 13.5], 1)),
  'juggling-club': P(3, ['toss'], swing(ALL, [11.78, 12.22], 25)),
  'juggling-ball': P(
    5,
    ['juggle'],
    on(0, [5.5, 17.5], pulse(1, { t: 0, w: 0.6, y: -2 })),
    on(1, [12, 7], pulse(1, { t: 0.2, w: 0.6, y: 1.5 })),
    on(2, [18.5, 17.5], pulse(1, { t: 0.4, w: 0.6, y: -2 })),
  ),
  diabolo: P(3, ['spin'], rattle([0, 1], [12, 9], 1)),
  'tightrope-walker': P(5, ['balance'], swing([0, 1, 2, 3], [12, 20.5], 8)),
  trapeze: P(5, ['swing'], swing(ALL, [12, 2.5], 12)),
  'aerial-silk': P(4, ['swing'], swing(ALL, [12.1, 2.5], 6)),
  'acrobat-hoop': P(4, ['spin'], swing(ALL, [12, 2.5], 10)),
  'human-cannon': P(4, ['fire'], lift([2, 3], [17.5, 6.75], 1.5), press(0, [3.12, 13.54], 1)),
}
