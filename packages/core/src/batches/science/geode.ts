// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, pop, press, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  geode: 'science',
  'sieve-stack': 'science',
  gravimeter: 'science',
  'sluice-box': 'science',
  canyon: 'science',
  'natural-arch': 'science',
  'magma-chamber': 'science',
  'volcanic-bomb': 'science',
  'conglomerate-rock': 'science',
}

export const recipes: Record<string, Recipe> = {
  geode: () => [
    path('M8 3.5L15 3.5L21 10L18.5 18L11.5 21L4.5 16.5L3 9.5Z'),
    path('M8 9L10.5 10L12 7.5L13.5 10L16.5 9.5L15 12.5L16 15.5L13 14.5L11.5 17L10 14.5L7.5 15L9 12Z'),
  ],
  'sieve-stack': (p) => [
    rect(4, 4, 16, 6, R(1.5, p, 3)),
    rect(4, 10, 16, 6, R(1.5, p, 3)),
    pline(
      [
        [6, 16],
        [6, 20.5],
        [18, 20.5],
        [18, 16],
      ],
      [0, 1, 1, 0],
      p,
    ),
    dot(8.5, 7),
    dot(12, 7),
    dot(15.5, 7),
    dot(10, 13),
    dot(14, 13),
  ],
  gravimeter: (p) => [
    rect(5, 7, 14, 12, R(2.5, p, 6)),
    round(12, 13, 3.5, p),
    path('M12 13L13.5 11'),
    pline(
      [
        [9, 7],
        [9, 3.5],
        [15, 3.5],
        [15, 7],
      ],
      [0, 2, 2, 0],
      p,
    ),
    path('M7 19L6 20.5'),
    path('M17 19L18 20.5'),
  ],
  'sluice-box': () => [
    path('M3 4L21 10L21 14.5L3 8.5Z'),
    path('M8 8.5L9.3 6.1'),
    path('M12.5 10L13.8 7.6'),
    path('M17 11.5L18.3 9.1'),
    path('M3 18.5C4.5 17 6 17 7.5 18.5S10.5 20 12 18.5S15 17 16.5 18.5S19.5 20 21 18.5'),
  ],
  canyon: () => [
    path('M2.5 4L8 4L9.5 10L7.5 12.5L10 20.5'),
    path('M21.5 4L16 4L14.5 10L16.5 12.5L14 20.5'),
    path('M10 20.5C11 19.5 13 21.5 14 20.5'),
    path('M2.5 9L5.5 9'),
    path('M18.5 9L21.5 9'),
  ],
  'natural-arch': (p) => [
    poly(
      [
        [2.5, 20.5],
        [4, 11],
        [7, 9],
        [8, 5],
        [13, 3.5],
        [18, 5.5],
        [19, 9.5],
        [21, 11],
        [21.5, 20.5],
        [16, 20.5],
        [15.5, 14],
        [13, 11.5],
        [10, 11.5],
        [8, 14],
        [8, 20.5],
      ],
      [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
      p,
    ),
  ],
  'magma-chamber': () => [
    path('M2.5 9L8 9L10.5 3.5L13.5 3.5L16 9L21.5 9'),
    path('M12 14C16 14 19 15.5 19 17.5S16 21 12 21S5 19.5 5 17.5S8 14 12 14Z'),
    path('M12 3.5L12 14'),
  ],
  'volcanic-bomb': () => [
    path('M3 19C7.5 15.5 8.5 11.5 10.5 8.5C12.5 5 17.5 4.5 20 7S21.5 14.5 18 16.5S9 16.5 3 19Z'),
    path('M13 10.5L15 12'),
    dot(17, 9),
    dot(14.5, 14.5),
  ],
  'conglomerate-rock': (p) => [
    path('M7 4L16 4L21 11L19 19L10 20.5L3 15L3 9Z'),
    round(9, 9, 2.5, p),
    round(15.5, 10, 2, p),
    round(10.5, 15.5, 2, p),
    round(15.5, 16, 1, p),
  ],
}

export const poses: Record<string, PoseSpec> = {
  geode: P(2, ['pop'], pop(1, [12, 12.25], 0.12)),
  'sieve-stack': P(8, ['rattle'], rattle(ALL, [12, 12.25], 1)),
  gravimeter: P(6, ['swing'], swing(2, [12, 13], 40)),
  'sluice-box': P(5, ['rattle'], rattle([0, 1, 2, 3], [12, 9.25], 1)),
  canyon: P(5, ['press'], press(ALL, [12, 20.79], 1)),
  'natural-arch': P(1, ['rattle'], rattle(0, [12.05, 20.5], 0.8)),
  'magma-chamber': P(3, ['press'], pop(1, [12, 17.5], 0.1)),
  'volcanic-bomb': P(4, ['rattle'], rattle(ALL, [12.19, 12.22], 1)),
  'conglomerate-rock': P(5, ['rattle'], rattle(ALL, [12, 20.5], 1)),
}
