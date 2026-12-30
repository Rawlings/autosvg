// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { on, P, type PoseSpec, pulse, swing, wave } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'cuckoo-clock': 'time',
  'grandfather-clock': 'time',
  'mantel-clock': 'time',
  'flip-clock': 'time',
  'sand-clock-tower': 'time',
  'water-clock': 'time',
  'hourglass-stand': 'time',
}

export const recipes: Record<string, Recipe> = {
  'cuckoo-clock': (p) => [
    path('M3 9L12 2.5L21 9'),
    pline(
      [
        [5.5, 7.3],
        [5.5, 16],
        [18.5, 16],
        [18.5, 7.3],
      ],
      [0, 1, 1, 0],
      p,
    ),
    round(12, 10.5, 3, p),
    path('M9 16L9 19.5'),
    path('M15 16L15 18.5'),
    path('M9 19.5C10.5 20.5 10 22 9 21.5S7.5 20.5 9 19.5zM15 18.5C16.5 19.5 16 21 15 20.5S13.5 19.5 15 18.5z'),
  ],
  'grandfather-clock': (p) => [
    path('M7 10.5V6C7 4 9.5 2.5 12 2.5S17 4 17 6V10.5Z'),
    round(12, 7, 2.5, p),
    path('M8.5 10.5L8.5 18.5L15.5 18.5L15.5 10.5'),
    path('M12 10.5L12 13.5'),
    round(12, 15, 1.5, p),
    rect(6.5, 18.5, 11, 3, R(1, p, 1.5)),
  ],
  'mantel-clock': (p) => [
    path('M3 18.5V16C3 13.5 5 12.5 6.5 12C6.5 8 9 4.5 12 4.5S17.5 8 17.5 12C19 12.5 21 13.5 21 16V18.5Z'),
    round(12, 12, 3.5, p),
    path('M12 10.25V12L13.5 13'),
    path('M5 18.5L5 20.5'),
    path('M19 18.5L19 20.5'),
  ],
  'flip-clock': (p) => [
    rect(2.5, 5, 8.5, 14, R(2, p, 4.25)),
    rect(13, 5, 8.5, 14, R(2, p, 4.25)),
    path('M5.5 9.5L7 8.5V15.5'),
    path('M15.5 9.75C15.5 8 19 8 19 10C19 11.5 15.5 13.5 15.5 15.5H19'),
    path('M2.5 12L4.5 12'),
    path('M19.5 12L21.5 12'),
  ],
  'sand-clock-tower': () => [
    path('M4.5 8L12 2.5L19.5 8'),
    path('M6.5 6.5L6.5 21L17.5 21L17.5 6.5'),
    path('M9.5 10H14.5C14.5 13 12.5 13.5 12.5 14.5S14.5 16 14.5 18H9.5C9.5 16 11.5 15.5 11.5 14.5S9.5 13 9.5 10Z'),
    path('M3 21L21 21'),
  ],
  'water-clock': (p) => [
    poly(
      [
        [4, 2.5],
        [16, 2.5],
        [13, 8.5],
        [7, 8.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
    dot(10, 11),
    pline(
      [
        [5, 13],
        [5, 21.5],
        [15, 21.5],
        [15, 13],
      ],
      [0, 2, 2, 0],
      p,
    ),
    path('M5 17.5C6.7 16.2 8.3 16.2 10 17.5S13.3 18.8 15 17.5'),
    path('M17.5 14.5L19 14.5M17.5 18L19 18M17.5 21.5L19 21.5'),
  ],
  'hourglass-stand': () => [
    path('M8 3H16C16 7 12.8 8 12.8 10S16 13 16 17H8C8 13 11.2 12 11.2 10S8 7 8 3Z'),
    path('M4.5 10H11.2M12.8 10H19.5'),
    path('M4.5 7.5L4.5 21'),
    path('M19.5 7.5L19.5 21'),
    path('M2.5 21L21.5 21'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'cuckoo-clock': P(
    6,
    ['swing'],
    on(3, [9, 16], wave(1, { n: 2, r: 10 })),
    on(4, [15, 16], wave(1, { n: 2, r: -10 })),
    on(2, [12, 10.5], pulse(1, { t: 0.3, w: 0.4, s: 0.1 })),
  ),
  'grandfather-clock': P(6, ['swing'], swing([3, 4], [12, 10.5], 9)),
  'mantel-clock': P(
    5,
    ['tick'],
    on(2, [12, 12], wave(1, { n: 2, r: 20 })),
    on(0, [12, 18.5], pulse(1, { t: 0.3, w: 0.7, s: 0.04 })),
  ),
  'flip-clock': P(
    6,
    ['flip'],
    on(2, [6.25, 12], pulse(1, { t: 0, w: 0.6, v: -0.5 })),
    on(3, [17.25, 11.98], pulse(1, { t: 0.3, w: 0.6, v: -0.5 })),
  ),
  'sand-clock-tower': P(
    4,
    ['rattle'],
    on(2, [12, 14], pulse(1, { t: 0, w: 0.7, r: 20 })),
    on(0, [12, 8], pulse(1, { t: 0.4, w: 0.6, y: -0.8 })),
  ),
  'water-clock': P(
    5,
    ['drip'],
    on(1, [10, 11], pulse(1, { t: 0, w: 0.6, y: 2 })),
    on(3, [10, 17.5], pulse(1, { t: 0.45, w: 0.5, y: -0.8 })),
  ),
  'hourglass-stand': P(
    5,
    ['flip'],
    on(0, [12, 10], wave(1, { n: 1, r: 15 })),
    on(1, [12, 10], pulse(1, { t: 0.3, w: 0.6, s: 0.02 })),
  ),
}
