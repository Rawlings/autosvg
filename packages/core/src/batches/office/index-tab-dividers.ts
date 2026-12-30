// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, press, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, pline, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'index-tab-dividers': 'office',
  'planner-book': 'office',
  'tear-off-calendar': 'office',
  'ink-pad': 'office',
  'number-stamp': 'office',
  embosser: 'office',
  'guillotine-trimmer': 'office',
  'shredder-bin': 'office',
  'coffee-capsule': 'office',
  'kitchenette-microwave': 'office',
}

export const recipes: Record<string, Recipe> = {
  'index-tab-dividers': (p) => [
    rect(3, 3, 14.5, 18, R(2, p, 7.25)),
    pline(
      [
        [17.29, 4],
        [21, 4],
        [21, 7.5],
        [17.5, 7.5],
      ],
      [0, 1, 1, 0],
      p,
    ),
    pline(
      [
        [17.5, 10.25],
        [21, 10.25],
        [21, 13.75],
        [17.5, 13.75],
      ],
      [0, 1, 1, 0],
      p,
    ),
    pline(
      [
        [17.5, 16.5],
        [21, 16.5],
        [21, 20],
        [17.29, 20],
      ],
      [0, 1, 1, 0],
      p,
    ),
    path('M7 8L13 8'),
    path('M7 12L13 12'),
  ],
  'planner-book': (p) => [
    rect(5.5, 2.5, 15, 19, R(2.5, p, 7.5)),
    path('M9.5 2.5L9.5 21.5'),
    path('M17 2.5L17 21.5'),
    path('M13 2.5L13 9.5L14.5 8'),
    path('M3.5 7L7 7'),
    path('M3.5 17L7 17'),
  ],
  'tear-off-calendar': () => [
    path('M4 5L20 5L20 16L15 21.5L4 21.5Z'),
    path('M20 16L16 16A1 1 0 0 0 15 17L15 21.5'),
    path('M8 2.5L8 6.5'),
    path('M16 2.5L16 6.5'),
    path('M4 10L20 10'),
  ],
  'ink-pad': (p) => [
    rect(2.5, 12.5, 19, 8, R(2, p, 4)),
    rect(5.5, 15, 13, 3, R(1, p, 1.5)),
    path('M6 12.5L4 4L20 4L18 12.5'),
  ],
  'number-stamp': (p) => [
    rect(7, 2.5, 10, 4.5, R(2, p, 2.25)),
    path('M10 7L10 11'),
    path('M14 7L14 11'),
    rect(5, 11, 14, 6, R(1.5, p, 3)),
    path('M7.5 21.5L16.5 21.5'),
    path('M10.5 13L12 12.5L12 15.5'),
  ],
  embosser: (p) => [
    path('M3 6.5C9 2 16 3.5 20.5 9.5L18.5 11.5C14 8 9 8.5 5 11Z'),
    rect(3, 17.5, 18, 3.5, R(1.5, p, 1.75)),
    round(6, 10.5, 1.5, p),
    path('M6 12L6 17.5'),
    path('M14 17.5L14 14.5L19 14.5L19 17.5'),
    path('M16.5 10.15L16.5 14.5'),
  ],
  'guillotine-trimmer': (p) => [
    rect(2.5, 16, 19, 4.5, R(1.5, p, 2.25)),
    path('M5 16C8 10 12 7 17 5.5L19 8.5Z'),
    path('M18 7L21.5 4.5'),
    round(5, 16, 1, p),
  ],
  'shredder-bin': (p) => [
    rect(3, 8.5, 18, 4, R(1.5, p, 2)),
    path('M5 12.5L6 21.5L18 21.5L19 12.5'),
    pline(
      [
        [6.5, 8.5],
        [6.5, 2.5],
        [14, 2.5],
        [17.5, 6],
        [17.5, 8.5],
      ],
      [0, 1, 1, 1, 0],
      p,
    ),
    path('M9 5.5L13 5.5'),
    path('M9 15L10 17L9 19.5M12.5 15L13.5 17L12.5 19.5M16 15L15.5 17'),
  ],
  'coffee-capsule': (p) => [
    rect(3, 4, 18, 3.5, R(1.5, p, 1.75)),
    path('M5 7.5L6.8 17.5C7.2 21.5 16.8 21.5 17.2 17.5L19 7.5'),
    path('M9.5 16C7.5 14 9.5 10.5 14.5 11C15 16 11.5 18 9.5 16Z'),
    path('M9.5 16C12.5 15.5 11.5 12 14.5 11'),
  ],
  'kitchenette-microwave': (p) => [
    rect(2.5, 5, 19, 14, R(2.5, p, 7)),
    rect(5.5, 8, 9, 8, R(1, p, 4)),
    dot(18, 9),
    dot(18, 12),
    path('M17 15.5L19 15.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'index-tab-dividers': P(6, ['fan'], lift([1, 2, 3], [17.29, 12], 0.9)),
  'planner-book': P(6, ['open'], pop(ALL, [12, 12], 0.1)),
  'tear-off-calendar': P(5, ['tear'], lift(1, [15, 16], 1)),
  'ink-pad': P(3, ['press'], lift(2, [12, 12.5], -1)),
  'number-stamp': P(6, ['press'], press(ALL, [12, 21.5], 1)),
  embosser: P(6, ['press'], swing([0, 5], [6, 10.5], 5)),
  'guillotine-trimmer': P(4, ['chop'], swing([1, 2], [5, 16], 10)),
  'shredder-bin': P(5, ['shred'], lift([2, 3], [12, 2.5], 1.5)),
  'coffee-capsule': P(4, ['rattle'], rattle(ALL, [12, 4], 0.8)),
  'kitchenette-microwave': P(5, ['hum'], rattle(ALL, [12, 19], 0.8)),
}
