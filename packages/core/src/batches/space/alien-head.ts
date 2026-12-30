// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, flicker, lift, P, type PoseSpec, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'alien-head': 'space',
  'golden-record': 'space',
  'space-debris': 'space',
  'payload-bay': 'space',
  'centrifuge-trainer': 'space',
  'flight-simulator': 'space',
  'space-elevator': 'space',
  'rocket-stage-separation': 'space',
  'launch-pad': 'space',
  'flame-trench': 'space',
}

export const recipes: Record<string, Recipe> = {
  'alien-head': () => [
    path('M12 21.5C8.5 21.5 3.5 14.5 3.5 10C3.5 5.5 7 2.5 12 2.5S20.5 5.5 20.5 10C20.5 14.5 15.5 21.5 12 21.5Z'),
    path('M7 9.5C9 9.5 10.5 11 10.5 13C8.5 13 7 11.5 7 9.5Z'),
    path('M17 9.5C15 9.5 13.5 11 13.5 13C15.5 13 17 11.5 17 9.5Z'),
    path('M10.5 17.5L13.5 17.5'),
  ],
  'golden-record': (p) => [
    round(10.5, 13.5, 8, p),
    round(10.5, 13.5, 2.5, p),
    path(
      'M18.5 2.5C18.9 4.5 19.5 5.1 21.5 5.5C19.5 5.9 18.9 6.5 18.5 8.5C18.1 6.5 17.5 5.9 15.5 5.5C17.5 5.1 18.1 4.5 18.5 2.5Z',
    ),
    dot(10.5, 13.5),
  ],
  'space-debris': (p) => [
    poly(
      [
        [3.5, 5.5],
        [9, 3.5],
        [11.5, 9.5],
        [6, 11.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
    poly(
      [
        [15, 3],
        [20.5, 7.5],
        [14.5, 9],
      ],
      [1, 1, 1],
      p,
    ),
    poly(
      [
        [13, 13.5],
        [19.5, 12.5],
        [21, 18.5],
        [16, 20.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
    round(6.5, 17.5, 2.5, p),
    path('M6.25 8.5L10.25 6.5'),
  ],
  'payload-bay': (p) => [
    pline(
      [
        [4, 12],
        [4, 19.5],
        [20, 19.5],
        [20, 12],
      ],
      [0, 2.5, 2.5, 0],
      p,
    ),
    path('M4 12L2.5 6.5'),
    path('M20 12L21.5 6.5'),
    rect(10, 5, 4, 7, R(1, p, 2)),
    path('M6.5 8.5L10 8.5'),
    path('M14 8.5L17.5 8.5'),
  ],
  'centrifuge-trainer': (p) => [
    rect(13.5, 9, 8, 6, R(3, p, 3)),
    path('M4 12L13.5 12'),
    rect(2.5, 9.5, 3, 5, R(1, p, 1.5)),
    poly(
      [
        [6.5, 21],
        [12.5, 21],
        [11, 12],
        [8, 12],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M7 5.5C11 2.5 15.5 2.5 19 5.5'),
    path('M19 2.5L19 5.5L16 5.5'),
  ],
  'flight-simulator': () => [
    path('M3 13L3 9C3 5.5 5.5 3 9.5 3L16 3L21 8L21 13Z'),
    path('M13 3L13 8L21 8'),
    path('M7 13L4.5 20.5'),
    path('M7 13L11 20.5'),
    path('M17 13L13 20.5'),
    path('M17 13L19.5 20.5'),
  ],
  'space-elevator': (p) => [
    path('M2.5 21.5C4.5 18 8 16.5 12 16.5S19.5 18 21.5 21.5'),
    path('M12 16.5L12 14.5'),
    rect(9.5, 9.5, 5, 5, R(1.5, p, 2.5)),
    path('M12 9.5L12 7.5'),
    round(12, 5, 2.5, p),
    path('M3.5 5L9.5 5'),
    path('M14.5 5L20.5 5'),
  ],
  'rocket-stage-separation': (p) => [
    path('M9 10.5L9 6.5C9 4.5 10.5 3.5 12 2.5C13.5 3.5 15 4.5 15 6.5L15 10.5Z'),
    rect(9, 15, 6, 6.5, R(1, p, 3)),
    path('M9 17.5L6 21.5'),
    path('M15 17.5L18 21.5'),
    path('M6.5 11.5L4 13'),
    path('M17.5 11.5L20 13'),
  ],
  'launch-pad': () => [
    path('M13 17.5L13 8C13 5.5 14.5 3.5 15.5 2.5C16.5 3.5 18 5.5 18 8L18 17.5Z'),
    path('M4 4L4 20.5'),
    path('M8 4L8 20.5'),
    path('M4 8L8 12L4 16'),
    path('M8 8L13 8'),
    path('M2.5 20.5L21.5 20.5'),
  ],
  'flame-trench': (p) => [
    path('M9.5 9L9.5 6C9.5 4.2 10.5 3.2 12 2.5C13.5 3.2 14.5 4.2 14.5 6L14.5 9Z'),
    pline(
      [
        [2.5, 11.5],
        [6, 11.5],
        [6, 21],
        [18, 21],
        [18, 11.5],
        [21.5, 11.5],
      ],
      [0, 1, 1, 1, 1, 0],
      p,
    ),
    path('M9.8 11.5L9.3 16L10.8 15L12 18L13.2 15L14.7 16L14.2 11.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'alien-head': P(4, ['swing'], swing(ALL, [12, 21.5], 6)),
  'golden-record': P(4, ['swing'], swing([0, 1, 3], [10.5, 13.5], 14)),
  'space-debris': P(5, ['rattle'], rattle(ALL, [12.32, 11.99], 0.8)),
  'payload-bay': P(6, ['lift'], lift([3, 4, 5], [12, 8.5], 1.2)),
  'centrifuge-trainer': P(6, ['swing'], swing([0, 1, 2], [9.5, 12], 8)),
  'flight-simulator': P(6, ['rattle'], rattle([0, 1], [12, 8], 1)),
  'space-elevator': P(7, ['lift'], lift(2, [12, 12], 1.5)),
  'rocket-stage-separation': P(6, ['lift'], lift(0, [12, 6.5], 1.2)),
  'launch-pad': P(6, ['lift'], lift(0, [15.5, 10], 1.2)),
  'flame-trench': P(3, ['flicker'], flicker(2, [12, 11.5])),
}
