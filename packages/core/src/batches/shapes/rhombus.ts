// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, flicker, lift, P, type PoseSpec, pop, press, rattle, stagger, swing } from '../../poses/dsl.ts'
import { path, pline, poly, type Recipe } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  rhombus: 'shapes',
  semicircle: 'shapes',
  'quarter-circle': 'shapes',
  'ring-torus': 'shapes',
  'lightning-shape': 'shapes',
  'cloud-shape': 'shapes',
  'speech-shape': 'shapes',
  'teardrop-shape': 'shapes',
  'cross-shape': 'shapes',
  'chevron-double': 'shapes',
}

export const recipes: Record<string, Recipe> = {
  rhombus: (p) => [
    poly(
      [
        [12, 2.8],
        [19.5, 12],
        [12, 21.2],
        [4.5, 12],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
  ],
  semicircle: () => [path('M2.5 16.5C2.5 11.25 6.75 7 12 7s9.5 4.25 9.5 9.5z')],
  'quarter-circle': () => [path('M3.5 3.5C12.9 3.5 20.5 11.1 20.5 20.5L3.5 20.5Z')],
  'ring-torus': () => [
    path('M2.5 12C2.5 7.9 6.75 5 12 5s9.5 2.9 9.5 7-4.25 7-9.5 7-9.5-2.9-9.5-7z'),
    path('M7.5 10.5c.8 1.5 2.5 2.5 4.5 2.5s3.7-1 4.5-2.5'),
    path('M8.68 11.9C9.4 11 10.6 10.4 12 10.4S14.6 11 15.32 11.9'),
  ],
  'lightning-shape': (p) => [
    poly(
      [
        [13, 2.5],
        [4, 14],
        [11.2, 14],
        [11, 21.5],
        [20, 10],
        [12.8, 10],
      ],
      [1, 1, 1, 1, 1, 1],
      p,
    ),
  ],
  'cloud-shape': () => [
    path(
      'M7 18.5C4.5 18.5 2.5 16.6 2.5 14.2C2.5 11.9 4.3 10.1 6.5 9.9C7.2 7.3 9.4 5.5 12 5.5C15.1 5.5 17.6 7.9 17.8 11C19.9 11.1 21.5 12.7 21.5 14.7C21.5 16.8 19.8 18.5 17.7 18.5Z',
    ),
  ],
  'speech-shape': () => [
    path(
      'M12.5 4C17.2 4 21 7.3 21 11.5S17.2 19 12.5 19C11.4 19 10.3 18.8 9.3 18.6L4 20.5L5.7 16.5C4.7 15.1 4 13.4 4 11.5C4 7.3 7.8 4 12.5 4Z',
    ),
  ],
  'teardrop-shape': () => [path('M12 2.5c3.5 4 7 8 7 12a7 7 0 0 1-14 0c0-4 3.5-8 7-12z')],
  'cross-shape': (p) => [
    poly(
      [
        [9, 3],
        [15, 3],
        [15, 9],
        [21, 9],
        [21, 15],
        [15, 15],
        [15, 21],
        [9, 21],
        [9, 15],
        [3, 15],
        [3, 9],
        [9, 9],
      ],
      [1.5, 1.5, 1.5, 1.5, 1.5, 1.5, 1.5, 1.5, 1.5, 1.5, 1.5, 1.5],
      p,
    ),
  ],
  'chevron-double': (p) => [
    pline(
      [
        [4, 4],
        [12, 12],
        [4, 20],
      ],
      [0, 1, 0],
      p,
    ),
    pline(
      [
        [12, 4],
        [20, 12],
        [12, 20],
      ],
      [0, 1, 0],
      p,
    ),
  ],
}

export const poses: Record<string, PoseSpec> = {
  rhombus: P(1, ['pop'], pop(ALL, [12, 12], 0.1)),
  semicircle: P(1, ['rattle'], lift(ALL, [12, 16.5], 1)),
  'quarter-circle': P(1, ['swing'], swing(ALL, [3.5, 20.5], 8)),
  'ring-torus': P(3, ['pop'], pop(ALL, [12, 12], 0.08)),
  'lightning-shape': P(1, ['flicker'], flicker(ALL, [12, 12])),
  'cloud-shape': P(1, ['rattle'], rattle(ALL, [12, 12], 1)),
  'speech-shape': P(1, ['pop'], pop(ALL, [12.5, 12.25], 0.08)),
  'teardrop-shape': P(1, ['press'], press(ALL, [12, 21.5], 1)),
  'cross-shape': P(1, ['pop'], pop(ALL, [12, 12], 0.1)),
  'chevron-double': P(2, ['rattle'], ...stagger([0, 1], { x: 1, y: 0 })),
}
