// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, press, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'stand-up-pouch': 'industry',
  sachet: 'industry',
  'pillow-pack': 'industry',
  'squeeze-tube': 'industry',
  'bottle-cap': 'industry',
  'crown-cork': 'industry',
  'cork-stopper': 'industry',
  'pump-dispenser': 'industry',
  'trigger-sprayer': 'industry',
  jug: 'industry',
}

export const recipes: Record<string, Recipe> = {
  'stand-up-pouch': (p) => [
    path('M5 2.5L19 2.5L19 8C21 12.5 21.5 17 20.5 21.5L3.5 21.5C2.5 17 3 12.5 5 8Z'),
    path('M5 6L19 6'),
    path('M3.16 19.5C8 16.5 16 16.5 20.84 19.5'),
    round(12, 11.5, 2.5, p),
  ],
  sachet: (p) => [
    path('M5 3L7.3 4.5L9.7 3L12 4.5L14.3 3L16.7 4.5L19 3L19 21L16.7 19.5L14.3 21L12 19.5L9.7 21L7.3 19.5L5 21Z'),
    path('M5 7.5L19 7.5'),
    path('M5 16.5L19 16.5'),
    round(12, 12, 2, p),
  ],
  'pillow-pack': (p) => [
    path('M6 6.5C9 5 15 5 18 6.5L21.5 5.5L21.5 18.5L18 17.5C15 19 9 19 6 17.5L2.5 18.5L2.5 5.5Z'),
    path('M6 6.5L6 17.5'),
    path('M18 6.5L18 17.5'),
    round(12, 12, 2.5, p),
  ],
  'squeeze-tube': (p) => [
    poly(
      [
        [2.5, 14.5],
        [9.5, 21.5],
        [17.5, 11],
        [13, 6.5],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M4.9 12.67L11.33 19.1'),
    poly(
      [
        [17.34, 2.94],
        [20.53, 6.12],
        [16.99, 9.66],
        [13.81, 6.48],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M13.5 18.5C15.5 20.5 17.5 19.5 17.5 18S19.5 16 21.5 17'),
  ],
  'bottle-cap': (p) => [
    rect(4.5, 5, 15, 11.5, R(2.5, p, 5.75)),
    rect(3, 16.5, 18, 3.5, R(1.5, p, 1.75)),
    path('M8.5 8.5L8.5 13'),
    path('M12 8.5L12 13'),
    path('M15.5 8.5L15.5 13'),
  ],
  'crown-cork': () => [
    path('M5 9C5 3.5 19 3.5 19 9S5 14.5 5 9Z'),
    path('M5 9L2.5 15.5L5.5 15L7.5 18L10 16.5L12 19L14 16.5L16.5 18L18.5 15L21.5 15.5L19 9'),
    path('M8.46 12.62L7.5 18'),
    path('M12 13.2L12 19'),
    path('M15.54 12.62L16.5 18'),
  ],
  'cork-stopper': () => [
    path('M7 10.5C3.5 10.5 3.5 3 12 3S20.5 10.5 17 10.5L16 13C16 16 17.5 18 17.5 21L6.5 21C6.5 18 8 16 8 13Z'),
    path('M7 10.5L17 10.5'),
    dot(10, 15.5),
    dot(13.5, 18),
  ],
  'pump-dispenser': (p) => [
    rect(6, 11, 12, 10.5, R(3, p, 5.25)),
    rect(9, 8, 6, 3, R(0.5, p, 1.5)),
    path('M12 8L12 3.5'),
    pline(
      [
        [7, 3.5],
        [14, 3.5],
        [14, 5.5],
      ],
      [0, 0.5, 0],
      p,
    ),
    path('M9.5 16L14.5 16'),
  ],
  'trigger-sprayer': (p) => [
    poly(
      [
        [4.5, 5],
        [7.5, 3],
        [17.5, 3],
        [19.5, 5.5],
        [19.5, 9],
        [9.5, 9],
        [9.5, 7],
        [4.5, 7],
      ],
      [1, 1, 1, 1, 1, 1, 1, 1],
      p,
    ),
    path('M11 9C11 12.5 10 15 7.5 16'),
    rect(13, 12, 7, 3.5, R(1, p, 1.75)),
    path('M16.5 9L16.5 12'),
    path('M16.5 15.5L16.5 21.5'),
  ],
  jug: (p) => [
    path(
      'M5 10.5C5 9 5.5 8.5 6.5 7.5L8 6L14 6L18 8.5C19 9.1 19 10 19 11L19 19C19 20.5 18 21.5 16.5 21.5L7.5 21.5C6 21.5 5 20.5 5 19Z',
    ),
    rect(8.5, 2.5, 5, 3.5, R(0.8, p, 1.75)),
    rect(13, 10.5, 3, 6, R(1.5, p, 1.5)),
    path('M5 17L19 17'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'stand-up-pouch': P(4, ['squeeze'], press(ALL, [12, 21.5], 1)),
  sachet: P(4, ['tear'], swing(ALL, [12, 12], 6)),
  'pillow-pack': P(4, ['wiggle'], rattle(ALL, [12, 12], 1)),
  'squeeze-tube': P(4, ['squeeze'], pop([0, 1], [10.15, 13.85], 0.1)),
  'bottle-cap': P(5, ['twist'], lift([0, 2, 3, 4], [12, 5], 1.2)),
  'crown-cork': P(5, ['pop'], lift(ALL, [12, 11.94], 1.5)),
  'cork-stopper': P(4, ['pop'], lift(ALL, [12, 12], 1.5)),
  'pump-dispenser': P(5, ['pump'], press([2, 3], [10.5, 3.5], 1.2)),
  'trigger-sprayer': P(5, ['spray'], swing(1, [11, 9], -12)),
  jug: P(4, ['pour'], swing(ALL, [19, 21.5], 10)),
}
