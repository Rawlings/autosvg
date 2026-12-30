// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, on, P, type PoseSpec, pop, pulse, swing, wave } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'dressing-room-mirror': 'photo',
  'makeup-kit': 'photo',
  'fake-mustache': 'photo',
  'costume-rack': 'photo',
  tutu: 'photo',
  'ballet-slipper': 'photo',
  'venetian-mask': 'photo',
  'noh-mask': 'photo',
  'kabuki-face': 'photo',
  'ventriloquist-dummy': 'photo',
}

export const recipes: Record<string, Recipe> = {
  'dressing-room-mirror': (p) => [
    rect(7, 4, 10, 13.5, R(2, p, 5)),
    path('M2.5 20.5L21.5 20.5'),
    dot(4, 6.5),
    dot(4, 14),
    dot(20, 6.5),
    dot(20, 14),
  ],
  'makeup-kit': (p) => [
    rect(4.5, 2.5, 15, 9.5, R(2, p, 4.75)),
    rect(2.5, 12, 19, 9.5, R(2, p, 4.75)),
    round(7.5, 16.5, 2, p),
    round(13, 16.5, 2, p),
    path('M18 14.5L18 19'),
  ],
  'fake-mustache': () => [
    path(
      'M12 6.5C10.5 4 8 4 6.5 6C5 8 3.5 8.5 2.5 7C2.5 10.5 4.5 12.5 7 12.5C9.5 12.5 11.5 11 12 9.5C12.5 11 14.5 12.5 17 12.5C19.5 12.5 21.5 10.5 21.5 7C20.5 8.5 19 8 17.5 6C16 4 13.5 4 12 6.5Z',
    ),
    path('M12 9.5L12 19.5'),
  ],
  'costume-rack': (p) => [
    path('M2.5 21V3.5H21.5V21'),
    poly(
      [
        [8, 6.5],
        [11.5, 17],
        [4.5, 17],
      ],
      [0.5, 0.5, 0.5],
      p,
    ),
    path('M8 3.5L8 6.5'),
    path('M16 6.5L13 9V11.5L14.5 11V17H17.5V11L19 11.5V9z'),
    path('M16 3.5L16 6.5'),
  ],
  tutu: () => [
    path('M9 3V6C10 7 11 7 12 6C13 7 14 7 15 6V3L14 11H10z'),
    path('M10 11L2.5 15C4 17.5 6 17 7 16C8 18.5 11 18.5 12 17C13 18.5 16 18.5 17 16C18 17 20 17.5 21.5 15L14 11'),
    path('M9.5 21.5L9.97 18.02'),
    path('M14.5 21.5L14.03 18.02'),
  ],
  'ballet-slipper': () => [
    path('M7.5 8C8.5 12 7 16 7.5 21.5L11.5 21.5C11.5 17 17.5 13 16 8C13.5 11.5 10 11.5 7.5 8Z'),
    path('M7.5 18L12.32 18'),
    path('M7.5 8L14.5 2.5M16 8L9 2.5'),
  ],
  'venetian-mask': () => [
    path(
      'M2.5 10C6 12 9 11 12 12C15 11 18 12 21.5 10C21.5 16 19 19.5 15.5 19.5C13.5 19.5 13 17 12 17S10.5 19.5 8.5 19.5C5 19.5 2.5 16 2.5 10Z',
    ),
    path('M6 14.5C7 13.5 8.5 13.5 9.5 15C8.5 16 7 16 6 14.5Z'),
    path('M18 14.5C17 13.5 15.5 13.5 14.5 15C15.5 16 17 16 18 14.5Z'),
    path('M12 12C11 8 13 5 17 4.5C17 8 15 10.5 12 12Z'),
  ],
  'noh-mask': () => [
    path('M12 2.5C17 2.5 19 6 19 11C19 17 15.5 21.5 12 21.5S5 17 5 11C5 6 7 2.5 12 2.5z'),
    path('M5.3 7.96C8.5 8 11 7 12 5C13 7 15.5 8 18.7 7.96'),
    path('M7.5 12L10 12'),
    path('M14 12L16.5 12'),
    path('M10 17C11 16.3 13 16.3 14 17'),
  ],
  'kabuki-face': () => [
    path('M12 2.5C17 2.5 19.5 6 19.5 11C19.5 17 15.5 21.5 12 21.5S4.5 17 4.5 11C4.5 6 7 2.5 12 2.5z'),
    path('M10.5 11.5C9 10 7.5 9 7.5 6M13.5 11.5C15 10 16.5 9 16.5 6'),
    dot(9, 13),
    dot(15, 13),
    path('M8 16.5C10 17.5 11 16 12 16S14 17.5 16 16.5'),
  ],
  'ventriloquist-dummy': (p) => [
    round(12, 10, 7.5, p),
    dot(9, 8.5),
    dot(15, 8.5),
    path('M9.5 17V13H14.5V17'),
    path('M8 18.5V21.5L12 20L16 21.5V18.5L12 20z'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'dressing-room-mirror': P(6, ['glow'], pop([2, 4], [12, 6.5], 0.1), pop([3, 5], [12, 14], 0.1)),
  'makeup-kit': P(5, ['open'], swing(0, [12, 12], 4)),
  'fake-mustache': P(2, ['swing'], swing(ALL, [12, 19.5], 8)),
  'costume-rack': P(5, ['swing'], swing([1, 2], [8, 3.5], 8), swing([3, 4], [16, 3.5], -8)),
  tutu: P(
    4,
    ['twirl'],
    on(1, [12, 11], wave(1, { n: 2, h: 0.08 })),
    on(0, [12, 11], pulse(1, { t: 0.2, w: 0.6, y: -0.6 })),
  ),
  'ballet-slipper': P(3, ['dance'], swing(ALL, [11.82, 21.5], 6)),
  'venetian-mask': P(4, ['swing'], swing(ALL, [12, 12], 6)),
  'noh-mask': P(5, ['nod'], swing(ALL, [12, 21.5], 5)),
  'kabuki-face': P(5, ['pop'], pop(1, [12, 8.75], 0.1)),
  'ventriloquist-dummy': P(
    5,
    ['talk'],
    on(3, [12, 13], pulse(1, { t: 0, w: 0.5, y: 0.2 })),
    on([0, 1, 2], [12, 17], wave(1, { n: 2, r: 4 })),
  ),
}
