// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, on, P, type PoseSpec, pulse, rattle, swing } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'putty-knife': 'tools',
  'glazing-knife': 'tools',
  'glass-cutter': 'tools',
  'wallpaper-roll': 'tools',
  'wallpaper-brush': 'tools',
  'wallpaper-steamer': 'tools',
  'paste-bucket': 'tools',
  'masking-tape-roll': 'tools',
}

export const recipes: Record<string, Recipe> = {
  'putty-knife': (p) => [
    poly(
      [
        [14.89, 3.45],
        [20.55, 9.11],
        [13.47, 14.06],
        [9.94, 10.53],
      ],
      [1, 1, 1, 1],
      p,
    ),
    poly(
      [
        [10.29, 10.88],
        [13.12, 13.71],
        [5.7, 21.13],
        [2.87, 18.3],
      ],
      [2, 2, 2, 2],
      p,
    ),
  ],
  'glazing-knife': (p) => [
    path('M10.09 9.38L13.27 6.2C15.04 4.43 17.72 4.57 19.99 6.55L13.62 12.91Z'),
    poly(
      [
        [10.09, 9.38],
        [13.62, 12.91],
        [6.55, 19.99],
        [3.01, 16.45],
      ],
      [2, 2, 2, 2],
      p,
    ),
  ],
  'glass-cutter': (p) => [
    poly(
      [
        [16.86, 3.01],
        [18.99, 5.14],
        [12.27, 11.85],
        [10.15, 9.73],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    poly(
      [
        [8.73, 8.32],
        [13.68, 13.27],
        [8.38, 18.57],
        [7.32, 17.51],
        [8.73, 16.1],
        [5.9, 13.27],
        [4.49, 14.68],
        [3.43, 13.62],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    round(5.903805922287441, 16.09619407771256, 2, p),
    path('M4.5 20L20 20'),
  ],
  'wallpaper-roll': (p) => [
    round(6.5, 6.5, 4, p),
    round(6.5, 6.5, 1.5, p),
    path('M6.5 2.5L18 2.5C19.7 2.5 21 4.3 21 6.5S19.7 10.5 18 10.5L6.5 10.5'),
    pline(
      [
        [21, 7],
        [21, 21.5],
        [9, 21.5],
        [9, 10.5],
      ],
      [0, 1, 1, 0],
      p,
    ),
    poly(
      [
        [13.5, 13],
        [15, 15],
        [13.5, 17],
        [12, 15],
      ],
      [0.3, 0.3, 0.3, 0.3],
      p,
    ),
    poly(
      [
        [17, 16],
        [18, 17.5],
        [17, 19],
        [16, 17.5],
      ],
      [0.3, 0.3, 0.3, 0.3],
      p,
    ),
  ],
  'wallpaper-brush': (p) => [
    rect(3, 5, 18, 5, R(1.5, p, 2.5)),
    path('M4.5 10L3 19L21 19L19.5 10'),
    path('M9 13.5L9 19'),
    path('M15 13.5L15 19'),
  ],
  'wallpaper-steamer': (p) => [
    rect(2.5, 6.5, 11, 3.5, R(1.5, p, 1.75)),
    path('M5.5 6.5C5.5 3 10.5 3 10.5 6.5'),
    path('M13.5 8L15 8C16.5 8 17.5 9 17.5 10.5L17.5 12.5'),
    rect(13, 12.5, 8.5, 8, R(2, p, 4)),
    path('M5 13C3.5 14.5 6.5 16 5 17.5'),
    path('M10 13C8.5 14.5 11.5 16 10 17.5'),
  ],
  'paste-bucket': (p) => [
    poly(
      [
        [4, 10.5],
        [20, 10.5],
        [18, 21.5],
        [6, 21.5],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M12 10.5L17 3'),
    path('M4.65 14C7.5 12.5 9.5 15.5 12 14S16.5 15.5 19.35 14'),
  ],
  'masking-tape-roll': (p) => [round(11.5, 11.5, 8.5, p), round(11.5, 11.5, 3.5, p), path('M11.5 20L21.5 20')],
}

export const poses: Record<string, PoseSpec> = {
  'putty-knife': P(2, ['swing'], swing(ALL, [11, 13], 12)),
  'glazing-knife': P(2, ['swing'], swing(ALL, [11.5, 11.5], 12)),
  'glass-cutter': P(4, ['slide'], lift([0, 1, 2], [11, 11], 1)),
  'wallpaper-roll': P(6, ['stretch'], lift([3, 4, 5], [15, 7], 1)),
  'wallpaper-brush': P(4, ['slide'], lift(ALL, [12, 12], 1)),
  'wallpaper-steamer': P(6, ['boil'], rattle([4, 5], [7.5, 15.25], 0.8)),
  'paste-bucket': P(3, ['swing'], swing(1, [12, 10.5], -15)),
  'masking-tape-roll': P(
    3,
    ['roll'],
    on([0, 1], [11.5, 11.5], pulse(1, { t: 0, w: 0.6, r: 30 })),
    on(2, [11.5, 20], pulse(1, { t: 0.2, w: 0.6, s: 0.08 })),
  ),
}
