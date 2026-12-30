// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, press, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'duct-crimper': 'tools',
  'fin-comb': 'tools',
  'charging-hose': 'tools',
  psychrometer: 'tools',
  'smoke-pen': 'tools',
  'combustion-analyzer': 'tools',
  'tin-snips': 'tools',
  'aviation-snips': 'tools',
  'bolt-cutter': 'tools',
}

export const recipes: Record<string, Recipe> = {
  'duct-crimper': (p) => [
    pline(
      [
        [5.5, 3],
        [5.5, 9],
        [18.5, 9],
        [18.5, 3],
      ],
      [0, 1.5, 1.5, 0],
      p,
    ),
    path('M9 3L9 9'),
    path('M12 3L12 9'),
    path('M15 3L15 9'),
    path('M9 9C10 13 15 17 16 21.5'),
    path('M15 9C14 13 9 17 8 21.5'),
  ],
  'fin-comb': (p) => [
    rect(3.5, 5, 17, 6, R(2, p, 3)),
    path('M5.5 11L5.5 19'),
    path('M8.75 11L8.75 19'),
    path('M12 11L12 19'),
    path('M15.25 11L15.25 19'),
    path('M18.5 11L18.5 19'),
  ],
  'charging-hose': (p) => [
    rect(3.5, 2.5, 5, 5.5, R(1.5, p, 2.5)),
    rect(15.5, 16, 5, 5.5, R(1.5, p, 2.5)),
    path('M6 8v7c0 4 6 4 6 0V9c0-4 6-4 6 0v7'),
  ],
  psychrometer: () => [
    path('M6 14.1L6 5.5C6 2.8 10 2.8 10 5.5L10 14.1C13 16.1 11.5 20.5 8 20.5S3 16.1 6 14.1Z'),
    path('M14 14.1L14 5.5C14 2.8 18 2.8 18 5.5L18 14.1C21 16.1 19.5 20.5 16 20.5S11 16.1 14 14.1Z'),
    path('M8 11.5L8 17'),
    path('M16 8L16 17'),
  ],
  'smoke-pen': (p) => [
    poly(
      [
        [10.19, 11.37],
        [13.38, 14.56],
        [6.31, 21.63],
        [3.12, 18.44],
      ],
      [2, 2, 2, 2],
      p,
    ),
    path('M11.66 12.84L13.5 11'),
    path('M15 10c-2-2 2-3 0-5s.5-1.5.5-2'),
    path('M18.5 11c-1.5-2 2.5-2.5 1-5'),
  ],
  'combustion-analyzer': (p) => [
    rect(4.5, 7, 11, 14.5, R(2.5, p, 5.5)),
    rect(7, 9.5, 6, 5, R(1, p, 2.5)),
    dot(8, 18),
    dot(12, 18),
    path('M10 7L10 5.5C10 2 19.5 2 19.5 6L19.5 9'),
    path('M19.5 9L19.5 19'),
  ],
  'tin-snips': () => [
    path('M11 12L8.5 2.5C11.5 4.5 13.5 8 13.4 10.47'),
    path('M13 12L15.5 2.5C12.5 4.5 10.5 8 10.6 10.47'),
    dot(12, 11.5),
    path('M11 12C9 14.5 4.5 15 5 18.5s5.5 3.5 6 .5c.3-2-.5-4 1-7'),
    path('M13 12c2 2.5 6.5 3 6 6.5s-5.5 3.5-6-.5c-.3-2 .5-4-1-6'),
  ],
  'aviation-snips': (p) => [
    path('M10.9 10.98C9.5 8 10 5 12 2.5C14 5 14.5 8 13.1 10.98'),
    path('M12 5L12 10.5'),
    round(12, 12, 1.5, p),
    poly(
      [
        [7.03, 13.13],
        [10.91, 14.1],
        [8.97, 21.87],
        [5.09, 20.9],
      ],
      [2, 2, 2, 2],
      p,
    ),
    poly(
      [
        [13.09, 14.1],
        [16.97, 13.13],
        [18.91, 20.9],
        [15.03, 21.87],
      ],
      [2, 2, 2, 2],
      p,
    ),
    path('M10.8 13L9.11 13.66'),
    path('M13.2 13L14.89 13.66'),
  ],
  'bolt-cutter': (p) => [
    path('M11 8.8C6.5 8 6.5 4 10.5 2.5v3'),
    path('M13 8.8c4.5-.8 4.5-4.8.5-6.3v3'),
    round(12, 10, 1.5, p),
    path('M11 11L7 21.5'),
    path('M13 11L17 21.5'),
    path('M8.7 17L7 21.5'),
    path('M15.3 17L17 21.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'duct-crimper': P(6, ['press'], press([4, 5], [12, 15.25], 0.8)),
  'fin-comb': P(6, ['comb'], lift(ALL, [12, 12], 1)),
  'charging-hose': P(3, ['sway'], swing(ALL, [12, 12], 5)),
  psychrometer: P(4, ['swing'], swing(ALL, [12, 11.99], 8)),
  'smoke-pen': P(4, ['puff'], lift([2, 3], [17.03, 7], 1)),
  'combustion-analyzer': P(6, ['press'], press(2, [8, 18], 0.8)),
  'tin-snips': P(5, ['press'], press([0, 1], [12, 7.25], 0.8)),
  'aviation-snips': P(7, ['press'], press(ALL, [12, 21.44], 0.8)),
  'bolt-cutter': P(7, ['press'], press([0, 1], [12, 5.65], 0.8)),
}
