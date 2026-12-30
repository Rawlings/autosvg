// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, press, rattle, swing } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  crowbar: 'tools',
  handsaw: 'tools',
  'circular-saw': 'tools',
  chainsaw: 'tools',
  'jigsaw-tool': 'tools',
  'angle-grinder': 'tools',
  'nail-gun': 'tools',
  clamp: 'tools',
}

export const recipes: Record<string, Recipe> = {
  crowbar: () => [
    path(
      'M5.54 14.96L11.57 6.36C13.46 3.66 16.6 3.18 19.23 5.01C21.52 6.62 21.76 9.23 20.04 11.69L18.61 13.74L18.24 11.65L16.15 12.02L17.59 9.97C18.33 8.9 18.16 7.93 17.5 7.47C16.28 6.61 14.88 6.86 14.02 8.08L8 16.68L7.1 19.72L3 16.85Z',
    ),
  ],
  handsaw: (p) => [
    rect(2.5, 7, 7, 10, R(2.5, p, 3.5)),
    rect(5, 10, 2.5, 4, R(1, p, 1.25)),
    path('M9.5 8L21.5 13L20 15.5L18 14L16 17L14 15L12 18L9.5 16Z'),
  ],
  'circular-saw': (p) => [
    path('M2.5 13L20.5 13'),
    path('M5.4 13L3.1 16.7L7 15.9L7.2 19.9L10.1 17.2L12.4 20.6L13.5 16.7L17.2 18.3L16 15.6L19.9 15.9L17 13'),
    path('M4.5 13c0-4 3-6.5 6.5-6.5s6.5 2.5 6.5 6.5'),
    path('M9 6.8V5C9 3.8 9.8 3 11 3h5c3 0 4.5 2 4.5 5v5'),
    round(11, 10.5, 1, p),
  ],
  chainsaw: (p) => [
    rect(2.5, 11, 7.5, 8, R(2, p, 3.75)),
    path('M4 11V8c0-2 1.5-3 3-3h1.5c2 0 3.5 2 3.5 4v3.5'),
    path(
      'M10 12.5L11.5 11L12 12.5L14 11L14.5 12.5L16.5 11L17 12.5L19 12.5C20.5 12.5 21.5 13.7 21.5 15.2S20.5 18 19 18L17.5 19.5L17 18L15 19.5L14.5 18L12.5 19.5L12 18L9.79 18',
    ),
    round(6.5, 15, 1.5, p),
  ],
  'jigsaw-tool': (p) => [
    path('M3.5 13L3.5 8.5C3.5 5.5 6 3.5 9 3.5L13.5 3.5C18.5 3.5 21.5 7.3 21.5 13Z'),
    path('M11 7.5L13.5 7.5C15.8 7.5 17.3 8.8 17.7 10.8L11 10.8Z'),
    rect(2.5, 13, 19, 2.5, R(1, p, 1.25)),
    path('M9 15.5L9 20.5L6 19.5L7.5 18.5L6 17.5L7.5 16.5L6 15.5Z'),
  ],
  'angle-grinder': (p) => [
    round(8.5, 14, 6, p),
    round(8.5, 14, 1.5, p),
    path('M3 11.5C4.5 6 12.5 6 14 11.5Z'),
    poly(
      [
        [11.85, 8.08],
        [19.65, 3.58],
        [22.15, 7.92],
        [14.35, 12.42],
      ],
      [2, 2, 2, 2],
      p,
    ),
  ],
  'nail-gun': (p) => [
    path('M3 4.5L16 4.5A2 2 0 0 1 18 6.5L18 9.5L3 9.5Z'),
    pline(
      [
        [6, 9.5],
        [4, 19.5],
        [9, 19.5],
        [10, 9.5],
      ],
      [0, 1, 1, 0],
      p,
    ),
    path('M18 6.5L21 6.5'),
    pline(
      [
        [16, 9.5],
        [16, 14.5],
        [9.5, 14.5],
      ],
      [0, 1, 0],
      p,
    ),
  ],
  clamp: (p) => [
    path('M15 2.5H6.5C4.5 2.5 3 4 3 6v10.5c0 2 1.5 3 3.5 3H16V16H8c-.8 0-1.5-.5-1.5-1.5v-7C6.5 6.5 7.2 6 8 6h7z'),
    rect(10, 6, 11.5, 4, R(0.5, p, 2)),
    path('M13.5 10v6M11.8 12.2l3.4-.6M11.8 14.2l3.4-.6'),
    path('M13.5 19.5v2M10.5 21.5h6'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  crowbar: P(1, ['swing'], swing(ALL, [3, 19.72], 8)),
  handsaw: P(3, ['rattle'], rattle(ALL, [12, 12.5], 0.9)),
  'circular-saw': P(5, ['swing'], swing(1, [11, 13], 18)),
  chainsaw: P(4, ['rattle'], rattle(ALL, [12, 12.25], 0.9)),
  'jigsaw-tool': P(4, ['press'], press(3, [7.5, 15.5], 1.2)),
  'angle-grinder': P(4, ['swing'], swing([1, 0], [8.5, 14], 40)),
  'nail-gun': P(4, ['press'], press(ALL, [3, 12], 1.2)),
  clamp: P(4, ['lift'], lift(2, [13.5, 10], 0.8)),
}
