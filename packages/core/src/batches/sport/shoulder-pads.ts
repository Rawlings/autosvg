// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, on, P, type PoseSpec, pop, press, pulse, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'shoulder-pads': 'sport',
  'kicking-tee': 'sport',
  'catcher-mask': 'sport',
  'catcher-mitt': 'sport',
  'home-plate': 'sport',
  'batting-helmet': 'sport',
  'batting-cage': 'sport',
  'pitching-machine': 'sport',
  softball: 'sport',
  'golf-bag': 'sport',
}

export const recipes: Record<string, Recipe> = {
  'shoulder-pads': () => [
    path(
      'M8.5 5C8.5 7.8 10 9.5 12 9.5S15.5 7.8 15.5 5C19 5.5 21.5 8.5 21.5 13.5L17.5 15L16.5 19.5L7.5 19.5L6.5 15L2.5 13.5C2.5 8.5 5 5.5 8.5 5Z',
    ),
    path('M2.65 11.45C6 10.5 8 11.5 9 14'),
    path('M21.35 11.45C18 10.5 16 11.5 15 14'),
    path('M10 12.5L14 16'),
    path('M14 12.5L10 16'),
  ],
  'kicking-tee': () => [
    path('M12 2.5C15 4.5 16.5 7 16.5 10S15 15 12 17C9 15 7.5 13 7.5 10S9 4.5 12 2.5Z'),
    path('M12 7L12 12'),
    path('M10.5 8.5L13.5 8.5'),
    path('M10.5 10.5L13.5 10.5'),
    path('M10 17L6.5 21L17.5 21L14 17'),
  ],
  'catcher-mask': () => [
    path('M12 2.5C17 2.5 19.5 5.5 19.5 11C19.5 16.5 16 21.5 12 21.5S4.5 16.5 4.5 11C4.5 5.5 7 2.5 12 2.5Z'),
    path('M4.62 9L19.38 9'),
    path('M4.85 14L19.15 14'),
    path('M9 9L9 14'),
    path('M15 9L15 14'),
  ],
  'catcher-mitt': (p) => [
    path(
      'M9 21L9 18.5C5.5 17.5 3 15 3 12.5C3 10.7 4.8 10 6.3 11.2L7.5 12L7.5 8C7.5 5 10 3 14 3S21 6 21 11S19 18.5 16.5 19.5L16.5 21Z',
    ),
    round(14, 11.5, 3, p),
    path('M11 3.5L11.5 6.5'),
    path('M17.06 3.67L16.5 6.5'),
  ],
  'home-plate': () => [path('M5 4.5L19 4.5L21 10.5L12 16.5L3 10.5Z'), path('M3 10.5L3 13.5L12 20L21 13.5L21 10.5')],
  'batting-helmet': (p) => [
    path('M3 12.5C3 7.5 6.5 4 11 4S19 7 19 12.5L21 12.5L21 15L13 15C13 18 11.5 20 9 20C5.5 20 3 17 3 12.5Z'),
    round(9, 13.5, 2, p),
    path('M13 12.5L19 12.5'),
  ],
  'batting-cage': (p) => [
    path('M3 21L3 9C3 5.5 6.5 3.5 12 3.5S21 5.5 21 9L21 21'),
    path('M3 9L21 9'),
    path('M8 4L8 9'),
    path('M16 4L16 9'),
    poly(
      [
        [8, 17.5],
        [13.5, 12.5],
        [15, 14],
        [9.5, 19],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    round(16.5, 18, 1.5, p),
  ],
  'pitching-machine': (p) => [
    poly(
      [
        [4.5, 2.5],
        [11.5, 2.5],
        [10, 7],
        [6, 7],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    round(8, 12, 5, p),
    dot(8, 12),
    path('M8 17L4 21.5'),
    path('M8 17L12 21.5'),
    round(19, 12, 2.5, p),
    path('M16 7L21 6'),
  ],
  softball: (p) => [
    round(12, 12, 9, p),
    path('M5.7 5.6C9.4 9.2 9.4 14.8 5.7 18.4'),
    path('M18.3 5.6C14.6 9.2 14.6 14.8 18.3 18.4'),
    path('M7.8 8.66L10 8'),
    path('M7.8 15.34L10 16'),
    path('M14 8L16.2 8.66'),
    path('M14 16L16.2 15.34'),
  ],
  'golf-bag': (p) => [
    rect(8.5, 9, 9.5, 12.5, R(2.5, p, 4.75)),
    pline(
      [
        [11, 9],
        [10, 3.5],
        [8, 4.5],
      ],
      [0, 0.5, 0],
      p,
    ),
    round(16, 4.5, 2, p),
    path('M15.5 9L16 6.5'),
    rect(11.5, 13.5, 4, 4.5, R(1, p, 2)),
    path('M8.5 11.5C5 12.5 5 18 8.5 19'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'shoulder-pads': P(5, ['hit'], press([0, 1, 2, 3, 4], [12, 12.25], 1)),
  'kicking-tee': P(
    5,
    ['kick'],
    on([0, 1, 2, 3], [12, 17], pulse(1, { t: 0.2, w: 0.6, y: -1.2, r: 14 })),
    press(4, [12, 21], 0.8),
  ),
  'catcher-mask': P(5, ['nod'], swing(ALL, [12, 21.5], 6)),
  'catcher-mitt': P(4, ['catch'], on(1, [14, 11.5], pulse(1, { t: 0, w: 0.6, x: 1, y: -1.5 })), pop(0, [12, 21], 0.06)),
  'home-plate': P(2, ['slide'], press(0, [12, 10.5], 1.2), press(1, [12, 15.25], 0.4)),
  'batting-helmet': P(3, ['hit'], swing(ALL, [12, 20], 7)),
  'batting-cage': P(
    6,
    ['hit'],
    swing(4, [8.23, 18.81], 14),
    on(5, [16.5, 18], pulse(1, { t: 0.4, w: 0.6, x: 1.5, y: -2 })),
  ),
  'pitching-machine': P(7, ['pitch'], on(5, [19, 12], pulse(1, { t: 0.2, w: 0.6, x: 1.2 })), rattle(0, [8, 4.75], 0.8)),
  softball: P(7, ['roll'], swing(ALL, [12, 12], 25)),
  'golf-bag': P(6, ['step'], swing(ALL, [11.94, 21.5], 5)),
}
