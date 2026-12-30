// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, swing } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'json-file': 'code',
  'config-file': 'code',
  'package-box': 'code',
  'container-box': 'code',
  'pipeline-stages': 'code',
  'build-hammer': 'code',
  'deploy-rocket': 'code',
  'test-runner': 'code',
  breakpoint: 'code',
  'debugger-step': 'code',
}

export const recipes: Record<string, Recipe> = {
  'json-file': () => [
    path('M14 3H8C6.3 3 5 4.3 5 6v12c0 1.7 1.3 3 3 3h8c1.7 0 3-1.3 3-3V8z'),
    path('M14 3v3.5c0 .8.7 1.5 1.5 1.5H19'),
    path('M10.5 11c-1.3 0-1.5.6-1.5 1.5s0 2-1 2c1 0 1 1.1 1 2s.2 1.5 1.5 1.5'),
    path('M13.5 11c1.3 0 1.5.6 1.5 1.5s0 2 1 2c-1 0-1 1.1-1 2s-.2 1.5-1.5 1.5'),
  ],
  'config-file': (p) => [
    path('M14 3H8C6.3 3 5 4.3 5 6v12c0 1.7 1.3 3 3 3h8c1.7 0 3-1.3 3-3V8z'),
    path('M14 3v3.5c0 .8.7 1.5 1.5 1.5H19'),
    round(10.5, 12, 1.5, p),
    round(13.5, 17, 1.5, p),
    path('M7.5 12H9M12 12h4.5M7.5 17H12M15 17h1.5'),
  ],
  'package-box': (p) => [
    poly(
      [
        [12, 2.5],
        [20.5, 7],
        [20.5, 17],
        [12, 21.5],
        [3.5, 17],
        [3.5, 7],
      ],
      [1.5, 1.5, 1.5, 1.5, 1.5, 1.5],
      p,
    ),
    pline(
      [
        [3.72, 7.13],
        [12, 11.5],
        [20.28, 7.13],
      ],
      [0, 1, 0],
      p,
    ),
    path('M12 11.37L12 21.3'),
    pline(
      [
        [7.75, 4.75],
        [16.25, 9.25],
        [16.25, 13],
      ],
      [0, 1, 0],
      p,
    ),
  ],
  'container-box': (p) => [
    poly(
      [
        [2.5, 8],
        [14, 5],
        [21.5, 8],
        [21.5, 16],
        [10, 19],
        [2.5, 16],
      ],
      [1, 1, 1, 1, 1, 1],
      p,
    ),
    pline(
      [
        [2.71, 8.16],
        [10, 11],
        [21.33, 8.12],
      ],
      [0, 1, 0],
      p,
    ),
    path('M10 11L10 19'),
    path('M5 11.5V15M7.5 12.5V16'),
    path('M13 12.5v4M15.75 12v3.75M18.5 11v4'),
  ],
  'pipeline-stages': (p) => [
    round(5.5, 12, 3, p),
    round(13, 12, 2, p),
    round(19.5, 12, 2, p),
    path('M8.5 12H11M15 12h2.5'),
    pline(
      [
        [4, 12],
        [5, 13],
        [7, 11],
      ],
      [0, 0.5, 0],
      p,
    ),
  ],
  'build-hammer': (p) => [
    poly(
      [
        [13.56, 1.92],
        [21.33, 9.69],
        [17.44, 13.58],
        [9.67, 5.81],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M13.53 9.67L3.5 19.7'),
    rect(13.5, 16, 7.5, 5.5, R(1.5, p, 2.75)),
  ],
  'deploy-rocket': (p) => [
    path('M12 2.5c3 2 4.5 5 4.5 8 0 1.3-.5 2.5-1.5 3.5H9c-1-1-1.5-2.2-1.5-3.5 0-3 1.5-6 4.5-8z'),
    round(12, 8.5, 1.5, p),
    path('M7.5 10.5L5 14.5l3 .5M16.5 10.5l2.5 4-3 .5'),
    path('M12 16.5v2M9.5 16v1.5M14.5 16v1.5'),
    path('M3.5 21L20.5 21'),
  ],
  'test-runner': (p) => [
    pline(
      [
        [10, 3],
        [10, 9],
        [4, 20.5],
        [20, 20.5],
        [14, 9],
        [14, 3],
      ],
      [0, 2, 2, 2, 2, 0],
      p,
    ),
    path('M8.5 3L15.5 3'),
    poly(
      [
        [10.5, 13],
        [15, 15.25],
        [10.5, 17.5],
      ],
      [0.5, 0.5, 0.5],
      p,
    ),
  ],
  breakpoint: (p) => [
    round(6, 12, 3.5, p),
    round(6, 12, 1, p),
    path('M12 3L12 21'),
    path('M15 6h6.5M15 12h4.5M15 18h6'),
  ],
  'debugger-step': (p) => [
    path('M4.5 13C5 8.8 8.2 6 12 6C15.2 6 17.8 7.7 19.53 10.58'),
    pline(
      [
        [20, 5],
        [19.5, 11],
        [13.5, 10.5],
      ],
      [0, 0.5, 0],
      p,
    ),
    round(12, 17.5, 2.5, p),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'json-file': P(4, ['pop'], pop([2, 3], [12, 14.5], 0.15)),
  'config-file': P(5, ['tune'], lift([2, 3, 4], [12, 14.5], 0.8)),
  'package-box': P(4, ['bounce'], lift(ALL, [12, 21.3], 1)),
  'container-box': P(5, ['lift'], lift(ALL, [12, 19], 1)),
  'pipeline-stages': P(5, ['pop'], pop([0, 4], [5.5, 12], 0.2)),
  'build-hammer': P(3, ['swing'], swing([0, 1], [3.5, 19.7], -10)),
  'deploy-rocket': P(5, ['lift'], lift([0, 1, 2, 3], [12, 10.5], 1)),
  'test-runner': P(3, ['rattle'], swing(ALL, [12, 20.5], 6)),
  breakpoint: P(4, ['pop'], pop([0, 1], [6, 12], 0.2)),
  'debugger-step': P(3, ['swing'], swing([0, 1], [12, 13], 10)),
}
