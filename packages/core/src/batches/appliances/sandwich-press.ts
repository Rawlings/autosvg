// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, on, P, type PoseSpec, press, pulse, rattle } from '../../poses/dsl.ts'
import { dot, path, pline, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'sandwich-press': 'appliances',
  'electric-grill': 'appliances',
  'peeling-machine': 'appliances',
  'pass-through-washer': 'appliances',
}

export const recipes: Record<string, Recipe> = {
  'sandwich-press': (p) => [
    rect(3, 7, 18, 4.5, R(2, p, 2.25)),
    pline(
      [
        [8, 7],
        [8, 3.5],
        [16, 3.5],
        [16, 7],
      ],
      [0, 1.5, 1.5, 0],
      p,
    ),
    path('M4 14.5C6 13 8 16 10 14.5C12 13 14 16 16 14.5C18 13 19 14.5 20 14.5'),
    rect(3, 17, 18, 4, R(1.5, p, 2)),
  ],
  'electric-grill': () => [
    path('M3 11H21C21 15 19 17 16 17H8C5 17 3 15 3 11z'),
    path('M7 17L6 21'),
    path('M17 17L18 21'),
    path('M8 7.5C6.8 6 9.2 4.5 8 3'),
    path('M12 7.5C10.8 6 13.2 4.5 12 3'),
    path('M16 7.5C14.8 6 17.2 4.5 16 3'),
    dot(12, 14),
  ],
  'peeling-machine': (p) => [
    rect(5, 7, 12, 11, R(2.5, p, 5.5)),
    path('M4 4.5L18 4.5'),
    path('M11 4.5L11 3'),
    path('M8.5 14C7.5 11.5 10.5 9.5 12.5 10C14.5 10.5 14.5 14 12.5 15C11 15.8 9.2 15.5 8.5 14z'),
    path('M17 12L21 15'),
    path('M7 18L6 21'),
    path('M15 18L16 21'),
  ],
  'pass-through-washer': (p) => [
    rect(4, 3, 16, 6, R(1.5, p, 3)),
    path('M6 9L6 21'),
    path('M18 9L18 21'),
    path('M2.5 17.5L21.5 17.5'),
    path('M9 17.5L9 13'),
    path('M12 17.5L12 13'),
    path('M15 17.5L15 13'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'sandwich-press': P(4, ['press'], press([0, 1], [12, 3.5], 1.5)),
  'electric-grill': P(7, ['lift'], lift([3, 4, 5], [12, 7.5], 1)),
  'peeling-machine': P(7, ['rattle'], rattle(ALL, [12.5, 21], 0.8)),
  'pass-through-washer': P(7, ['lift'], lift(0, [12, 3], -1), on([4, 5, 6], [12, 15.25], pulse(1, { y: 1 }))),
}
