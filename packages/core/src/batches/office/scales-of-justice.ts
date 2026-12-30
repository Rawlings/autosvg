// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, press, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'scales-of-justice': 'office',
  'gavel-block': 'office',
  'judge-wig': 'office',
  'judge-robe': 'office',
  'witness-stand': 'office',
  'jury-box': 'office',
  'courtroom-bench': 'office',
  'law-scroll': 'office',
}

export const recipes: Record<string, Recipe> = {
  'scales-of-justice': () => [
    path('M12 3.5L12 20.5'),
    path('M5 6.5L19 6.5'),
    path('M2.5 13.5L5 6.5L7.5 13.5C7 16.3 3 16.3 2.5 13.5Z'),
    path('M16.5 13.5L19 6.5L21.5 13.5C21 16.3 17 16.3 16.5 13.5Z'),
    path('M8 20.5L16 20.5'),
    dot(12, 3),
  ],
  'gavel-block': (p) => [
    poly(
      [
        [13.41, 2.34],
        [17.66, 6.59],
        [10.59, 13.66],
        [6.34, 9.41],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M14.13 10.13L21 17'),
    rect(3, 17.5, 11, 3.5, R(1, p, 1.75)),
  ],
  'judge-wig': () => [
    path(
      'M12 3C7 3 5 6.5 5 10C3 10.5 2.5 13 4.2 14C2.7 15.5 3.7 18 5.7 18C5.7 20 8.2 21.2 9.7 19.8L9.7 13C9.7 10.5 10.5 9 12 8.5C13.5 9 14.3 10.5 14.3 13L14.3 19.8C15.8 21.2 18.3 20 18.3 18C20.3 18 21.3 15.5 19.8 14C21.5 13 21 10.5 19 10C19 6.5 17 3 12 3Z',
    ),
    path('M12 3L12 8.5'),
  ],
  'judge-robe': (p) => [
    path(
      'M9 3.5C6 4 4.5 5 4 7L2.5 17.5L6.5 18.3L8 12L6 21.5L18 21.5L16 12L17.5 18.3L21.5 17.5L20 7C19.5 5 18 4 15 3.5Z',
    ),
    rect(9.5, 3.5, 2.5, 6, R(1, p, 1.25)),
    rect(12, 3.5, 2.5, 6, R(1, p, 1.25)),
    path('M12 13L12 21.5'),
  ],
  'witness-stand': (p) => [
    round(12, 6, 3, p),
    path('M6.5 13C7 10.5 9.2 9 12 9S17 10.5 17.5 13'),
    rect(3, 13, 18, 2.5, R(0.5, p, 1.25)),
    path('M5 15.5L5 21.5'),
    path('M19 15.5L19 21.5'),
    path('M9 18.5L15 18.5'),
  ],
  'jury-box': (p) => [
    round(6, 6, 2, p),
    round(12, 6, 2, p),
    round(18, 6, 2, p),
    path('M3.5 13C3.5 8.5 8.5 8.5 8.5 13M9.5 13C9.5 8.5 14.5 8.5 14.5 13M15.5 13C15.5 8.5 20.5 8.5 20.5 13'),
    rect(2.5, 13, 19, 8, R(1, p, 4)),
    path('M8.8 13L8.8 21'),
    path('M15.2 13L15.2 21'),
  ],
  'courtroom-bench': (p) => [
    rect(2.5, 11, 19, 3, R(0.5, p, 1.5)),
    pline(
      [
        [4, 14],
        [4, 21],
        [20, 21],
        [20, 14],
      ],
      [0, 1, 1, 0],
      p,
    ),
    rect(8, 16, 8, 3, R(0.5, p, 1.5)),
    poly(
      [
        [9.88, 3.04],
        [12.71, 5.87],
        [8.12, 10.46],
        [5.29, 7.63],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M10.7 8L15.5 11'),
  ],
  'law-scroll': () => [
    path(
      'M7 17L7 5.5C7 4 8 3 9.5 3L19 3C17.5 3 16.5 4 16.5 5.5L16.5 19C16.5 20.4 15.6 21 14.5 21L5.5 21C4 21 3 20 3 17Z',
    ),
    path('M3 17h10c0 3 1 4 2 4'),
    path('M19 3C20.7 3 21.5 4.2 21.5 6L21.5 8L16.5 8'),
    path('M10 7.5L13.5 7.5'),
    path('M10 11L13.5 11'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'scales-of-justice': P(6, ['swing'], swing([1, 2, 3], [12, 6.5], 8)),
  'gavel-block': P(3, ['swing'], swing([0, 1], [21, 17], 12)),
  'judge-wig': P(2, ['lift'], lift(ALL, [12, 3], 1)),
  'judge-robe': P(4, ['pop'], pop(ALL, [12, 12.5], 0.08)),
  'witness-stand': P(6, ['lift'], lift([0, 1], [12, 8], 1)),
  'jury-box': P(7, ['lift'], lift([0, 1, 2, 3], [12, 8.5], 1)),
  'courtroom-bench': P(5, ['press'], press([3, 4], [10.6, 11], 1)),
  'law-scroll': P(5, ['swing'], swing(ALL, [12.25, 3], 4)),
}
