// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, rattle, swing } from '../../poses/dsl.ts'
import { path, poly, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'sharpening-stone': 'tools',
  billhook: 'tools',
}

export const recipes: Record<string, Recipe> = {
  'sharpening-stone': (p) => [
    poly(
      [
        [2.5, 12],
        [19, 12],
        [21.5, 15],
        [21.5, 17.5],
        [5, 17.5],
        [2.5, 14.5],
      ],
      [1, 1, 1, 1, 1, 1],
      p,
    ),
    path('M5 15L21.5 15'),
    path('M10 6.5L21.5 6.5C20 9 17 9.5 14 9.5L10 9.5Z'),
    rect(2.5, 6, 7.5, 3.5, R(1, p, 1.75)),
  ],
  billhook: (p) => [
    path(
      'M6.5 14L6.5 4.5C8.5 2.5 11.5 2 14 3C17.5 4.5 18.5 8 17.5 11C16.5 8.5 15 8 13.5 8.5C12 9 12 10.5 12 12L12 14Z',
    ),
    rect(7.5, 14, 4.5, 7.5, R(1.5, p, 2.25)),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'sharpening-stone': P(4, ['rattle'], rattle([2, 3], [12, 7.75], 1)),
  billhook: P(2, ['swing'], swing(ALL, [9.5, 20], 10)),
}
