// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, flicker, on, P, type PoseSpec, pop, press, pulse, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'head-with-sprout': 'health',
  'head-with-puzzle': 'health',
  'head-with-storm': 'health',
  'head-with-sun': 'health',
  'rorschach-card': 'health',
  'sand-tray': 'health',
  'worry-stone': 'health',
  'fidget-spinner': 'health',
  'fidget-cube': 'health',
  'stress-ball': 'health',
}

export const recipes: Record<string, Recipe> = {
  'head-with-sprout': () => [
    path(
      'M7.5 21.5L7.5 17.7C5 16 3.5 13.5 3.5 10.5C3.5 6 7 2.8 11.5 2.8S19 6 19 10L20.8 13.5L19 14.3L19 16.8C19 18 18 18.8 16.8 18.8L14.5 18.8L14.5 21.5',
    ),
    path('M11 14.5L11 9.5'),
    path('M11 10.5C11 8 9.5 6.7 7 6.7C7 9.2 8.5 10.5 11 10.5Z'),
    path('M11 9.5C11 7 12.5 5.7 15 5.7C15 8.2 13.5 9.5 11 9.5Z'),
  ],
  'head-with-puzzle': () => [
    path(
      'M7.5 21.5L7.5 17.7C5 16 3.5 13.5 3.5 10.5C3.5 6 7 2.8 11.5 2.8S19 6 19 10L20.8 13.5L19 14.3L19 16.8C19 18 18 18.8 16.8 18.8L14.5 18.8L14.5 21.5',
    ),
    path(
      'M7.5 8L9.7 8A1.5 1.5 0 1 1 12.3 8L14.5 8L14.5 10.2A1.5 1.5 0 1 1 14.5 12.8L14.5 15L7.5 15L7.5 12.8A1.5 1.5 0 1 0 7.5 10.2Z',
    ),
  ],
  'head-with-storm': () => [
    path(
      'M7.5 21.5L7.5 17.7C5 16 3.5 13.5 3.5 10.5C3.5 6 7 2.8 11.5 2.8S19 6 19 10L20.8 13.5L19 14.3L19 16.8C19 18 18 18.8 16.8 18.8L14.5 18.8L14.5 21.5',
    ),
    path('M8.3 11.5A2.2 2.2 0 0 1 8.5 7.1A3 3 0 0 1 14.2 7.9A1.8 1.8 0 0 1 14 11.5Z'),
    path('M11.5 11.5L10 14L12.5 14L11 16.5'),
  ],
  'head-with-sun': (p) => [
    path(
      'M7.5 21.5L7.5 17.7C5 16 3.5 13.5 3.5 10.5C3.5 6 7 2.8 11.5 2.8S19 6 19 10L20.8 13.5L19 14.3L19 16.8C19 18 18 18.8 16.8 18.8L14.5 18.8L14.5 21.5',
    ),
    round(11, 10, 2, p),
    path('M11 4.8L11 6'),
    path('M11 14L11 15.2'),
    path('M5.8 10L7 10'),
    path('M15 10L16.2 10'),
    path('M7.5 6.5L8.3 7.3'),
    path('M13.7 12.7L14.5 13.5'),
    path('M14.5 6.5L13.7 7.3'),
    path('M8.3 12.7L7.5 13.5'),
  ],
  'rorschach-card': (p) => [
    rect(4, 2.5, 16, 19, R(2, p, 8)),
    path(
      'M12 6C11 7.5 9.5 6.5 8 7.5S9 10 8.5 11.5S6.5 13.5 8 15S10.5 14.5 11 16S11.5 17.5 12 18C12.5 17.5 12.5 17.5 13 16S14.5 16.5 16 15S16 13 15.5 11.5S17.5 8.5 16 7.5S13 7.5 12 6Z',
    ),
    path('M12 9L12 15'),
  ],
  'sand-tray': (p) => [
    path('M4 12L20 12L21.5 19A1.5 1.5 0 0 1 20 21L4 21A1.5 1.5 0 0 1 2.5 19Z'),
    path('M6 16.5C8 15 10 18 12 16.5S16 15 18 16.5'),
    round(8, 5.5, 2.5, p),
    path('M8 8L8 12'),
    poly(
      [
        [13, 9],
        [16, 6],
        [19, 9],
        [19, 12],
        [13, 12],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
  ],
  'worry-stone': () => [
    path('M2.5 13C2.5 8.5 7 5.5 12.5 5.5S21.5 8 21.5 12S17.5 18.5 11.5 18.5S2.5 16.5 2.5 13Z'),
    path('M8 13C8.5 10 13.5 8.5 16.5 10'),
  ],
  'fidget-spinner': (p) => [
    path(
      'M12 3.5A4 4 0 0 1 15.5 9.5C14.7 11.3 15.5 12.5 17.5 13A4 4 0 1 1 14.3 19.2C13 18 11 18 9.7 19.2A4 4 0 1 1 6.5 13C8.5 12.5 9.3 11.3 8.5 9.5A4 4 0 0 1 12 3.5Z',
    ),
    round(12, 14, 2, p),
    round(12, 7.5, 1, p),
    round(6, 17.5, 1, p),
    round(18, 17.5, 1, p),
  ],
  'fidget-cube': (p) => [
    poly(
      [
        [12, 2.5],
        [20.5, 7],
        [20.5, 17],
        [12, 21.5],
        [3.5, 17],
        [3.5, 7],
      ],
      [1, 1, 1, 1, 1, 1],
      p,
    ),
    pline(
      [
        [3.64, 7.09],
        [12, 11.5],
        [20.36, 7.09],
      ],
      [0, 1, 0],
      p,
    ),
    path('M12 11.37L12 21.37'),
    round(8, 14, 1.5, p),
    round(16, 13, 1, p),
    round(16.5, 17, 1, p),
    dot(12, 7),
  ],
  'stress-ball': () => [
    path(
      'M12 5C15 5 17.5 6.5 17.5 9C17.5 10.5 16 10.5 16 12S17.5 13.5 17.5 15C17.5 17.5 15 19 12 19S6.5 17.5 6.5 15C6.5 13.5 8 13.5 8 12S6.5 10.5 6.5 9C6.5 6.5 9 5 12 5Z',
    ),
    path('M2.5 9.5L4.5 12L2.5 14.5'),
    path('M21.5 9.5L19.5 12L21.5 14.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'head-with-sprout': P(4, ['sprout'], pop([1, 2, 3], [11, 14.5], 0.12)),
  'head-with-puzzle': P(
    2,
    ['fit'],
    on(1, [12.12, 10.38], pulse(1, { t: 0, w: 0.6, y: -0.9 }), pulse(1, { t: 0.6, w: 0.4, y: 0.3 })),
  ),
  'head-with-storm': P(3, ['flicker'], flicker(2, [11, 11.5])),
  'head-with-sun': P(10, ['shine'], pop([1, 2, 3, 4, 5, 6, 7, 8, 9], [11, 10], 0.12)),
  'rorschach-card': P(3, ['shine'], pop([1, 2], [12, 12], 0.1)),
  'sand-tray': P(5, ['rattle'], rattle([2, 3], [8, 12], 0.9)),
  'worry-stone': P(2, ['press'], pop(1, [12.25, 11.21], -0.15)),
  'fidget-spinner': P(5, ['spin'], swing(ALL, [12, 14], 60)),
  'fidget-cube': P(7, ['press'], press(3, [8, 14], 0.9)),
  'stress-ball': P(
    3,
    ['squeeze'],
    on(0, [12, 12], pulse(1, { t: 0, w: 0.6, h: -0.12 }), pulse(1, { t: 0.6, w: 0.4, h: 0.04 })),
    on(1, [3.5, 12], pulse(1, { t: 0, w: 0.6, x: 1 })),
    on(2, [20.5, 12], pulse(1, { t: 0, w: 0.6, x: -1 })),
  ),
}
