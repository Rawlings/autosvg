// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, on, P, type PoseSpec, pop, press, pulse, swing, wave } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'talking-stick': 'health',
  'puppet-hand': 'health',
  'play-therapy-blocks': 'health',
  'art-therapy-palette': 'health',
  'drum-circle-drum': 'health',
  'labyrinth-path': 'health',
  mandala: 'health',
  'stacked-zen-stones': 'health',
  'bamboo-fountain': 'health',
  'wind-chime': 'health',
}

export const recipes: Record<string, Recipe> = {
  'talking-stick': (p) => [
    poly(
      [
        [13.81, 3.07],
        [17.09, 5.37],
        [6.19, 20.93],
        [2.91, 18.63],
      ],
      [2, 2, 2, 2],
      p,
    ),
    path('M9.22 9.62L12.5 11.92M10.94 7.16L14.22 9.46'),
    path('M15.94 7C17.24 7.3 18 8.2 18 9.5'),
    path('M18 9.5C20.7 12 20.7 15.5 18 18C15.3 15.5 15.3 12 18 9.5Z'),
    path('M18 12.5L18 20.5'),
  ],
  'puppet-hand': () => [
    path(
      'M8 21L8 14L4.5 12.5C2.9 11.7 3.7 9.3 5.5 9.8L7.2 10.3C6.4 9.4 6 8.5 6 7.5C6 5 8.7 3 12 3S18 5 18 7.5C18 8.5 17.6 9.4 16.8 10.3L18.5 9.8C20.3 9.3 21.1 11.7 19.5 12.5L16 14L16 21Z',
    ),
    dot(10, 7.5),
    dot(14, 7.5),
    path('M9.5 11c1.5 1.2 3.5 1.2 5 0'),
    path('M8 18L16 18'),
  ],
  'play-therapy-blocks': (p) => [
    rect(8, 3.5, 8, 8.5, R(1.5, p, 4)),
    rect(3.5, 12, 8.5, 8.5, R(1.5, p, 4.25)),
    rect(12, 12, 8.5, 8.5, R(1.5, p, 4.25)),
    path('M10.2 10l1.8-4.5 1.8 4.5M10.8 8.5h2.4'),
    round(8, 16.5, 2, p),
    poly(
      [
        [16.25, 14.5],
        [18.3, 18],
        [14.2, 18],
      ],
      [0.5, 0.5, 0.5],
      p,
    ),
  ],
  'art-therapy-palette': () => [
    path(
      'M12 3C7 3 3 7 3 12S7 21 12 21C13.5 21 14.3 20.2 14.3 19C14.3 17.6 13.3 17.3 13.3 16.1C13.3 15.1 14.1 14.4 15.3 14.4L18 14.4C19.8 14.4 21 13.2 21 11C21 6.5 17 3 12 3Z',
    ),
    dot(7.5, 10),
    dot(11, 7),
    dot(15.5, 8),
    path('M9.5 18S6 16.1 6 13.5A1.9 1.9 0 0 1 9.5 12.5A1.9 1.9 0 0 1 13 13.5C13 16.1 9.5 18 9.5 18Z'),
  ],
  'drum-circle-drum': () => [
    path('M5 5.5C5 4.1 8.1 3 12 3S19 4.1 19 5.5S15.9 8 12 8S5 6.9 5 5.5Z'),
    path('M5 5.5C5 10 6.5 13 10 14.5C10.5 16.5 9.5 19 8 21L16 21C14.5 19 13.5 16.5 14 14.5C17.5 13 19 10 19 5.5'),
    path('M5.56 9.64L8.8 13.5L12 8L15.2 13.5L18.44 9.64'),
  ],
  'labyrinth-path': () => [
    path('M13.8 21.3A9.5 9.5 0 1 0 10.2 21.3'),
    path('M10.2 6.3A6 6 0 1 0 13.8 6.3'),
    path('M13.2 14.2A2.5 2.5 0 1 0 10.8 14.2'),
    path('M10.2 21.3L10.2 17.7'),
    path('M13.8 6.3L13.8 2.7'),
  ],
  mandala: (p) => [
    round(12, 12, 9.5, p),
    path(
      'M12 2.5C14 4.5 14 7 12 9C10 7 10 4.5 12 2.5ZM21.5 12C19.5 14 17 14 15 12C17 10 19.5 10 21.5 12ZM12 21.5C10 19.5 10 17 12 15C14 17 14 19.5 12 21.5ZM2.5 12C4.5 10 7 10 9 12C7 14 4.5 14 2.5 12Z',
    ),
    round(12, 12, 3, p),
    path('M7.2 7.2L9 9M16.8 7.2L15 9M7.2 16.8L9 15M16.8 16.8L15 15'),
  ],
  'stacked-zen-stones': () => [
    path('M3.5 18C3.5 16.3 7.3 15 12 15S20.5 16.3 20.5 18S16.7 21 12 21S3.5 19.7 3.5 18Z'),
    path('M6 12C6 10.3 8.7 9 12 9S18 10.3 18 12S15.3 15 12 15S6 13.7 6 12Z'),
    path('M8.5 6C8.5 4.3 10.1 3 12 3S15.5 4.3 15.5 6S13.9 9 12 9S8.5 7.7 8.5 6Z'),
  ],
  'bamboo-fountain': (p) => [
    rect(3.5, 3, 4, 18, R(1.5, p, 2)),
    poly(
      [
        [7.5, 6],
        [18, 8],
        [15.5, 11],
        [7.5, 9.5],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M17 13L17 14.5'),
    path('M10 17.5L21 17.5C21 19.5 18.5 21 15.5 21S10 19.5 10 17.5Z'),
    path('M3.5 14L7.5 14'),
  ],
  'wind-chime': (p) => [
    path('M12 2.5L5 7L19 7Z'),
    rect(5, 10, 3, 8, R(1.5, p, 1.5)),
    rect(10.5, 10, 3, 11, R(1.5, p, 1.5)),
    rect(16, 10, 3, 6, R(1.5, p, 1.5)),
    path('M6.5 7L6.5 10M12 7L12 10M17.5 7L17.5 10'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'talking-stick': P(5, ['sway'], swing([2, 3, 4], [15.94, 7], 8)),
  'puppet-hand': P(5, ['wiggle'], swing(ALL, [12, 21], 8)),
  'play-therapy-blocks': P(6, ['topple'], swing([0, 3], [12, 12], 6)),
  'art-therapy-palette': P(5, ['dab'], pop(4, [9.5, 14.81], 0.15), on(0, [12, 12], pulse(1, { t: 0.3, w: 0.7, r: 8 }))),
  'drum-circle-drum': P(
    3,
    ['beat'],
    press(0, [12, 8], 1),
    on([1, 2], [12, 21], pulse(1, { t: 0.2, w: 0.8, v: -0.04 })),
  ),
  'labyrinth-path': P(5, ['turn'], swing(ALL, [12, 11.89], 25)),
  mandala: P(4, ['spin'], swing(ALL, [12, 12], 45)),
  'stacked-zen-stones': P(3, ['balance'], swing(2, [12, 9], 10), on(1, [12, 15], wave(1, { n: 2, r: 3 }))),
  'bamboo-fountain': P(5, ['drip'], lift(2, [17, 13.75], 1.5), swing(1, [7.5, 8], 8)),
  'wind-chime': P(5, ['sway'], swing(1, [6.5, 7], 8), swing(2, [12, 7], -6), swing(3, [17.5, 7], 9)),
}
