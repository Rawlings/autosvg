// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, on, P, type PoseSpec, pop, press, rattle, swing, wave } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'meeting-table': 'office',
  'conference-chairs': 'office',
  'partition-screen': 'office',
  'locker-cabinet': 'office',
  'mail-cart': 'office',
  'padded-envelope': 'office',
  'swivel-stool': 'office',
  'desk-fan': 'office',
  'acrylic-sign-holder': 'office',
  'badge-reel': 'office',
}

export const recipes: Record<string, Recipe> = {
  'meeting-table': (p) => [
    rect(3.5, 8.5, 17, 7, R(3.5, p, 3.5)),
    path('M6 5.5C6 2 10.5 2 10.5 5.5ZM13.5 5.5C13.5 2 18 2 18 5.5Z'),
    path('M6 18.5C6 22 10.5 22 10.5 18.5ZM13.5 18.5C13.5 22 18 22 18 18.5Z'),
  ],
  'conference-chairs': (p) => [
    rect(3.5, 3, 7, 9, R(2, p, 3.5)),
    rect(13.5, 3, 7, 9, R(2, p, 3.5)),
    path('M2.5 15.5L12.5 15.5'),
    path('M11.5 15.5L21.5 15.5'),
    path('M4.5 15.5L3.5 21M9.5 15.5L10.5 21'),
    path('M14.5 15.5L13.5 21M19.5 15.5L20.5 21'),
  ],
  'partition-screen': () => [
    path('M2.5 5.5L9 3L9 16.5L2.5 19Z'),
    path('M9 3L15 5.5L15 19L9 16.5Z'),
    path('M15 5.5L21.5 3L21.5 16.5L15 19Z'),
    path('M2.5 19L2.5 21.5'),
    path('M15 19L15 21.5'),
    path('M21.5 16.5L21.5 19'),
  ],
  'locker-cabinet': (p) => [
    rect(4, 2.5, 16, 19, R(2, p, 8)),
    path('M12 2.5L12 21.5'),
    path('M7 6.5L9 6.5'),
    path('M15 6.5L17 6.5'),
    path('M9 12L9 14'),
    path('M17 12L17 14'),
  ],
  'mail-cart': (p) => [
    poly(
      [
        [4, 10],
        [20, 10],
        [18, 16],
        [6, 16],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    pline(
      [
        [7, 10],
        [7, 3.5],
        [16, 3.5],
        [16, 10],
      ],
      [0, 1, 1, 0],
      p,
    ),
    path('M7 4.5L11.5 7.5L16 4.5'),
    round(8, 19, 2, p),
    round(16, 19, 2, p),
  ],
  'padded-envelope': (p) => [
    rect(2.5, 4.5, 19, 15, R(3.5, p, 7.5)),
    rect(5.5, 7.5, 13, 9, R(0.5, p, 4.5)),
    pline(
      [
        [5.65, 7.65],
        [12, 12.5],
        [18.35, 7.65],
      ],
      [0, 0.5, 0],
      p,
    ),
  ],
  'swivel-stool': (p) => [
    rect(5, 3, 14, 4.5, R(2.25, p, 2.25)),
    path('M12 7.5L12 17.5'),
    path('M8 13L16 13'),
    pline(
      [
        [4.5, 21],
        [12, 17.5],
        [19.5, 21],
      ],
      [0, 0.5, 0],
      p,
    ),
  ],
  'desk-fan': (p) => [
    round(12, 10, 7, p),
    round(12, 10, 1.5, p),
    path('M12 8.5C11.2 6.5 12.5 5 14.5 5.5M13.3 10.8C15.3 11.2 15.8 13 14.3 14M10.7 10.8C9.4 12.3 7.5 11.8 7.3 10'),
    path('M12 17L12 21'),
    path('M7.5 21L16.5 21'),
  ],
  'acrylic-sign-holder': (p) => [
    rect(5.5, 2.5, 13, 15.5, R(1, p, 6.5)),
    poly(
      [
        [3, 18],
        [21, 18],
        [19, 21.5],
        [5, 21.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M9 7L15 7'),
    path('M9 11L15 11'),
  ],
  'badge-reel': (p) => [
    round(12, 6, 3.5, p),
    dot(12, 6),
    path('M12 9.5L12 13'),
    rect(6, 13, 12, 8.5, R(2, p, 4.25)),
    path('M10 15.5L14 15.5'),
    path('M9 18.5L15 18.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'meeting-table': P(3, ['gather'], lift(1, [12, 4.19], 0.9), lift(2, [12, 19.81], -0.9)),
  'conference-chairs': P(6, ['settle'], press([0, 1], [12, 7.5], 0.8)),
  'partition-screen': P(6, ['fold'], pop(ALL, [12, 12.25], 0.1)),
  'locker-cabinet': P(6, ['open'], press([4, 5], [13, 13], 0.9)),
  'mail-cart': P(5, ['roll'], rattle(ALL, [12, 21], 0.9)),
  'padded-envelope': P(3, ['pop'], pop(ALL, [12, 12], 0.1)),
  'swivel-stool': P(4, ['swivel'], on(0, [12, 5.25], wave(1, { n: 2, s: 0.1 })), swing(0, [12, 7.5], 6)),
  'desk-fan': P(5, ['spin'], swing([1, 2], [12, 10], 25)),
  'acrylic-sign-holder': P(4, ['glint'], pop([2, 3], [12, 9], 0.15)),
  'badge-reel': P(6, ['pull'], lift([2, 3, 4, 5], [12, 9.5], -1)),
}
