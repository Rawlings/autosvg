// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, press, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, pline, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'tree-ring-slice': 'industry',
  debarker: 'industry',
  'log-loader': 'industry',
  forwarder: 'industry',
  'pulp-digester': 'industry',
  'paper-machine-roller': 'industry',
  'jumbo-paper-reel': 'industry',
  sheeter: 'industry',
}

export const recipes: Record<string, Recipe> = {
  'tree-ring-slice': () => [
    path(
      'M13.5 2.8L12.5 8.5L18 4.8C19.3 5.6 19 6.8 20 8S21.7 9.8 21.5 11.5S20.3 13.5 20.6 15S20.5 17.5 19 18.4S17.5 20 16.3 21S13.8 21.4 12.3 21.5S10 21.8 8.5 21S7 19.4 5.6 18.6S3.2 17.2 3 15.5S3.7 13.5 3.4 12S2.8 9.6 4 8.3S5.6 7 6.4 5.6S8.2 3.2 9.8 3S12 3.2 13.5 2.8Z',
    ),
    path('M10.5 9.8C13.5 9.3 16.5 11 16.3 13.8S14 18.5 11 18.3S6.2 16.5 6.5 14S8 10.2 10.5 9.8Z'),
    path('M10.5 12.8C11.8 12.6 12.7 13.4 12.5 14.5S11.3 15.8 10.3 15.6S8.8 14.7 9.1 13.9S9.7 12.9 10.5 12.8Z'),
  ],
  debarker: () => [
    path('M12 3C14.2 3 16 6.6 16 11S14.2 19 12 19S8 15.4 8 11S9.8 3 12 3Z'),
    path('M12 3L12 6'),
    path('M12 16L12 19'),
    path('M8.28 8.06L6.5 9L5 7.5L3.5 9L2.5 8.5L2.5 13.5L4 14.5L5.5 13L7 14.5L8.28 13.94'),
    path('M15.72 8L20 8C20.8 8 21.5 9.3 21.5 11S20.8 14 20 14L15.72 14'),
    path('M4 17.5L3 19.5'),
    path('M7 18.5L6.5 21'),
  ],
  'log-loader': (p) => [
    rect(2.5, 16.5, 11, 4.5, R(2.25, p, 2.25)),
    pline(
      [
        [4, 16.61],
        [4, 11],
        [8, 11],
        [10, 14],
        [10, 16.5],
      ],
      [0, 1, 1, 1, 0],
      p,
    ),
    pline(
      [
        [7, 11],
        [12.5, 3],
        [17.5, 6],
        [17.5, 8.5],
      ],
      [0, 1, 1, 0],
      p,
    ),
    pline(
      [
        [17.5, 8.5],
        [14, 11],
        [14, 16],
        [15.5, 18.5],
      ],
      [0, 1.5, 1.5, 0],
      p,
    ),
    pline(
      [
        [17.5, 8.5],
        [21, 11],
        [21, 16],
        [19.5, 18.5],
      ],
      [0, 1.5, 1.5, 0],
      p,
    ),
    round(17.5, 14, 3.5, p),
  ],
  forwarder: (p) => [
    rect(2.5, 5, 6, 9, R(1.5, p, 3)),
    path('M7 14L21.5 14'),
    round(13.5, 11.5, 2.5, p),
    round(18, 11.5, 2.5, p),
    round(16, 7.5, 2.5, p),
    round(6, 17, 2.5, p),
    round(17, 17, 2.5, p),
  ],
  'pulp-digester': (p) => [
    path('M6 7.5C6 4.8 8 3 10.5 3S15 4.8 15 7.5L15 15L12.5 18.5L8.5 18.5L6 15Z'),
    path('M6 9L15 9'),
    path('M7.93 17.7L5.5 21.5'),
    path('M13.07 17.7L15.5 21.5'),
    pline(
      [
        [15, 13],
        [18.5, 13],
        [18.5, 4],
      ],
      [0, 1, 0],
      p,
    ),
  ],
  'paper-machine-roller': (p) => [
    round(12, 7, 4.5, p),
    round(12, 17, 4.5, p),
    dot(12, 7),
    dot(12, 17),
    path('M12 2.5L21.5 2.5'),
    path('M9.07 10.42L14.93 13.58'),
    path('M2.5 21.5L12 21.5'),
  ],
  'jumbo-paper-reel': (p) => [
    path('M6.5 3.5C8.4 3.5 10 6.9 10 11S8.4 18.5 6.5 18.5S3 15.1 3 11S4.6 3.5 6.5 3.5Z'),
    path('M6.5 3.5L17.5 3.5C19.4 3.5 21 6.9 21 11S19.4 18.5 17.5 18.5L6.5 18.5'),
    round(6.5, 11, 1.5, p),
    path('M3 21.5L21 21.5'),
  ],
  sheeter: (p) => [
    round(6.5, 9, 4.5, p),
    dot(6.5, 9),
    path('M6.5 13.5L21.5 13.5'),
    path('M14 3L18 3L18 11L14 9Z'),
    rect(11.5, 16.5, 10, 5, R(1, p, 2.5)),
    path('M11.5 19L21.5 19'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'tree-ring-slice': P(3, ['pop'], pop([1, 2], [11.39, 14.01], 0.1)),
  debarker: P(7, ['rattle'], rattle(ALL, [12, 12], 0.8)),
  'log-loader': P(6, ['lift'], lift([2, 3, 4, 5], [14, 10.92], 1)),
  forwarder: P(7, ['rattle'], rattle(ALL, [12, 19.5], 0.8)),
  'pulp-digester': P(5, ['rattle'], rattle(ALL, [12, 21.5], 0.8)),
  'paper-machine-roller': P(7, ['swing'], swing([4, 5, 6], [12, 12], 3)),
  'jumbo-paper-reel': P(4, ['rattle'], rattle(ALL, [12, 21.5], 0.8)),
  sheeter: P(6, ['press'], press(3, [16, 3], 1.5)),
}
