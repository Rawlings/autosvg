// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, on, P, type PoseSpec, pop, pulse, rattle, swing } from '../../poses/dsl.ts'
import { path, pline, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'safety-harness': 'safety',
  'lanyard-hook': 'safety',
  guardrail: 'safety',
  'safety-net': 'safety',
  'barrier-tape': 'safety',
  'knee-pad': 'safety',
  'ear-defender': 'safety',
}

export const recipes: Record<string, Recipe> = {
  'safety-harness': (p) => [
    pline(
      [
        [6, 3],
        [7, 8],
        [8.5, 13.5],
      ],
      [0, 2, 0],
      p,
    ),
    pline(
      [
        [18, 3],
        [17, 8],
        [15.5, 13.5],
      ],
      [0, 2, 0],
      p,
    ),
    path('M7 8L17 8'),
    rect(5, 13.5, 14, 3, R(1.5, p, 1.5)),
    path('M7 16.5C4 17.5 4 21.5 7 21.5S11 19 12 16.5C13 19 14 21.5 17 21.5S20 17.5 17 16.5'),
  ],
  'lanyard-hook': (p) => [
    path(
      'M9.5 16C7 14 5.5 11.5 5.5 8.8C5.5 5.3 8.3 2.8 12 2.8S18.5 5.3 18.5 8.8C18.5 10 16.5 10.5 15 9.5C15 7.5 13.8 6.3 12 6.3S9 7.5 9 9C9 11.5 11.5 13.5 14.5 16Z',
    ),
    path('M15 9.5L11.71 13.6'),
    round(12, 18.5, 3, p),
  ],
  guardrail: (p) => [
    path('M2.5 4.5L21.5 4.5'),
    path('M2.5 10L21.5 10'),
    path('M4.5 4.5L4.5 16'),
    path('M12 4.5L12 16'),
    path('M19.5 4.5L19.5 16'),
    rect(2.5, 16, 19, 3.5, R(1, p, 1.75)),
  ],
  'safety-net': () => [
    path('M3 5L3 19'),
    path('M21 5L21 19'),
    path('M3 7L21 7C19 19 5 19 3 7Z'),
    path('M8.5 7L8.5 15.16M12 7L12 16M15.5 7L15.5 15.16'),
    path('M4.69 11.5C9 13.3 15 13.3 19.31 11.5'),
  ],
  'barrier-tape': () => [
    path('M3.5 4.5L3.5 20.5'),
    path('M20.5 4.5L20.5 20.5'),
    path('M3.5 7C8 9.5 16 9.5 20.5 7L20.5 12.5C16 15 8 15 3.5 12.5Z'),
    path('M8.03 14.03L10.5 8.8'),
    path('M14 14.3L16.43 8.44'),
  ],
  'knee-pad': (p) => [
    path('M7 4.5C10 3 14 3 17 4.5C18.5 9 18.5 15 17 19.5C14 21 10 21 7 19.5C5.5 15 5.5 9 7 4.5Z'),
    rect(9, 8, 6, 8, R(3, p, 3)),
    path('M2.5 7L6.35 7'),
    path('M17.65 7L21.5 7'),
    path('M2.5 17L6.35 17'),
    path('M17.65 17L21.5 17'),
  ],
  'ear-defender': () => [
    path('M5.54 11.14C4 6 7 3 12 3S20 6 18.46 11.14'),
    path('M9 11L6.5 11C4 11 3 13.5 3 16S4 21 6.5 21L9 21Z'),
    path('M15 11L17.5 11C20 11 21 13.5 21 16S20 21 17.5 21L15 21Z'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'safety-harness': P(5, ['swing'], swing(ALL, [12, 3], 4)),
  'lanyard-hook': P(3, ['swing'], swing(ALL, [12, 2.8], 8)),
  guardrail: P(6, ['rattle'], rattle(ALL, [12, 19.5], 0.8)),
  'safety-net': P(
    5,
    ['press'],
    on([2, 3, 4], [12, 7], pulse(1, { t: 0, w: 0.6, s: 0.1 }), pulse(1, { t: 0.5, w: 0.5, s: -0.06 })),
  ),
  'barrier-tape': P(5, ['rattle'], rattle([2, 3, 4], [12, 10.69], 0.8)),
  'knee-pad': P(6, ['pop'], pop(ALL, [12, 12], 0.1)),
  'ear-defender': P(
    3,
    ['press'],
    on(1, [3, 16], pulse(1, { t: 0, w: 0.6, x: 1 }), pulse(1, { t: 0.5, w: 0.5, x: 0.8 })),
    on(2, [21, 16], pulse(1, { t: 0, w: 0.6, x: -1 }), pulse(1, { t: 0.5, w: 0.5, x: -0.8 })),
  ),
}
