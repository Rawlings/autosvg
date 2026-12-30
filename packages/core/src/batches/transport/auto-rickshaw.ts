// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'auto-rickshaw': 'transport',
  jeepney: 'transport',
  stagecoach: 'transport',
  chariot: 'transport',
  'penny-farthing': 'transport',
  'rearview-mirror': 'transport',
  'sun-visor': 'transport',
  'cup-holder': 'transport',
}

export const recipes: Record<string, Recipe> = {
  'auto-rickshaw': (p) => [
    path('M4 17v-7.5C4 6 7 3.5 12 3.5s8 2.5 8 6V17z'),
    poly(
      [
        [7, 7.5],
        [17, 7.5],
        [17, 12],
        [7, 12],
      ],
      [1, 1, 1, 1],
      p,
    ),
    rect(10, 17, 4, 4.5, R(1.5, p, 2)),
    path('M5.5 17v3M18.5 17v3'),
    dot(12, 14.5),
  ],
  jeepney: (p) => [
    pline(
      [
        [4, 18],
        [2.5, 18],
        [2.5, 6.5],
        [14.5, 6.5],
        [16, 11.5],
        [21.5, 11.5],
        [21.5, 18],
        [19.5, 18],
      ],
      [0, 1, 1, 1, 1, 1, 1, 0],
      p,
    ),
    round(6, 18, 2, p),
    round(17.5, 18, 2, p),
    path('M8 18L15.5 18'),
    path('M5.5 9.5L5.5 12.5M8.5 9.5L8.5 12.5M11.5 9.5L11.5 12.5'),
    path('M4 4L13 4'),
  ],
  stagecoach: (p) => [
    path('M6 6L18 6C19 9 19 12 16.5 14.5L7.5 14.5C5 12 5 9 6 6Z'),
    path('M5.91 6L18.09 6'),
    path('M7 3.5L17 3.5'),
    rect(9.5, 8.5, 5, 3, R(0.5, p, 1.5)),
    round(6.5, 18, 3, p),
    round(17.5, 18, 3, p),
  ],
  chariot: (p) => [
    round(9.5, 16.5, 4.5, p),
    path('M9.5 12v9M5 16.5h9'),
    path('M3 12V8.5c5 0 8.5-1.5 11-5 2.5 2.5 3 6 2 8.5z'),
    path('M14 16.5L21.5 13.5'),
  ],
  'penny-farthing': (p) => [
    round(9, 14, 6, p),
    round(19.5, 18, 2, p),
    path('M9 14L9 4'),
    path('M6.5 4L11.5 4'),
    path('M9 6C15.5 6 19.5 10 19.5 16'),
  ],
  'rearview-mirror': (p) => [
    rect(2.5, 10, 19, 8, R(4, p, 4)),
    path('M12 10L12 5'),
    path('M8.5 5L15.5 5'),
    path('M6.5 13.5L8.5 12.5M10 15.5L13 13.5'),
  ],
  'sun-visor': (p) => [
    path('M3 6L21 6M5 6L5 8'),
    poly(
      [
        [4, 8.5],
        [20, 8.5],
        [18.5, 17.5],
        [5.5, 17.5],
      ],
      [2.5, 2.5, 2.5, 2.5],
      p,
    ),
    rect(9, 11, 6, 3.5, R(1, p, 1.75)),
  ],
  'cup-holder': (p) => [
    rect(2.5, 13, 19, 7, R(2, p, 3.5)),
    path('M7 13l-1-9h7l-1 9'),
    path('M6.3 7L12.7 7'),
    round(17, 16.5, 1.5, p),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'auto-rickshaw': P(5, ['putter'], rattle(ALL, [12, 21.5], 0.8)),
  jeepney: P(6, ['rumble'], rattle(ALL, [12, 20], 0.8)),
  stagecoach: P(6, ['roll'], rattle(ALL, [12, 21], 0.8)),
  chariot: P(4, ['roll'], rattle(ALL, [12.25, 21], 0.8)),
  'penny-farthing': P(5, ['roll'], rattle(ALL, [12.25, 20], 0.8)),
  'rearview-mirror': P(4, ['swing'], swing(0, [12, 6], 4)),
  'sun-visor': P(3, ['hinge'], swing([1, 2], [12, 8.5], 5)),
  'cup-holder': P(4, ['place'], lift([1, 2], [9.5, 13], 1)),
}
