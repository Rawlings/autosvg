// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { flicker, P, type PoseSpec, pop, rattle, stagger, swing } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'large-print-book': 'health',
  'jumbo-remote': 'health',
  'talking-watch': 'health',
  'vibrating-clock': 'health',
  'flashing-doorbell': 'health',
  'tv-amplifier': 'health',
  'over-bed-pole': 'health',
  'swivel-cushion': 'health',
}

export const recipes: Record<string, Recipe> = {
  'large-print-book': (p) => [
    rect(4.5, 3, 15, 18, R(2.5, p, 7.5)),
    path('M4.5 17L19.5 17'),
    pline(
      [
        [8.5, 13.5],
        [12, 6],
        [15.5, 13.5],
      ],
      [0, 0.5, 0],
      p,
    ),
    path('M9.8 10.8L14.2 10.8'),
  ],
  'jumbo-remote': (p) => [
    rect(5, 2.5, 14, 19, R(3.5, p, 7)),
    rect(8.5, 5.5, 7, 3, R(1.5, p, 1.5)),
    round(9, 12.5, 1.5, p),
    round(15, 12.5, 1.5, p),
    round(9, 17.5, 1.5, p),
    round(15, 17.5, 1.5, p),
  ],
  'talking-watch': (p) => [
    rect(3, 7, 10, 10, R(3, p, 5)),
    path('M5.5 7l.5-3.5h4l.5 3.5'),
    path('M5.5 17l.5 3.5h4l.5-3.5'),
    pline(
      [
        [8, 9.5],
        [8, 12],
        [10, 12],
      ],
      [0, 0.5, 0],
      p,
    ),
    path('M16 9c1.3 2 1.3 4 0 6'),
    path('M19 6.5C21.8 10 21.8 14 19 17.5'),
  ],
  'vibrating-clock': (p) => [
    round(12, 12, 6.5, p),
    pline(
      [
        [12, 8.5],
        [12, 12],
        [14.5, 13.5],
      ],
      [0, 0.5, 0],
      p,
    ),
    pline(
      [
        [3.5, 8],
        [2.5, 10],
        [3.5, 12],
        [2.5, 14],
        [3.5, 16],
      ],
      [0, 0.5, 0.5, 0.5, 0],
      p,
    ),
    pline(
      [
        [20.5, 8],
        [21.5, 10],
        [20.5, 12],
        [21.5, 14],
        [20.5, 16],
      ],
      [0, 0.5, 0.5, 0.5, 0],
      p,
    ),
  ],
  'flashing-doorbell': (p) => [
    rect(7.5, 8, 9, 13.5, R(3, p, 4.5)),
    round(12, 15, 2, p),
    path('M12 2.5L12 5'),
    path('M5 4L7 6'),
    path('M19 4L17 6'),
  ],
  'tv-amplifier': (p) => [
    rect(2.5, 5, 13.5, 11.5, R(2, p, 5.75)),
    path('M6 19.5L12.5 19.5'),
    path('M9.25 16.5L9.25 19.5'),
    path('M18 8C19.2 9.8 19.2 11.7 18 13.5'),
    path('M19.7 5.5C21.8 8.8 21.8 12.7 19.7 16'),
  ],
  'over-bed-pole': (p) => [
    pline(
      [
        [3.5, 20.5],
        [3.5, 3.5],
        [15, 3.5],
      ],
      [0, 2, 0],
      p,
    ),
    pline(
      [
        [3.5, 17.5],
        [21, 17.5],
        [21, 20.5],
      ],
      [0, 0.5, 0],
      p,
    ),
    path('M15 3.5L15 8.59'),
    poly(
      [
        [15, 8],
        [19.5, 13.5],
        [10.5, 13.5],
      ],
      [1, 1, 1],
      p,
    ),
  ],
  'swivel-cushion': (p) => [
    path('M3 8C3 5.2 7 3.5 12 3.5S21 5.2 21 8L21 10.5C21 13.3 17 15 12 15S3 13.3 3 10.5Z'),
    path('M5.5 18C7.2 19.5 9.5 20.5 12 20.5C15 20.5 17.5 19.5 18.79 18.18'),
    pline(
      [
        [18.5, 21],
        [19, 18],
        [16, 18],
      ],
      [0, 0.5, 0],
      p,
    ),
    path('M3 8C3 10.8 7 12.5 12 12.5S21 10.8 21 8'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'large-print-book': P(4, ['grow'], pop([2, 3], [12, 11], 0.12)),
  'jumbo-remote': P(6, ['press'], pop(1, [12, 7], 0.15)),
  'talking-watch': P(6, ['speak'], ...stagger([4, 5], { x: 1, y: 0 })),
  'vibrating-clock': P(4, ['buzz'], rattle([0, 1], [12, 12], 1)),
  'flashing-doorbell': P(5, ['flash'], flicker([2, 3, 4], [12, 8])),
  'tv-amplifier': P(5, ['boost'], ...stagger([3, 4], { x: 0.8, y: 0 })),
  'over-bed-pole': P(4, ['swing'], swing([2, 3], [15, 3.5], 8)),
  'swivel-cushion': P(4, ['spin'], swing([1, 2], [12, 12], 8)),
}
