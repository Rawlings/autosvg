// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, press, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'load-hook-block': 'industry',
  'swivel-hook': 'industry',
  'plate-clamp': 'industry',
  'beam-clamp': 'industry',
  'beam-trolley': 'industry',
  'wire-rope-clip': 'industry',
  'web-sling-hook': 'industry',
  'round-sling': 'industry',
  'chain-sling': 'industry',
  'manila-rope-coil': 'industry',
}

export const recipes: Record<string, Recipe> = {
  'load-hook-block': (p) => [
    path('M10 2.5v3M14 2.5v3'),
    poly(
      [
        [8, 5.5],
        [16, 5.5],
        [18, 13],
        [6, 13],
      ],
      [2, 2, 2, 2],
      p,
    ),
    round(12, 9.5, 1.5, p),
    path('M12 13v4c0 1.5 3.5 .5 3.5 2.5S13.5 21.5 12 21.5s-3.5-1-3.5-3'),
  ],
  'swivel-hook': (p) => [
    round(12, 5, 2.5, p),
    rect(9.5, 7.5, 5, 3, R(1, p, 1.5)),
    path('M12 10.5v2c0 1.5 5 2 5 5 0 2.5-2.2 4-5 4s-5-1.5-5-4.5l2 1'),
  ],
  'plate-clamp': (p) => [
    round(12, 4.5, 2, p),
    rect(8, 6.5, 8, 10, R(2, p, 4)),
    path('M8 13.5H3V21h18v-7.5h-5'),
    dot(12, 11),
  ],
  'beam-clamp': (p) => [
    path('M5 3h14M12 3v6M4.5 9h15'),
    pline(
      [
        [8, 7],
        [4.5, 7],
        [4.5, 12],
        [19.5, 12],
        [19.5, 7],
        [16, 7],
      ],
      [0, 1, 1, 1, 1, 0],
      p,
    ),
    poly(
      [
        [8, 12],
        [16, 12],
        [14, 16],
        [10, 16],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    round(12, 18.5, 2.5, p),
  ],
  'beam-trolley': (p) => [
    path('M4 3h16M12 3v8M3 11h18'),
    round(6.5, 9, 2, p),
    round(17.5, 9, 2, p),
    pline(
      [
        [6.5, 11],
        [6.5, 14],
        [17.5, 14],
        [17.5, 11],
      ],
      [0, 1, 1, 0],
      p,
    ),
    path('M12 14v2c0 1.5 3 .8 3 2.8S13.5 21.5 12 21.5 9 20.5 9 19'),
  ],
  'wire-rope-clip': (p) => [
    path('M8 13.5L8 7.5C8 5 9.5 3.5 12 3.5S16 5 16 7.5L16 13.5'),
    rect(4.5, 13.5, 15, 5, R(1.5, p, 2.5)),
    path('M6 18.5L6 21'),
    path('M18 18.5L18 21'),
    path('M2.5 9L21.5 9'),
  ],
  'web-sling-hook': () => [
    path('M7.5 2.5L7.5 10.5C7.5 13.2 9.5 15 12 15S16.5 13.2 16.5 10.5L16.5 2.5'),
    path('M11 2.5L11 10C11 11.3 13 11.3 13 10L13 2.5'),
    path('M12 15L12 16C12 17.2 15.2 16.8 15.2 18.8S13.8 21.5 12 21.5S9 20.5 9 19'),
  ],
  'round-sling': () => [
    path('M12 2.5L12 4.5C12 5.3 14.5 4.8 14.5 6.5S13.3 8.5 12 8.5S9.5 7.8 9.5 6.8'),
    path('M12 8.5C9 10 4 12.5 4 16C4 19 7.5 21.5 12 21.5S20 19 20 16C20 12.5 15 10 12 8.5Z'),
    path('M12 12C10 13 7.5 14.5 7.5 16.5S9.5 18.5 12 18.5S16.5 18.5 16.5 16.5S14 13 12 12Z'),
  ],
  'chain-sling': (p) => [
    round(12, 5, 2, p),
    path(
      'M11.58 8.77L10.27 11.24C9.88 11.97 8.97 12.25 8.24 11.86C7.51 11.47 7.23 10.56 7.62 9.83L8.93 7.36C9.32 6.63 10.23 6.35 10.96 6.74C11.69 7.13 11.97 8.04 11.58 8.77Z',
    ),
    path(
      'M9.33 12.97L8.02 15.44C7.63 16.17 6.72 16.45 5.99 16.06C5.26 15.67 4.98 14.76 5.37 14.03L6.68 11.56C7.07 10.83 7.98 10.55 8.71 10.94C9.44 11.33 9.72 12.24 9.33 12.97Z',
    ),
    path(
      'M15.07 7.36L16.38 9.83C16.77 10.56 16.49 11.47 15.76 11.86C15.03 12.25 14.12 11.97 13.73 11.24L12.42 8.77C12.03 8.04 12.31 7.13 13.04 6.74C13.77 6.35 14.68 6.63 15.07 7.36Z',
    ),
    path(
      'M17.32 11.56L18.63 14.03C19.02 14.76 18.74 15.67 18.01 16.06C17.28 16.45 16.37 16.17 15.98 15.44L14.67 12.97C14.28 12.24 14.56 11.33 15.29 10.94C16.02 10.55 16.93 10.83 17.32 11.56Z',
    ),
    path(
      'M5.99 16.06L5.99 18.56C5.99 21.26 9.99 21.26 9.99 18.56M18.01 16.06L18.01 18.56C18.01 21.26 14.01 21.26 14.01 18.56',
    ),
  ],
  'manila-rope-coil': (p) => [
    round(11, 12, 8.5, p),
    round(11, 12, 5.5, p),
    round(11, 12, 2.5, p),
    path('M11 20.5L18 20.5C20 20.5 21 21 21.5 21.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'load-hook-block': P(4, ['swing'], swing(ALL, [12, 2.5], 6)),
  'swivel-hook': P(3, ['swing'], swing(2, [12, 10.5], 15)),
  'plate-clamp': P(4, ['press'], press(2, [12, 17.25], 1)),
  'beam-clamp': P(4, ['swing'], swing(3, [12, 16], 8)),
  'beam-trolley': P(5, ['rattle'], rattle(ALL, [12, 12.25], 0.9)),
  'wire-rope-clip': P(5, ['press'], press(0, [12, 13.5], 1)),
  'web-sling-hook': P(3, ['swing'], swing(ALL, [12, 2.5], 6)),
  'round-sling': P(3, ['swing'], swing(ALL, [12, 2.5], 6)),
  'chain-sling': P(6, ['swing'], swing(ALL, [12, 3], 6)),
  'manila-rope-coil': P(4, ['swing'], swing(3, [11, 20.5], 8)),
}
