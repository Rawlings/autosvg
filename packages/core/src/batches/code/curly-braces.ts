// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { P, type PoseSpec, stagger } from '../../poses/dsl.ts'
import { path, pline, type Recipe } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'curly-braces': 'code',
  'angle-brackets': 'code',
  'square-brackets': 'code',
}

export const recipes: Record<string, Recipe> = {
  'curly-braces': () => [
    path('M9 3.5C6.5 3.5 6.5 5 6.5 7.5S6 11.5 3.5 12C6 12.5 6.5 14 6.5 16.5S6.5 20.5 9 20.5'),
    path('M15 3.5C17.5 3.5 17.5 5 17.5 7.5S18 11.5 20.5 12C18 12.5 17.5 14 17.5 16.5S17.5 20.5 15 20.5'),
  ],
  'angle-brackets': (p) => [
    pline(
      [
        [8.5, 5.5],
        [2.5, 12],
        [8.5, 18.5],
      ],
      [0, 1.5, 0],
      p,
    ),
    pline(
      [
        [15.5, 5.5],
        [21.5, 12],
        [15.5, 18.5],
      ],
      [0, 1.5, 0],
      p,
    ),
  ],
  'square-brackets': (p) => [
    pline(
      [
        [9, 3.5],
        [4, 3.5],
        [4, 20.5],
        [9, 20.5],
      ],
      [0, 2, 2, 0],
      p,
    ),
    pline(
      [
        [15, 3.5],
        [20, 3.5],
        [20, 20.5],
        [15, 20.5],
      ],
      [0, 2, 2, 0],
      p,
    ),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'curly-braces': P(2, ['open'], ...stagger([0, 1], { x: -1, y: 0 })),
  'angle-brackets': P(2, ['open'], ...stagger([0, 1], { x: -1, y: 0 })),
  'square-brackets': P(2, ['open'], ...stagger([0, 1], { x: -1, y: 0 })),
}
