// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, press, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'bundle-of-documents': 'office',
  'archive-box': 'office',
  'ballot-paper': 'office',
  'voting-machine': 'office',
  'polling-booth-curtain': 'office',
  'campaign-button': 'office',
  'campaign-sign': 'office',
  'presidential-podium': 'office',
}

export const recipes: Record<string, Recipe> = {
  'bundle-of-documents': (p) => [
    rect(4, 7, 13, 14, R(2, p, 6.5)),
    path('M7 7V5a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-1'),
    path('M4 14L17 14'),
    path('M10.5 14C8 9.5 5.5 11.5 7.5 13.2S10.5 14 10.5 14S11.5 13.7 13.5 13.2C15.5 11.5 13 9.5 10.5 14Z'),
    path('M10.5 14L8.5 17.5'),
    path('M10.5 14L12.5 17.5'),
  ],
  'archive-box': (p) => [
    rect(3, 4, 18, 5, R(1.5, p, 2.5)),
    path('M5 9v9.5A1.5 1.5 0 0 0 6.5 20h11a1.5 1.5 0 0 0 1.5-1.5V9'),
    path('M9.5 13L14.5 13'),
  ],
  'ballot-paper': (p) => [
    rect(4.5, 3, 15, 18, R(2, p, 7.5)),
    path('M7.5 8.5L9 10L11.5 7'),
    path('M13.5 9L16.5 9'),
    rect(7.5, 13.5, 3.5, 3.5, R(0.5, p, 1.75)),
    path('M13.5 15.25L16.5 15.25'),
  ],
  'voting-machine': (p) => [
    rect(4, 3, 16, 14, R(2, p, 7)),
    pline(
      [
        [8.5, 8],
        [11, 10.5],
        [15.5, 6.5],
      ],
      [0, 0.5, 0],
      p,
    ),
    dot(9, 14),
    dot(12, 14),
    dot(15, 14),
    path('M7 17L5.5 21'),
    path('M17 17L18.5 21'),
  ],
  'polling-booth-curtain': () => [
    path('M3 3L21 3'),
    path(
      'M5.5 3L5.5 16C6.6 17.3 7.7 17.3 8.75 16C9.85 17.3 10.9 17.3 12 16C13.1 17.3 14.15 17.3 15.25 16C16.3 17.3 17.4 17.3 18.5 16L18.5 3',
    ),
    path('M9 6L9 12'),
    path('M15 6L15 12'),
    path('M5.5 18.5L5.5 21'),
    path('M18.5 18.5L18.5 21'),
  ],
  'campaign-button': (p) => [
    round(12, 12, 9, p),
    poly(
      [
        [12, 7],
        [13.5, 10.2],
        [17, 10.6],
        [14.4, 13],
        [15.1, 16.5],
        [12, 14.7],
        [8.9, 16.5],
        [9.6, 13],
        [7, 10.6],
        [10.5, 10.2],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
  ],
  'campaign-sign': (p) => [
    rect(3, 4, 18, 11.5, R(1.5, p, 5.75)),
    path('M8 15.5L8 21'),
    path('M16 15.5L16 21'),
    path('M7 8.5L17 8.5'),
    path('M9 11.5L15 11.5'),
  ],
  'presidential-podium': (p) => [
    rect(3.5, 9, 17, 3, R(1, p, 1.5)),
    pline(
      [
        [6, 12],
        [6, 21],
        [18, 21],
        [18, 12],
      ],
      [0, 1, 1, 0],
      p,
    ),
    round(12, 16.5, 2, p),
    path('M12 9L12 7'),
    rect(10.5, 2.5, 3, 4.5, R(1.5, p, 1.5)),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'bundle-of-documents': P(6, ['press'], press(ALL, [12, 21], 1)),
  'archive-box': P(3, ['lift'], lift(0, [12, 6.5], 1.2)),
  'ballot-paper': P(5, ['pop'], pop(1, [9.5, 8.5], 0.2)),
  'voting-machine': P(7, ['press'], press(1, [12, 8.41], 1)),
  'polling-booth-curtain': P(6, ['wave'], swing([2, 3], [12, 3], 3)),
  'campaign-button': P(2, ['pop'], pop(ALL, [12, 12], 0.1)),
  'campaign-sign': P(5, ['swing'], swing(ALL, [12, 21], 4)),
  'presidential-podium': P(5, ['pop'], pop(4, [12, 7], 0.2)),
}
