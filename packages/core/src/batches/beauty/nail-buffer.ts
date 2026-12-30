// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { on, P, type PoseSpec, pulse, wave } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'nail-buffer': 'beauty',
  'cuticle-nipper': 'beauty',
  'nail-drill': 'beauty',
  'nail-lamp': 'beauty',
  'nail-tip': 'beauty',
  'nail-art-brush': 'beauty',
  'hand-cream-tube': 'beauty',
  'serum-bottle': 'beauty',
  'essential-oil-bottle': 'beauty',
}

export const recipes: Record<string, Recipe> = {
  'nail-buffer': (p) => [
    rect(3.5, 3, 12, 6, R(2, p, 3)),
    path('M19 3.5C19.3 5.2 20 6 21.5 6.25C20 6.5 19.3 7.3 19 9C18.7 7.3 18 6.5 16.5 6.25C18 6 18.7 5.2 19 3.5Z'),
    path('M3.5 6L15.5 6'),
    path('M7.5 21.5V15C7.5 12.5 9.5 11 12 11S16.5 12.5 16.5 15V21.5'),
    path('M10 17.5V15.5C10 14.25 11 13.75 12 13.75S14 14.25 14 15.5V17.5Z'),
  ],
  'cuticle-nipper': (p) => [
    path('M11 3.5C8.5 4.75 7.5 7 7.5 10L11 10Z'),
    path('M13 3.5C15.5 4.75 16.5 7 16.5 10L13 10Z'),
    round(12, 12.5, 2.5, p),
    path('M10.06 14.08C7 15.5 5.5 17.5 6.5 21'),
    path('M13.94 14.08C17 15.5 18.5 17.5 17.5 21'),
  ],
  'nail-drill': (p) => [
    poly(
      [
        [8.5, 14.5],
        [16, 7],
        [19, 10],
        [11.5, 17.5],
      ],
      [1.25, 1.25, 1.25, 1.25],
      p,
    ),
    poly(
      [
        [8.5, 14.5],
        [11.5, 17.5],
        [8, 19],
        [7, 18],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M7.5 18.5L4.5 21.5'),
    path('M17.5 8.5C21 5 18.5 2.5 15.5 2.5'),
  ],
  'nail-lamp': () => [
    path(
      'M2.5 20.5V13C2.5 7.5 6.5 4.5 12 4.5S21.5 7.5 21.5 13V20.5H17.5V15C17.5 13 15.5 11.5 12 11.5S6.5 13 6.5 15V20.5Z',
    ),
    path('M10 8L14 8'),
    path('M12 15L12 17'),
    path('M9.5 15.5L10 17.5'),
    path('M14.5 15.5L14 17.5'),
  ],
  'nail-tip': () => [
    path('M12 2.5C14.75 4.5 15.75 7.5 15.75 10.5V13C13.5 15 10.5 15 8.25 13V10.5C8.25 7.5 9.25 4.5 12 2.5Z'),
    path('M8.4 8.5C10.5 6.75 13.5 6.75 15.6 8.5'),
    path('M8.25 11C6.5 11.5 5.5 13 5.5 15V21.5'),
    path('M15.75 11C17.5 11.5 18.5 13 18.5 15V21.5'),
  ],
  'nail-art-brush': () => [
    path('M7 8C9.5 9.5 11 12 11 14.5V20C8.5 22 5.5 22 3 20V14.5C3 12 4.5 9.5 7 8Z'),
    dot(7, 15.5),
    path('M21 3L16.5 7.5'),
    path('M16.5 7.5L14 10'),
    path('M14 10C13.5 12 12.5 13 10.5 13.5C11 11.5 12 10.5 14 10Z'),
  ],
  'hand-cream-tube': (p) => [
    rect(5, 2.5, 14, 2.5, R(0.75, p, 1.25)),
    pline(
      [
        [6, 5],
        [8, 17],
        [16, 17],
        [18, 5],
      ],
      [0, 1, 1, 0],
      p,
    ),
    rect(9.5, 17, 5, 4.5, R(1, p, 2.25)),
    path('M12 13C10.5 11.75 10 11 10 10.25C10 9 11.5 8.75 12 10C12.5 8.75 14 9 14 10.25C14 11 13.5 11.75 12 13Z'),
  ],
  'serum-bottle': (p) => [
    rect(3.5, 11.5, 10, 10, R(2.5, p, 5)),
    rect(6, 8.5, 5, 3, R(0.75, p, 1.5)),
    path('M6.5 16.5L10.5 16.5'),
    path('M16 8V4.5C16 2 20 2 20 4.5V8Z'),
    path('M18 8L18 14'),
    path('M18 16.5C19 18 19.75 18.75 19.75 19.75A1.75 1.75 0 0 1 16.25 19.75C16.25 18.75 17 18 18 16.5Z'),
  ],
  'essential-oil-bottle': (p) => [
    rect(6, 9, 12, 12.5, R(3.5, p, 6)),
    rect(9.5, 2.5, 5, 6.5, R(1, p, 2.5)),
    path('M9.25 18C9.25 14.25 11.5 12.5 14.75 12.5C14.75 16.25 12.5 18 9.25 18Z'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'nail-buffer': P(
    5,
    ['buff'],
    on([0, 2], [9.5, 6], wave(1, { n: 2, x: 1.2 })),
    on(1, [19, 6.25], pulse(1, { t: 0.4, w: 0.6, s: 0.25 })),
  ),
  'cuticle-nipper': P(
    5,
    ['snip'],
    on([1, 3], [12, 12.25], pulse(1, { t: 0, w: 0.7, r: 5 })),
    on([0, 4], [12, 12.25], pulse(1, { t: 0, w: 0.7, r: -5 })),
    on(2, [12, 12.5], pulse(1, { t: 0.3, w: 0.6, s: 0.1 })),
  ),
  'nail-drill': P(
    4,
    ['buzz'],
    on(2, [6, 20], wave(1, { n: 3, x: 0.8 })),
    on([0, 1], [12.79, 13.21], wave(1, { n: 3, r: 4 })),
  ),
  'nail-lamp': P(
    5,
    ['glow'],
    on([2, 3, 4], [12, 16.25], pulse(1, { t: 0, w: 0.6, y: 1.2 })),
    on(1, [12, 8], pulse(1, { t: 0.3, w: 0.6, s: 0.15 })),
  ),
  'nail-tip': P(
    4,
    ['press'],
    on([0, 1], [12, 8.5], pulse(1, { t: 0, w: 0.6, y: -0.8 })),
    on([2, 3], [12, 21.5], pulse(1, { t: 0.3, w: 0.6, y: 0.8 })),
  ),
  'nail-art-brush': P(
    5,
    ['paint'],
    on([2, 3, 4], [15.75, 8.25], wave(1, { n: 2, x: -0.8, y: 0.8 })),
    on(1, [7, 15.5], pulse(1, { t: 0.4, w: 0.6, s: 0.5 })),
  ),
  'hand-cream-tube': P(
    4,
    ['squeeze'],
    on([0, 1], [12, 17], pulse(1, { t: 0, w: 0.7, h: -0.06 })),
    on(3, [12, 11.09], pulse(1, { t: 0.3, w: 0.6, s: 0.15 })),
  ),
  'serum-bottle': P(
    6,
    ['drip'],
    on([3, 4], [18, 8.31], pulse(1, { t: 0, w: 0.6, y: 0.8 })),
    on(5, [18, 19], pulse(1, { t: 0.35, w: 0.6, y: 1.5 })),
  ),
  'essential-oil-bottle': P(
    3,
    ['pop'],
    on(1, [12, 5.75], pulse(1, { t: 0, w: 0.6, y: -0.8 })),
    on(2, [12, 15.25], pulse(1, { t: 0.3, w: 0.6, s: 0.15 })),
  ),
}
