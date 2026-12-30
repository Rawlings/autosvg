// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, on, P, type PoseSpec, press, ramp, stagger, swing, withStates } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'platform-clock': 'transport',
  'station-platform': 'transport',
  'platform-bench': 'transport',
  'ticket-machine': 'transport',
  'ticket-gate': 'transport',
  turnstile: 'transport',
  'conductor-cap': 'transport',
}

export const recipes: Record<string, Recipe> = {
  'platform-clock': (p) => [
    round(12, 9, 6.5, p),
    pline(
      [
        [12, 5.5],
        [12, 9],
        [14.5, 10.5],
      ],
      [0, 1, 0],
      p,
    ),
    path('M12 15.5L12 21.5'),
    path('M8 21.5L16 21.5'),
  ],
  'station-platform': (p) => [
    poly(
      [
        [2.5, 7],
        [5.5, 3.5],
        [18.5, 3.5],
        [21.5, 7],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M6 7L6 16.5'),
    path('M18 7L18 16.5'),
    path('M12 7L12 9'),
    round(12, 11.5, 2.5, p),
    rect(2.5, 16.5, 19, 3, R(0.5, p, 1.5)),
    path('M5 19.5L5 21.5'),
    path('M19 19.5L19 21.5'),
  ],
  'platform-bench': (p) => [
    rect(3, 5, 18, 5, R(1.5, p, 2.5)),
    rect(2.5, 12.5, 19, 3, R(1, p, 1.5)),
    path('M6 10L6 12.5'),
    path('M18 10L18 12.5'),
    path('M5 15.5L5 20'),
    path('M19 15.5L19 20'),
  ],
  'ticket-machine': (p) => [
    rect(5, 2.5, 14, 19, R(2, p, 7)),
    rect(8, 5.5, 8, 6, R(1, p, 3)),
    path('M8 14.5L16 14.5'),
    rect(9, 17.5, 6, 4, R(0.5, p, 2)),
  ],
  'ticket-gate': (p) => [
    rect(2.5, 3.5, 4, 17, R(1.5, p, 2)),
    rect(17.5, 3.5, 4, 17, R(1.5, p, 2)),
    poly(
      [
        [6.5, 9],
        [11, 11],
        [11, 14],
        [6.5, 14],
      ],
      [1, 1, 1, 1],
      p,
    ),
    poly(
      [
        [17.5, 9],
        [13, 11],
        [13, 14],
        [17.5, 14],
      ],
      [1, 1, 1, 1],
      p,
    ),
  ],
  turnstile: (p) => [
    rect(15, 4, 6, 17.5, R(2, p, 3)),
    round(12.5, 10.5, 2.5, p),
    path('M10 10.5L3.5 10.5'),
    path('M11.14 12.6L7 19'),
    path('M11.14 8.4L7 3'),
  ],
  'conductor-cap': (p) => [
    path('M4.65 13.15L3 8.5C6 3.5 18 3.5 21 8.5L19.35 13.15'),
    rect(4.5, 13, 15, 3.5, R(0.5, p, 1.75)),
    path('M6 16.5C6 21 18 21 18 16.5'),
    round(12, 9, 2, p),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'platform-clock': P(4, ['swing'], swing(1, [12, 9], 30)),
  'station-platform': P(8, ['swing'], swing([3, 4], [12, 7], 10)),
  'platform-bench': P(6, ['press'], press([0, 2, 3], [12, 12.5], 0.8)),
  'ticket-machine': P(4, ['lift'], lift(3, [12, 17.5], -1)),
  'ticket-gate': withStates(
    P(
      4,
      ['press', 'open'],
      ...stagger([2, 3], { x: 0, y: -1.5 }),
      on(2, ramp(2, { x: -1, y: 6 })),
      on(2, ramp(2, { a: -1 })),
      on(3, ramp(2, { a: -1 })),
    ),
    ['open'],
  ),
  turnstile: P(5, ['swing'], swing([1, 2, 3, 4], [12.5, 10.5], 40)),
  'conductor-cap': P(4, ['lift'], lift(ALL, [12, 19.88], 1)),
}
