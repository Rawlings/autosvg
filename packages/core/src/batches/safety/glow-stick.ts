// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, pop, press, rattle, stagger, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'glow-stick': 'safety',
  'decontamination-shower': 'safety',
  'traffic-wand': 'safety',
  'stop-paddle': 'safety',
  'crossing-guard': 'safety',
  'police-baton': 'safety',
  'police-whistle': 'safety',
  breathalyzer: 'safety',
  'radar-speed-gun': 'safety',
  'patrol-boat': 'safety',
}

export const recipes: Record<string, Recipe> = {
  'glow-stick': (p) => [
    poly(
      [
        [2.5, 17.5],
        [13, 7],
        [17, 11],
        [6.5, 21.5],
      ],
      [2.5, 2.5, 2.5, 2.5],
      p,
    ),
    path('M11 9L15 13'),
    path('M5 8.5L7.5 11'),
    path('M17 4L16 6.5'),
    path('M20 7L17.5 8'),
    path('M13.5 17.5L16 20'),
  ],
  'decontamination-shower': (p) => [
    pline(
      [
        [5, 21],
        [5, 3],
        [13, 3],
        [13, 5.5],
      ],
      [0, 2, 2, 0],
      p,
    ),
    path('M10 8A3 2.5 0 0 1 16 8Z'),
    round(13, 13.5, 2, p),
    path('M9.5 21L9.5 20A3.5 2.5 0 0 1 16.5 20L16.5 21'),
    path('M9 11L8 13'),
    path('M17 11L18 13'),
    path('M18 16L19 18'),
  ],
  'traffic-wand': (p) => [
    rect(10, 2.5, 4, 13, R(2, p, 2)),
    rect(9, 15.5, 6, 6, R(1.5, p, 3)),
    path('M6.5 5L4 3.5'),
    path('M6.5 9L3.5 9'),
    path('M17.5 5L20 3.5'),
    path('M17.5 9L20.5 9'),
  ],
  'stop-paddle': (p) => [
    poly(
      [
        [8.5, 2.5],
        [15.5, 2.5],
        [19, 6],
        [19, 11],
        [15.5, 14.5],
        [8.5, 14.5],
        [5, 11],
        [5, 6],
      ],
      [1, 1, 1, 1, 1, 1, 1, 1],
      p,
    ),
    path('M8.5 8.5L15.5 8.5'),
    path('M12 14.5L12 21.5'),
  ],
  'crossing-guard': (p) => [
    round(8, 5, 2.5, p),
    pline(
      [
        [4, 21],
        [4, 10],
        [12, 10],
        [12, 21],
      ],
      [0, 3, 3, 0],
      p,
    ),
    path('M12 13L17.5 12.5'),
    round(17.5, 6.5, 3, p),
    path('M17.5 9.5L17.5 16'),
    path('M4 15.5L12 15.5'),
  ],
  'police-baton': (p) => [
    poly(
      [
        [3, 17.5],
        [18, 2.5],
        [20.5, 5],
        [5.5, 20],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M11 14.5L15.5 19'),
    path('M14 20.5L18 16.5'),
  ],
  'police-whistle': (p) => [
    path('M9 9h12v4.5h-6A6 6 0 1 1 9 9z'),
    round(9, 15, 1.5, p),
    path('M12 3L12 6'),
    path('M7 3.5L8.5 6'),
    path('M17 3.5L15.5 6'),
  ],
  breathalyzer: (p) => [
    rect(6, 8.5, 12, 13, R(3, p, 6)),
    poly(
      [
        [10, 8.5],
        [10, 5],
        [16, 2.5],
        [17.5, 6],
        [13.5, 8.5],
      ],
      [1, 1, 1, 1, 1],
      p,
    ),
    rect(8.5, 11.5, 7, 4, R(1, p, 2)),
    dot(12, 18.5),
  ],
  'radar-speed-gun': () => [
    path(
      'M2.5 5L11.5 5L13 6.5L15 6.5L15 4.5L17 4.5L17 14.5L15 14.5L15 12.5L13 12.5L11 14L9.5 14L11 20L6.5 20L5 14L2.5 14Z',
    ),
    path('M5.5 9.5L9 9.5'),
    path('M19.5 6.5L21.5 5'),
    path('M19.5 9.5L21.5 9.5'),
    path('M19.5 12.5L21.5 14'),
  ],
  'patrol-boat': (p) => [
    path('M2.5 11.5L21.5 11.5L18.5 17.5L5.5 17.5Z'),
    path('M7 11.5L7 7.5L15 7.5L17.5 11.5'),
    rect(9.5, 4, 3, 3.5, R(1, p, 1.5)),
    path('M3 20L7 20'),
    path('M10 20L14 20'),
    path('M17 20L21 20'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'glow-stick': P(6, ['pulse'], pop(ALL, [11.77, 12.23], 0.08)),
  'decontamination-shower': P(7, ['drip'], ...stagger([4, 5], { x: 0, y: 1.5 })),
  'traffic-wand': P(6, ['swing'], swing(ALL, [12, 21.5], 12)),
  'stop-paddle': P(3, ['swing'], swing(ALL, [12, 21.5], 8)),
  'crossing-guard': P(6, ['swing'], swing([2, 3, 4], [12, 13], 8)),
  'police-baton': P(3, ['swing'], swing(ALL, [3.62, 20.5], 10)),
  'police-whistle': P(5, ['rattle'], rattle(ALL, [12.09, 12], 0.8)),
  breathalyzer: P(4, ['press'], press(1, [13.62, 8.5], 0.8)),
  'radar-speed-gun': P(5, ['rattle'], rattle([2, 3, 4], [20.5, 9.5], 1)),
  'patrol-boat': P(6, ['bob'], swing([0, 1, 2], [12, 17.5], 4)),
}
