// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { lift, P, type PoseSpec, pop, press, rattle } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'garbage-bin': 'transport',
  'parking-ticket': 'transport',
  'wheel-clamp': 'transport',
  'speed-limit-sign': 'transport',
  'no-entry-sign': 'transport',
  'one-way-sign': 'transport',
}

export const recipes: Record<string, Recipe> = {
  'garbage-bin': (p) => [
    path('M3.5 6.5L20.5 6.5'),
    pline(
      [
        [9, 6.5],
        [9, 3],
        [15, 3],
        [15, 6.5],
      ],
      [0, 1, 1, 0],
      p,
    ),
    pline(
      [
        [5.5, 6.5],
        [7, 21],
        [17, 21],
        [18.5, 6.5],
      ],
      [0, 1.5, 1.5, 0],
      p,
    ),
    path('M10 10.5L10 17'),
    path('M14 10.5L14 17'),
  ],
  'parking-ticket': (p) => [
    rect(5, 3, 14, 18, R(1.5, p, 7)),
    path('M9.5 14L9.5 7L12.5 7A2.2 2.2 0 0 1 12.5 11.4L9.5 11.4'),
    path('M8 17.5L16 17.5'),
  ],
  'wheel-clamp': (p) => [
    round(12, 10.5, 8, p),
    poly(
      [
        [12, 10],
        [19, 21],
        [5, 21],
      ],
      [1.5, 1.5, 1.5],
      p,
    ),
    round(12, 16.5, 1.5, p),
  ],
  'speed-limit-sign': (p) => [
    round(12, 10, 7.5, p),
    path('M8 8C8.6 7.2 11 7.1 11 8.6C11 9.8 10 10 9.3 10C10 10 11.2 10.3 11.2 11.6C11.2 13.3 8.6 13.1 8 12.3'),
    rect(13, 7.5, 3, 5, R(1.5, p, 1.5)),
    path('M12 17.5L12 21.5'),
  ],
  'no-entry-sign': (p) => [round(12, 12, 9, p), rect(6.5, 10, 11, 4, R(1, p, 2))],
  'one-way-sign': (p) => [
    rect(3, 4, 18, 9, R(1.5, p, 4.5)),
    path('M6.5 8.5L16.29 8.5'),
    pline(
      [
        [14, 6],
        [16.5, 8.5],
        [14, 11],
      ],
      [0, 0.5, 0],
      p,
    ),
    path('M12 13L12 20'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'garbage-bin': P(5, ['lift'], lift([0, 1], [12, 4.75], 1.2)),
  'parking-ticket': P(3, ['pop'], pop(1, [12.1, 10.5], 0.12)),
  'wheel-clamp': P(3, ['rattle'], rattle([1, 2], [12, 16.14], 0.8)),
  'speed-limit-sign': P(4, ['pop'], pop([0, 1, 2], [12, 10], 0.08)),
  'no-entry-sign': P(2, ['pulse'], pop(1, [12, 12], 0.12)),
  'one-way-sign': P(4, ['press'], press([1, 2], [11.4, 8.5], 1)),
}
