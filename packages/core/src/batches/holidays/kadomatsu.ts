// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, flicker, lift, on, P, type PoseSpec, pop, press, swing, wave } from '../../poses/dsl.ts'
import { dot, path, pline, poly, type Recipe, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  kadomatsu: 'holidays',
  'mochi-mallet': 'holidays',
  'hina-doll': 'holidays',
  diya: 'holidays',
  rangoli: 'holidays',
  'gulal-powder': 'holidays',
  pichkari: 'holidays',
  rakhi: 'holidays',
  modak: 'holidays',
  toran: 'holidays',
}

export const recipes: Record<string, Recipe> = {
  kadomatsu: (p) => [
    path('M10 14L10 3L14 6L14 14Z'),
    path('M6 14L6 8L10 10.5L10 14Z'),
    path('M14 14L14 11L18 13L18 14Z'),
    poly(
      [
        [5, 14],
        [19, 14],
        [17.5, 21],
        [6.5, 21],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M5.8 17.5L18.2 17.5'),
  ],
  'mochi-mallet': (p) => [
    poly(
      [
        [11.54, 1.87],
        [20.21, 6.87],
        [17.46, 11.63],
        [8.79, 6.63],
      ],
      [2, 2, 2, 2],
      p,
    ),
    path('M13.04 9.08L3.5 18'),
    path('M10.5 14L21 14C21 18 20 21 18.5 21L13 21C11.5 21 10.5 18 10.5 14Z'),
    path('M10.72 17L20.78 17'),
  ],
  'hina-doll': (p) => [
    round(12, 8.5, 3, p),
    path('M10.21 6.09L10.5 2.5L12 4L13.5 2.5L13.79 6.09'),
    path('M10.5 11.5C7 13 4 17 3 21L21 21C20 17 17 13 13.5 11.5'),
    path('M10.5 11.5L12.95 17.11M13.5 11.5L11.05 17.11'),
    pline(
      [
        [8, 21],
        [11, 17],
        [13, 17],
        [16, 21],
      ],
      [0, 1, 1, 0],
      p,
    ),
  ],
  diya: () => [
    path('M3 13.5C6 15 15 15 21 12C20 17.5 16.5 20.5 11.5 20.5S3.5 17.5 3 13.5Z'),
    path('M13 3C15 5.5 16 7 16 8.5A3 3 0 0 1 10 8.5C10 7 11.5 5.5 13 3Z'),
  ],
  rangoli: (p) => [
    round(12, 12, 2.5, p),
    path(
      'M12 9.5C9 7.5 10 4 12 2.5C14 4 15 7.5 12 9.5ZM14.5 12C16.5 9 20 10 21.5 12C20 14 16.5 15 14.5 12ZM12 14.5C15 16.5 14 20 12 21.5C10 20 9 16.5 12 14.5ZM9.5 12C7.5 15 4 14 2.5 12C4 10 7.5 9 9.5 12Z',
    ),
    dot(5.5, 5.5),
    dot(18.5, 5.5),
    dot(5.5, 18.5),
    dot(18.5, 18.5),
  ],
  'gulal-powder': (p) => [
    path('M3 14L21 14C20 18.5 16.5 21 12 21S4 18.5 3 14Z'),
    path('M5.5 14C7 11 10 9.5 12 7.5C14 9.5 17 11 18.5 14'),
    round(5.5, 6.5, 1.5, p),
    round(18, 5.5, 2, p),
    dot(12, 3.5),
    dot(20, 10),
  ],
  pichkari: (p) => [
    poly(
      [
        [7.47, 12.82],
        [15.66, 7.08],
        [18.53, 11.18],
        [10.34, 16.92],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M8.93 14.91L4.3 18.1'),
    path('M3 16.2L5.7 20.1'),
    path('M17 9L19 7.5'),
    dot(20, 4),
    dot(20.5, 9.5),
    dot(15.5, 4),
  ],
  rakhi: (p) => [
    path(
      'M12 7C13 5.5 15.5 6.5 15.5 8.5C17.5 8.5 18.5 11 17 12C18.5 13 17.5 15.5 15.5 15.5C15.5 17.5 13 18.5 12 17C11 18.5 8.5 17.5 8.5 15.5C6.5 15.5 5.5 13 7 12C5.5 11 6.5 8.5 8.5 8.5C8.5 6.5 11 5.5 12 7Z',
    ),
    round(12, 12, 2, p),
    path('M6.73 12.22C5 12 4.5 14 2.5 13'),
    path('M17.27 11.78C19 12 19.5 10 21.5 11'),
    dot(3, 17),
    dot(21, 7),
  ],
  modak: () => [
    path('M12 3C13 6 21 10 21 15.5C21 19.5 17 21 12 21S3 19.5 3 15.5C3 10 11 6 12 3Z'),
    path('M12 3C11 9 7.5 12 7.5 20.5'),
    path('M12 3C13 9 16.5 12 16.5 20.5'),
    path('M12 3L12 21'),
  ],
  toran: () => [
    path('M2.5 4C8 6.5 16 6.5 21.5 4'),
    path('M5.5 5C2 9 3 15 5.5 17C8 15 9 9 5.5 5Z'),
    path('M12 6C8.5 10 9.5 17.5 12 20C14.5 17.5 15.5 10 12 6Z'),
    path('M18.5 5C15 9 16 15 18.5 17C21 15 22 9 18.5 5Z'),
    path('M5.5 9L5.5 13'),
    path('M12 10L12 15'),
    path('M18.5 9L18.5 13'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  kadomatsu: P(5, ['bounce'], lift(ALL, [12, 21], 1)),
  'mochi-mallet': P(4, ['press'], swing([0, 1], [3.5, 18], 8)),
  'hina-doll': P(5, ['rattle'], swing(ALL, [12, 21], 6)),
  diya: P(2, ['flicker'], flicker(1, [13, 11.5])),
  rangoli: P(6, ['spin'], pop(ALL, [12, 12], 0.08)),
  'gulal-powder': P(6, ['pop'], pop([2, 3, 4, 5], [12.25, 6.75], 0.2)),
  pichkari: P(7, ['press'], press([1, 2], [8.93, 14.91], 1.2)),
  rakhi: P(
    6,
    ['flutter'],
    on([2, 4], [6.73, 14.85], wave(1, { n: 2, r: 6 })),
    on([3, 5], [17.27, 9.15], wave(1, { n: 2, r: -6, t: 0.2, w: 0.8 })),
  ),
  modak: P(4, ['bounce'], lift(ALL, [12, 21], 1)),
  toran: P(
    7,
    ['sway'],
    on([1, 4], [5.5, 5], wave(1, { n: 2, r: 6 })),
    on([2, 5], [12, 6], wave(1, { n: 2, r: 5, t: 0.15, w: 0.8 })),
    on([3, 6], [18.5, 5], wave(1, { n: 2, r: 4, t: 0.3, w: 0.7 })),
  ),
}
