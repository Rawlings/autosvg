// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, on, P, type PoseSpec, pop, press, pulse, rattle, swing, wave } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'tin-robot': 'play',
  'bouncy-castle': 'play',
  'bumper-car': 'play',
  'teacup-ride': 'play',
  'swing-ride': 'play',
  'drop-tower': 'play',
  'pirate-ship-ride': 'play',
  'carnival-booth': 'play',
  'duck-shooting-gallery': 'play',
  'high-striker': 'play',
}

export const recipes: Record<string, Recipe> = {
  'tin-robot': (p) => [
    rect(5.5, 3, 9, 6.5, R(1, p, 3.25)),
    dot(8.5, 6),
    dot(11.5, 6),
    rect(4, 11.5, 11, 6.5, R(1, p, 3.25)),
    path('M7.5 18L7.5 21.5M11.5 18L11.5 21.5M15 14.7L17.5 14.7'),
    round(19, 14.5, 1.5, p),
  ],
  'bouncy-castle': (p) => [
    rect(2.5, 15.5, 19, 4.5, R(2.2, p, 2.25)),
    path('M4 15.6L4 7A2.5 2.5 0 0 1 9 7L9 15.5'),
    path('M15 15.5L15 7A2.5 2.5 0 0 1 20 7L20 15.6'),
    path('M9 9.5L15 9.5'),
    path('M10 15.5L10 14A2 2 0 0 1 14 14L14 15.5'),
  ],
  'bumper-car': (p) => [
    rect(2.5, 16, 19, 4.5, R(2.2, p, 2.25)),
    path('M4.5 16L4.5 14C4.5 11.5 6 10 8.5 10L11 10C12 10 12.5 13 14 13L18 13C19.5 13 20.5 14.5 20.35 16.27'),
    path('M6.09 10.64L4 3'),
    path('M12.58 11.94L14 8.5'),
  ],
  'teacup-ride': (p) => [
    path('M4.5 7.5L17.5 7.5L17.5 9C17.5 13.2 14.8 16 11 16S4.5 13.2 4.5 9Z'),
    path('M17.5 9L18.3 9C21.5 9 21.5 13.5 16.27 13.34'),
    path('M11 7.5L11 3.5'),
    path('M8 3.5L14 3.5'),
    rect(3.5, 16, 15, 4.5, R(2, p, 2.25)),
  ],
  'swing-ride': (p) => [
    poly(
      [
        [4.5, 7.5],
        [12, 2.5],
        [19.5, 7.5],
      ],
      [1, 1, 1],
      p,
    ),
    path('M12 7.5L12 21.5'),
    path('M7.5 7.5L4 15.5M16.5 7.5L20 15.5'),
    path('M2.5 15.5L6 15.5M18 15.5L21.5 15.5'),
    path('M8 21.5L16 21.5'),
  ],
  'drop-tower': (p) => [
    rect(8, 2.5, 8, 3.5, R(1, p, 1.75)),
    path('M10.5 6L10.5 21.5M13.5 6L13.5 21.5'),
    rect(5, 10, 14, 4.5, R(2, p, 2.25)),
    path('M7 21.5L17 21.5'),
    path('M7.5 14.5L7.5 17.5M16.5 14.5L16.5 17.5'),
  ],
  'pirate-ship-ride': (p) => [
    path('M4.5 21.5L12 5.5L19.5 21.5'),
    path('M12 5.5L12 11'),
    path('M3 11C4.5 16 7.5 18 12 18S19.5 16 21 11L18 13.5L6 13.5Z'),
    round(12, 4, 1.5, p),
  ],
  'carnival-booth': (p) => [
    poly(
      [
        [12, 4.5],
        [21, 9.5],
        [3, 9.5],
      ],
      [1, 1, 1],
      p,
    ),
    path('M12 4.64L12 2.5L15 2.5'),
    path('M3 9.5A2.25 2.25 0 0 0 7.5 9.5A2.25 2.25 0 0 0 12 9.5A2.25 2.25 0 0 0 16.5 9.5A2.25 2.25 0 0 0 21 9.5'),
    path('M5.25 11.75L5.25 16M18.75 11.75L18.75 16'),
    rect(3, 16, 18, 5.5, R(1, p, 2.75)),
  ],
  'duck-shooting-gallery': (p) => [
    path(
      'M4 7.5C6 9 7.5 9.5 9.5 9.5L10.5 9.5C10 5.5 11.5 2.5 14.5 2.5C17 2.5 18.3 4.3 18.3 6.3L20.5 7.5L18.1 9C18.7 13 16.1 16 11.7 16L10.7 16C6.5 16 4 12.5 4 7.5Z',
    ),
    round(11.5, 12.5, 1.5, p),
    dot(15, 6),
    path('M11 16L11 18.5'),
    path('M2.5 20Q4.9 17.5 7.25 20T12 20T16.75 20T21.5 20'),
  ],
  'high-striker': (p) => [
    path('M6 6.5A3.5 3.5 0 0 1 13 6.5Z'),
    path('M8 6.5L8 18.5M11 6.5L11 18.5'),
    rect(8, 11.5, 3, 2, R(0.5, p, 1)),
    poly(
      [
        [4, 18.5],
        [15, 18.5],
        [16.5, 21],
        [2.5, 21],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M14.5 16.5L18.44 7.64'),
    poly(
      [
        [17.38, 3.34],
        [21.04, 4.96],
        [19.62, 8.16],
        [15.96, 6.54],
      ],
      [1, 1, 1, 1],
      p,
    ),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'tin-robot': P(6, ['rattle'], rattle(ALL, [12.25, 21.5], 0.8)),
  'bouncy-castle': P(5, ['bounce'], lift(ALL, [12, 20], 1)),
  'bumper-car': P(4, ['rattle'], rattle(ALL, [12, 20.5], 0.9)),
  'teacup-ride': P(5, ['swing'], swing([0, 1, 2, 3], [11, 16], 6)),
  'swing-ride': P(
    5,
    ['swing'],
    on([2, 3], [12, 7.5], pulse(1, { t: 0, w: 0.5, s: 0.1 })),
    on(0, [12, 7.5], wave(1, { n: 2, r: 4 })),
  ),
  'drop-tower': P(5, ['press'], press([2, 4], [12, 13.75], 2)),
  'pirate-ship-ride': P(4, ['swing'], swing([1, 2], [12, 4.2], 20)),
  'carnival-booth': P(5, ['pop'], pop(ALL, [12, 21.5], 0.08)),
  'duck-shooting-gallery': P(
    5,
    ['swing'],
    swing([0, 1, 2, 3], [11, 18.5], 10),
    on(4, [12, 20], pulse(1, { t: 0.2, w: 0.8, x: 1 })),
  ),
  'high-striker': P(6, ['rattle'], rattle(0, [9.5, 4.75], 0.8), swing([4, 5], [14.5, 16.5], -10)),
}
