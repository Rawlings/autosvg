// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  narrowboat: 'transport',
  'pontoon-boat': 'transport',
  submersible: 'transport',
  'diving-bell': 'transport',
  'aircraft-carrier': 'transport',
  airboat: 'transport',
}

export const recipes: Record<string, Recipe> = {
  narrowboat: (p) => [
    path('M2.5 10.5L21.5 10.5L20 15L4.5 15Z'),
    rect(6, 5, 12, 5.5, R(1, p, 2.75)),
    round(9, 8, 1, p),
    round(13.5, 8, 1, p),
    path('M4 10.5L2.5 5'),
    path('M2.5 18C4.1 17.1 5.7 17.1 7.3 18S10.4 18.9 12 18S15.2 17.1 16.8 18S19.9 18.9 21.5 18'),
  ],
  'pontoon-boat': (p) => [
    rect(2.5, 16.5, 19, 4, R(2, p, 2)),
    path('M3 13L21 13'),
    path('M4.5 13L4.5 16.5'),
    path('M19.5 13L19.5 16.5'),
    path('M7.5 13L7.5 6M16.5 13L16.5 6'),
    path('M4.5 6C7.5 2.5 16.5 2.5 19.5 6Z'),
  ],
  submersible: (p) => [
    rect(3.5, 6.5, 17, 11.5, R(5.5, p, 5.75)),
    round(15, 12, 3, p),
    path('M8 6.5L8 3.5L13 3.5L13 6.5'),
    path('M3.5 12.5L8 12.5'),
    path('M9 18L9 20.5L13 20.5'),
  ],
  'diving-bell': (p) => [
    path('M5 18V12a7 7 0 0 1 14 0v6'),
    path('M3.5 18L20.5 18'),
    round(12, 12, 3, p),
    path('M12 5L12 2.5'),
    dot(9, 21),
    dot(14, 20.5),
  ],
  'aircraft-carrier': (p) => [
    path('M2.5 13L21 13'),
    path('M4 13L6.5 19L17.5 19L21 13'),
    path('M14 13V8h4v5'),
    path('M16 8L16 4'),
    poly(
      [
        [3, 10.5],
        [4, 7],
        [6, 9.5],
        [9.5, 9.5],
        [11.5, 10.5],
      ],
      [0.3, 0.3, 0.3, 0.3, 0.3],
      p,
    ),
  ],
  airboat: (p) => [
    round(8, 9, 5.5, p),
    path('M8 3.5L8 14.5M2.5 9L13.5 9'),
    path('M2.5 17L21.5 17C20.5 19.5 18.5 20.5 16.5 20.5L5 20.5C3.5 20.5 2.5 19 2.5 17Z'),
    path('M15 17V9h3v5h3v3'),
    path('M8 14.5L8 17'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  narrowboat: P(6, ['drift'], rattle([0, 1, 2, 3, 4], [12, 15], 0.8)),
  'pontoon-boat': P(6, ['drift'], lift(ALL, [12, 11.94], 0.8)),
  submersible: P(5, ['dive'], lift(ALL, [12, 12], 1)),
  'diving-bell': P(6, ['dive'], lift(ALL, [12, 2.5], 0.8)),
  'aircraft-carrier': P(5, ['cruise'], rattle(ALL, [11.75, 19], 0.8)),
  airboat: P(5, ['skim'], swing(1, [8, 9], 40)),
}
