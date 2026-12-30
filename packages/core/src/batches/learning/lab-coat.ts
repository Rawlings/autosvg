// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, pop, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'lab-coat': 'learning',
  oscilloscope: 'learning',
  multimeter: 'learning',
  'circuit-board': 'learning',
  satellite: 'learning',
  'satellite-dish': 'learning',
  'space-station': 'learning',
}

export const recipes: Record<string, Recipe> = {
  'lab-coat': () => [
    path('M9 3L5 5.5L3.5 17L7 17L7 21L17 21L17 17L20.5 17L19 5.5L15 3'),
    path('M9 3l3 8 3-8'),
    path('M12 11L12 21'),
    path('M14 14L15.5 14'),
  ],
  oscilloscope: (p) => [
    rect(2.5, 5, 19, 14, R(2, p, 7)),
    path('M5.5 12C7 7 8 7 9.5 12S12 17 13.5 12'),
    round(17.5, 9, 1, p),
    round(17.5, 15, 1, p),
  ],
  multimeter: (p) => [
    rect(6, 2.5, 12, 19, R(2.5, p, 6)),
    rect(8.5, 5, 7, 4, R(0.5, p, 2)),
    round(12, 14, 2.5, p),
    path('M12 14L13.77 12.23'),
    dot(9.5, 19),
    dot(14.5, 19),
  ],
  'circuit-board': (p) => [
    rect(3, 3, 18, 18, R(2, p, 9)),
    rect(8.5, 8.5, 5, 5, R(1, p, 2.5)),
    path('M11 3L11 8.5'),
    path('M3 11L8.5 11'),
    pline(
      [
        [13.5, 11],
        [17, 11],
        [17, 16],
      ],
      [0, 1, 0],
      p,
    ),
    pline(
      [
        [11, 13.5],
        [11, 17],
        [8, 17],
      ],
      [0, 1, 0],
      p,
    ),
    round(17, 17.5, 1.5, p),
    round(6.5, 17, 1.5, p),
  ],
  satellite: (p) => [
    poly(
      [
        [12, 7.76],
        [16.24, 12],
        [12, 16.24],
        [7.76, 12],
      ],
      [1, 1, 1, 1],
      p,
    ),
    pline(
      [
        [5, 13],
        [9, 17],
        [5, 21],
      ],
      [0, 1, 0],
      p,
    ),
    poly(
      [
        [3, 7],
        [7, 3],
        [10.5, 6.5],
        [6.5, 10.5],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    poly(
      [
        [13.5, 17.5],
        [17.5, 13.5],
        [21, 17],
        [17, 21],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
  ],
  'satellite-dish': (p) => [
    path('M4 8C1.5 12 2.5 16 5.5 18.5S12.5 22 16.5 19.5Z'),
    path('M10.3 13.7L15 9'),
    round(16, 8, 1.5, p),
    path('M13.5 3C17.5 3 21 6.5 21 10.5'),
    path('M7.76 19.98L6 21.5'),
  ],
  'space-station': (p) => [
    rect(9, 8, 6, 8, R(2, p, 3)),
    path('M2.5 12L9 12'),
    path('M15 12L21.5 12'),
    rect(2.5, 5, 4, 14, R(0.5, p, 2)),
    rect(17.5, 5, 4, 14, R(0.5, p, 2)),
    path('M12 4L12 8'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'lab-coat': P(4, ['swing'], swing(ALL, [12, 3], 6)),
  oscilloscope: P(4, ['rattle'], rattle(ALL, [12, 19], 0.8)),
  multimeter: P(6, ['swing'], swing(3, [12, 14], 40)),
  'circuit-board': P(8, ['pop'], pop(1, [11, 11], 0.12)),
  satellite: P(4, ['swing'], swing(ALL, [12, 12.1], 8)),
  'satellite-dish': P(5, ['swing'], swing(ALL, [2.58, 21.5], 8)),
  'space-station': P(6, ['rattle'], rattle(ALL, [12, 11.5], 0.8)),
}
