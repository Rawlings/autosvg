// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, press, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'julienne-peeler': 'tools',
  spiralizer: 'tools',
  'egg-slicer': 'tools',
  'egg-cup': 'tools',
  'egg-poacher': 'tools',
  turner: 'tools',
  'slotted-spoon': 'tools',
  'skimmer-ladle': 'tools',
  'balloon-whisk': 'tools',
  'basting-brush': 'tools',
}

export const recipes: Record<string, Recipe> = {
  'julienne-peeler': (p) => [
    path('M6 5.5V10l4 3.5h4l4-3.5V5.5'),
    rect(4.5, 2.5, 15, 3, R(1.5, p, 1.5)),
    path('M6 10L8 8L10 10L12 8L14 10L16 8L18 10'),
    rect(10, 13.5, 4, 8, R(2, p, 2)),
  ],
  spiralizer: (p) => [
    poly(
      [
        [6, 2.5],
        [18, 2.5],
        [14, 8.5],
        [18, 14.5],
        [6, 14.5],
        [10, 8.5],
      ],
      [1.5, 1.5, 1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M9.7 8.5L14.3 8.5'),
    path('M12 14.5c5 .5 5 3 0 3s-5 3 0 3.5s3.5-.5 4-1'),
  ],
  'egg-slicer': () => [
    path('M3 14h18c0 4-4 7-9 7s-9-3-9-7z'),
    path('M5 14c0-4 3-6.5 7-6.5s7 2.5 7 6.5'),
    path('M6 3L18 3'),
    path('M9 3L9 14'),
    path('M12 3L12 14'),
    path('M15 3L15 14'),
  ],
  'egg-cup': () => [
    path('M6.5 12h11a5.5 5.5 0 0 1-11 0z'),
    path('M7.5 12C7.5 7 9.5 3 12 3s4.5 4 4.5 9'),
    path('M12 17.5L12 21'),
    path('M8 21L16 21'),
  ],
  'egg-poacher': (p) => [
    poly(
      [
        [3, 11],
        [17, 11],
        [17, 19],
        [3, 19],
      ],
      [2.5, 2.5, 2.5, 2.5],
      p,
    ),
    path('M17 13L21.5 13'),
    path('M5 11a2.5 3.25 0 0 1 5 0'),
    path('M10 11a2.5 3.25 0 0 1 5 0'),
    path('M7.5 4L7.5 5.5'),
    path('M12.5 4L12.5 5.5'),
  ],
  turner: (p) => [
    poly(
      [
        [9.11, 6.4],
        [17.6, 14.89],
        [10.53, 21.96],
        [2.04, 13.47],
      ],
      [2, 2, 2, 2],
      p,
    ),
    path('M13.35 10.65L15.83 8.17'),
    poly(
      [
        [19.72, 2.16],
        [21.84, 4.28],
        [16.89, 9.23],
        [14.77, 7.11],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M10.17 11L6.64 14.54'),
    path('M13 13.83L9.46 17.36'),
  ],
  'slotted-spoon': () => [
    path(
      'M13.06 10.94C15.54 13.41 14.47 16.6 12.35 18.72S7.4 20.84 5.28 18.72S3.16 13.77 5.28 11.65S10.59 8.46 13.06 10.94Z',
    ),
    path('M13.06 10.94L19.42 4.58'),
    path('M9.17 12.71L7.05 14.83'),
    path('M11.29 14.83L9.17 16.95'),
  ],
  'skimmer-ladle': () => [
    path('M3 12.5L16 12.5C16 15.5 13 17.5 9.5 17.5S3 15.5 3 12.5Z'),
    path('M16 12.5L21.5 3'),
    dot(6.5, 20.5),
    dot(9.5, 21),
    dot(12.5, 20.5),
  ],
  'balloon-whisk': (p) => [
    path('M10 14C4 11 5 2.5 12 2.5S20 11 14 14'),
    path('M10 14C8 9 9.5 4 12 2.5C14.5 4 16 9 14 14'),
    rect(10, 14, 4, 7.5, R(1.5, p, 2)),
  ],
  'basting-brush': (p) => [
    path('M7 10C6 7 6 4.5 7 2.5h10c1 2 1 4.5 0 7.5z'),
    path('M10.5 2.5L10.5 6.5'),
    path('M13.5 2.5L13.5 6.5'),
    rect(7, 10, 10, 3.5, R(1, p, 1.75)),
    rect(10, 13.5, 4, 8, R(2, p, 2)),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'julienne-peeler': P(4, ['press'], press(ALL, [12, 2.5], 1)),
  spiralizer: P(3, ['bounce'], swing(2, [12, 14.5], 8)),
  'egg-slicer': P(6, ['press'], press([2, 3, 4, 5], [12, 3], 1.2)),
  'egg-cup': P(4, ['rattle'], swing(1, [12, 12], 8)),
  'egg-poacher': P(6, ['boil'], rattle(ALL, [12.25, 19], 0.8)),
  turner: P(5, ['lift'], lift(ALL, [12.04, 11.96], 1)),
  'slotted-spoon': P(4, ['swing'], swing(ALL, [19.42, 4.58], 10)),
  'skimmer-ladle': P(5, ['swing'], swing([0, 1], [21.5, 3], 8)),
  'balloon-whisk': P(3, ['rattle'], swing(ALL, [12, 21.5], 10)),
  'basting-brush': P(5, ['swing'], swing(ALL, [12, 21.5], 10)),
}
