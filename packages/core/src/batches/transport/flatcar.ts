// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, rattle } from '../../poses/dsl.ts'
import { path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  flatcar: 'transport',
  'tank-car': 'transport',
  'hopper-car': 'transport',
  'gondola-car': 'transport',
  caboose: 'transport',
  'passenger-coach': 'transport',
  'sleeper-car': 'transport',
  'dining-car': 'transport',
  'well-car': 'transport',
  'auto-rack-car': 'transport',
}

export const recipes: Record<string, Recipe> = {
  flatcar: (p) => [
    rect(3, 11, 18, 3, R(0.5, p, 1.5)),
    rect(6, 5, 7, 6, R(0.5, p, 3)),
    rect(15, 7, 4, 4, R(0.5, p, 2)),
    round(6.5, 16.5, 2.5, p),
    round(17.5, 16.5, 2.5, p),
  ],
  'tank-car': (p) => [
    rect(3, 6, 18, 9, R(4.5, p, 4.5)),
    path('M10 6L10 4L14 4L14 6'),
    path('M2.5 15L21.5 15'),
    round(6.5, 18, 2.5, p),
    round(17.5, 18, 2.5, p),
  ],
  'hopper-car': (p) => [
    poly(
      [
        [3, 4.5],
        [21, 4.5],
        [19, 11],
        [15.5, 14.5],
        [14, 11],
        [10, 11],
        [8.5, 14.5],
        [5, 11],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    round(5, 17.5, 2.5, p),
    round(19, 17.5, 2.5, p),
    path('M10 4.5L10 11'),
    path('M14 4.5L14 11'),
  ],
  'gondola-car': (p) => [
    poly(
      [
        [3, 5.5],
        [21, 5.5],
        [20, 12.5],
        [4, 12.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M8 5.5L8 12.5'),
    path('M12 5.5L12 12.5'),
    path('M16 5.5L16 12.5'),
    round(6.5, 16, 2.5, p),
    round(17.5, 16, 2.5, p),
  ],
  caboose: (p) => [
    rect(4.5, 8.5, 15, 7, R(1, p, 3.5)),
    rect(8.5, 4, 7, 4.5, R(1, p, 2.25)),
    path('M2.5 15.5L21.5 15.5'),
    rect(7, 10.5, 3, 2.5, R(0.5, p, 1.25)),
    rect(14, 10.5, 3, 2.5, R(0.5, p, 1.25)),
    round(7, 18, 2.5, p),
    round(17, 18, 2.5, p),
  ],
  'passenger-coach': (p) => [
    rect(2.5, 4.5, 19, 10, R(2.5, p, 5)),
    rect(5, 7, 3, 3.5, R(0.5, p, 1.5)),
    rect(10.5, 7, 3, 3.5, R(0.5, p, 1.5)),
    rect(16, 7, 3, 3.5, R(0.5, p, 1.5)),
    round(6.5, 17, 2.5, p),
    round(17.5, 17, 2.5, p),
  ],
  'sleeper-car': (p) => [
    rect(2.5, 4, 19, 12, R(2.5, p, 6)),
    path('M6 13L18.5 13'),
    path('M6 13L6 9L9.5 9L9.5 10.5L17 10.5C18 10.5 18.5 11 18.5 13'),
    round(6.5, 18.5, 2, p),
    round(17.5, 18.5, 2, p),
  ],
  'dining-car': (p) => [
    rect(2.5, 4, 19, 12, R(2.5, p, 6)),
    path('M7 6.5L7 8.5C7 11.2 11 11.2 11 8.5L11 6.5M9 6.5L9 13.5'),
    path('M16 13.5L16 6.5C14.5 7 14 8.5 14 10.5L16 10.5'),
    round(6.5, 18.5, 2, p),
    round(17.5, 18.5, 2, p),
  ],
  'well-car': (p) => [
    path('M2.5 12L3.5 12L3.5 15.5L20.5 15.5L20.5 12L21.5 12'),
    rect(6, 3.5, 12, 6, R(0.5, p, 3)),
    rect(6, 9.5, 12, 6, R(0.5, p, 3)),
    path('M10 3.5L10 15.5M14 3.5L14 15.5'),
    round(6, 18.5, 2.5, p),
    round(18, 18.5, 2.5, p),
  ],
  'auto-rack-car': (p) => [
    rect(2.5, 3.5, 19, 13, R(1, p, 6.5)),
    path('M2.5 10L21.5 10'),
    path('M7 8.5V7L9 5.5H13.5L15.5 7H17V8.5'),
    path('M7 15V13.5L9 12H13.5L15.5 13.5H17V15'),
    round(6.5, 19, 2, p),
    round(17.5, 19, 2, p),
  ],
}

export const poses: Record<string, PoseSpec> = {
  flatcar: P(5, ['rattle'], rattle(ALL, [12, 19], 0.8)),
  'tank-car': P(5, ['rattle'], rattle(ALL, [12, 20.5], 0.8)),
  'hopper-car': P(5, ['rattle'], rattle(ALL, [12, 20], 0.8)),
  'gondola-car': P(6, ['rattle'], rattle(ALL, [12, 18.5], 0.8)),
  caboose: P(7, ['rattle'], rattle(ALL, [12, 20.5], 0.8)),
  'passenger-coach': P(6, ['rattle'], rattle(ALL, [12, 19.5], 0.8)),
  'sleeper-car': P(5, ['rattle'], rattle(ALL, [12, 20.5], 0.8)),
  'dining-car': P(5, ['rattle'], rattle(ALL, [12, 20.5], 0.8)),
  'well-car': P(6, ['lift'], lift([1, 3], [12, 15.5], 1)),
  'auto-rack-car': P(6, ['rattle'], rattle(ALL, [12, 21], 0.8)),
}
