// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, on, P, type PoseSpec, pop, press, pulse, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'dovetail-joint': 'industry',
  'mortise-and-tenon': 'industry',
  dowel: 'industry',
  'wood-screw': 'industry',
  'brad-nail': 'industry',
  'finish-nail-strip': 'industry',
  'wood-glue-bottle': 'industry',
  'cabinet-door': 'industry',
  'drawer-front': 'industry',
}

export const recipes: Record<string, Recipe> = {
  'dovetail-joint': (p) => [
    rect(2.5, 4, 19, 16, R(1.5, p, 8)),
    pline(
      [
        [9.5, 4],
        [9.5, 6.5],
        [14.5, 5.5],
        [14.5, 11],
        [9.5, 10],
        [9.5, 14],
        [14.5, 13],
        [14.5, 18.5],
        [9.5, 17.5],
        [9.5, 20],
      ],
      [0, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0],
      p,
    ),
  ],
  'mortise-and-tenon': (p) => [
    poly(
      [
        [2.5, 7],
        [8.5, 7],
        [8.5, 9.5],
        [12.5, 9.5],
        [12.5, 14.5],
        [8.5, 14.5],
        [8.5, 17],
        [2.5, 17],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    poly(
      [
        [15.5, 4],
        [21.5, 4],
        [21.5, 20],
        [15.5, 20],
        [15.5, 14.5],
        [18.5, 14.5],
        [18.5, 9.5],
        [15.5, 9.5],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
  ],
  dowel: (p) => [
    poly(
      [
        [16.24, 2.81],
        [21.19, 7.76],
        [7.76, 21.19],
        [2.81, 16.24],
      ],
      [2, 2, 2, 2],
      p,
    ),
    path('M15.54 6.34L6.34 15.54'),
    path('M17.66 8.46L8.46 17.66'),
  ],
  'wood-screw': (p) => [
    poly(
      [
        [6.5, 2.5],
        [17.5, 2.5],
        [14, 7],
        [10, 7],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M10 7L10 19L12 21.5L14 19L14 7'),
    path('M8.5 11L15.5 9.5'),
    path('M8.5 14.5L15.5 13'),
    path('M8.5 18L15.5 16.5'),
  ],
  'brad-nail': (p) => [
    path('M9.5 3L14.5 3'),
    poly(
      [
        [11, 3],
        [13, 3],
        [13, 19],
        [12, 21.5],
        [11, 19],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
  ],
  'finish-nail-strip': () => [
    path('M6 4L4 20.5'),
    path('M10.5 4L8.5 20.5'),
    path('M15 4L13 20.5'),
    path('M19.5 4L17.5 20.5'),
    path('M4.5 4L7.5 4M9 4L12 4M13.5 4L16.5 4M18 4L21 4'),
    path('M3.5 12L20 12'),
  ],
  'wood-glue-bottle': (p) => [
    path('M6.5 21.5L6.5 12C6.5 10 8 8 10 8L14 8C16 8 17.5 10 17.5 12L17.5 21.5Z'),
    rect(9, 5.5, 6, 2.5, R(0.5, p, 1.25)),
    poly(
      [
        [10.5, 5.5],
        [12, 2],
        [13.5, 5.5],
      ],
      [0.5, 0.5, 0.5],
      p,
    ),
    rect(6.5, 12.5, 11, 5.5, R(0.5, p, 2.75)),
    path('M9 15.25L15 15.25'),
  ],
  'cabinet-door': (p) => [rect(5, 2.5, 14, 19, R(1.5, p, 7)), rect(7.5, 5, 7, 14, R(0.5, p, 3.5)), dot(17, 12)],
  'drawer-front': (p) => [
    rect(2.5, 5.5, 19, 13, R(1.5, p, 6.5)),
    rect(5, 8, 14, 8, R(0.5, p, 4)),
    path('M9.5 12L14.5 12'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'dovetail-joint': P(2, ['pop'], pop(ALL, [12, 12], 0.1)),
  'mortise-and-tenon': P(
    2,
    ['slide'],
    on(0, [7.5, 12], pulse(1, { t: 0, w: 0.6, x: 2 }), pulse(1, { t: 0.5, w: 0.5, x: -0.8 })),
  ),
  dowel: P(3, ['swing'], swing(ALL, [12, 12], 10)),
  'wood-screw': P(
    5,
    ['swing'],
    on(ALL, [12, 12], pulse(1, { t: 0, w: 0.6, h: -0.3 }), pulse(1, { t: 0.5, w: 0.5, h: 0.1 })),
  ),
  'brad-nail': P(2, ['press'], press(ALL, [12, 3], 1)),
  'finish-nail-strip': P(6, ['rattle'], rattle(ALL, [12.25, 12.25], 0.8)),
  'wood-glue-bottle': P(5, ['press'], press(ALL, [12, 21.5], 1)),
  'cabinet-door': P(3, ['pop'], pop(ALL, [12, 12], 0.1)),
  'drawer-front': P(
    3,
    ['slide'],
    on(ALL, [12, 12], pulse(1, { t: 0, w: 0.6, y: 1.2 }), pulse(1, { t: 0.5, w: 0.5, y: -0.8 })),
  ),
}
